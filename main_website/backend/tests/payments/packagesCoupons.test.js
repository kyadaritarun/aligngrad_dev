// Admin-edited packages (sheet case 18), coupons (case 5) and the profile view / download
// allowances they carry (case 16). Runs on the in-memory test store, which starts with the three
// packages the migration seeds.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const crypto = require('crypto');
const env = require('../../src/config/env');
const { prisma, isMock } = require('../../src/infrastructure/database');
const { invalidate } = require('../../src/shared/cache/ttlCache');
const payments = require('../../src/modules/payments/payment.controller');
const { priceWithCoupon, MIN_AMOUNT } = require('../../src/modules/payments/coupons');
const { companyAllowance, useProfileView, useProfileDownloads, lockedCandidates } = require('../../src/modules/recruiters/profileAllowance');
const recruiter = require('../../src/modules/recruiters/recruiter.controller');
const { candidatesCsv } = require('../../src/modules/recruiters/candidateExport');

const DAY = 24 * 60 * 60 * 1000;
function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}
const pkg = (code) => prisma.package.findUnique({ where: { code } });
const editPackage = async (code, data) => {
  await prisma.package.update({ where: { code }, data });
  invalidate('packages:');
};
const coupon = (data) => prisma.coupon.create({ data: { description: '', role: 'ALL', active: true, ...data } });

let seq = 0;
async function makeRecruiter() {
  seq += 1;
  const user = await prisma.user.create({ data: { email: `buyer${seq}@pricing.example`, password: 'x', role: 'RECRUITER' } });
  const company = await prisma.company.create({ data: { userId: user.id, name: `Co ${seq}`, photos: [], verificationStatus: 'APPROVED', verified: true } });
  return { user: { id: user.id, role: 'RECRUITER', email: user.email }, company };
}

test('runs against the mock database with the seeded packages', async () => {
  assert.strictEqual(isMock(), true);
  assert.strictEqual((await pkg('RECRUITER_5_PACK')).amount, 250000);
});

test('coupons: percent and flat, never below ₹1, and every reason to refuse', async () => {
  const student = { id: 'st0000000000000000000001', role: 'STUDENT' };
  const lifetime = await pkg('STUDENT_LIFETIME');
  await coupon({ code: 'HALF', discountType: 'PERCENT', discountValue: 50 });
  await coupon({ code: 'FLAT500', discountType: 'FLAT', discountValue: 50000, role: 'STUDENT' });
  await coupon({ code: 'ALLFREE', discountType: 'PERCENT', discountValue: 100 });
  await coupon({ code: 'OLD', discountType: 'PERCENT', discountValue: 10, validUntil: new Date(Date.now() - DAY) });
  await coupon({ code: 'SOON', discountType: 'PERCENT', discountValue: 10, validFrom: new Date(Date.now() + DAY) });
  await coupon({ code: 'OFF', discountType: 'PERCENT', discountValue: 10, active: false });
  await coupon({ code: 'HR', discountType: 'PERCENT', discountValue: 10, role: 'RECRUITER' });
  await coupon({ code: 'PACKONLY', discountType: 'PERCENT', discountValue: 10, packageCode: 'RECRUITER_5_PACK' });
  const full = await coupon({ code: 'ONEUSE', discountType: 'PERCENT', discountValue: 10, maxRedemptions: 1 });
  await prisma.couponRedemption.create({ data: { couponId: full.id, userId: 'someone', orderId: 'order_x', amountOff: 1 } });

  const price = (code) => priceWithCoupon(prisma, { code, user: student, pkg: lifetime });
  assert.deepStrictEqual(((r) => [r.amountOff, r.finalAmount])(await price(' half ')), [125000, 125000], 'codes ignore case and spaces');
  assert.strictEqual((await price('FLAT500')).finalAmount, 200000);
  assert.strictEqual((await price('ALLFREE')).finalAmount, MIN_AMOUNT, 'never below ₹1');
  assert.match((await price('NOPE')).error, /isn’t valid/);
  assert.match((await price('OLD')).error, /expired/);
  assert.match((await price('SOON')).error, /isn’t active yet/);
  assert.match((await price('OFF')).error, /isn’t valid/);
  assert.match((await price('HR')).error, /account type/);
  assert.match((await price('PACKONLY')).error, /different package/);
  assert.match((await price('ONEUSE')).error, /fully used/);
});

test('checking a coupon before paying shows the new price', async () => {
  const res = fakeRes();
  await payments.checkCoupon({ user: { id: 'st0000000000000000000002', role: 'STUDENT' }, body: { planType: 'STUDENT_LIFETIME', code: 'half' } }, res);
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.deepStrictEqual({ ...res.body, description: undefined }, { code: 'HALF', description: undefined, amount: 250000, amountOff: 125000, finalAmount: 125000 });
});

test('a paid order grants what it was sold with, and uses its coupon up exactly once', async () => {
  const saved = { id: env.RAZORPAY_KEY_ID, secret: env.RAZORPAY_KEY_SECRET };
  env.RAZORPAY_KEY_ID = 'rzp_test';
  env.RAZORPAY_KEY_SECRET = 'secret';
  try {
    const { user } = await makeRecruiter();
    const half = await prisma.coupon.findUnique({ where: { code: 'HALF' } });
    const orderId = `order_${crypto.randomBytes(4).toString('hex')}`;
    // Sold as 3 credits; the package now says 5. The order's own grants win.
    await prisma.paymentTransaction.create({
      data: { userId: user.id, orderId, amount: 125000, currency: 'INR', planType: 'RECRUITER_5_PACK', status: 'CREATED', grants: { premium: true, jobCredits: 3, profileViews: 40, profileDownloads: 10 }, couponId: half.id, discount: 125000 }
    });
    const signature = crypto.createHmac('sha256', 'secret').update(`${orderId}|pay_1`).digest('hex');
    const body = { razorpay_order_id: orderId, razorpay_payment_id: 'pay_1', razorpay_signature: signature };
    const res = fakeRes();
    await payments.verifyPayment({ user, body }, res);
    assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
    assert.strictEqual(res.body.quotaInfo.jobPostingQuota, 1 + 3);
    const again = fakeRes();
    await payments.verifyPayment({ user, body }, again);
    assert.strictEqual(again.body.alreadyProcessed, true);
    assert.strictEqual(await prisma.couponRedemption.count({ where: { couponId: half.id, userId: user.id } }), 1);
  } finally {
    env.RAZORPAY_KEY_ID = saved.id;
    env.RAZORPAY_KEY_SECRET = saved.secret;
  }
});

test('profile views: unlimited by default, then the free tier plus bought packages, re-opening free', async () => {
  const { user, company } = await makeRecruiter();
  assert.deepStrictEqual((await companyAllowance(prisma, company)).profileViews, { limit: null, used: 0 });

  await editPackage('RECRUITER_FREE', { profileViews: 2 });
  const people = [];
  for (let i = 0; i < 3; i += 1) {
    const u = await prisma.user.create({ data: { email: `seen${seq}-${i}@pricing.example`, password: 'x', role: 'STUDENT' } });
    people.push(await prisma.profile.create({
      data: {
        userId: u.id, name: `Seen ${i}`, skills: [{ name: 'SQL', rating: 7 }], bio: 'x'.repeat(400),
        experience: [{ designation: 'Intern', companyName: 'Acme' }], projects: [{ title: 'Churn model' }],
        introVideoUrl: 'https://cdn.example/v.mp4', resumeUrl: 'https://drive.google.com/file/cv', phone: '9876543210'
      }
    }));
  }
  const open = async (profile, handler = recruiter.getCandidateDetail) => {
    const res = fakeRes();
    await handler({ user, params: { candidateId: profile.id } }, res);
    return res;
  };
  assert.strictEqual((await open(people[0])).body.limited, undefined);
  assert.strictEqual((await open(people[1])).statusCode, 200);

  // Views used up: the third profile comes back as its top half, with the resume and tests locked.
  const third = await open(people[2]);
  assert.strictEqual(third.statusCode, 200);
  assert.strictEqual(third.body.limited, true);
  assert.strictEqual(third.body.resumeLocked, true);
  assert.strictEqual(third.body.name, 'Seen 2');
  assert.deepStrictEqual(third.body.skills, [{ name: 'SQL', rating: 7 }]);
  assert.ok(third.body.bio.length < 400 && third.body.bio.endsWith('…'), 'the summary is cut short');
  for (const hidden of ['experience', 'projects', 'introVideoUrl', 'resumeUrl', 'phone', 'certificates', 'socialLinks']) {
    assert.ok(!(hidden in third.body), `${hidden} withheld`);
  }
  assert.strictEqual((await open(people[2], recruiter.getCandidateResume)).body.code, 'PROFILE_VIEW_LIMIT');
  assert.strictEqual((await open(people[2], recruiter.getCandidateTests)).statusCode, 403);
  assert.strictEqual(await prisma.profileView.count({ where: { companyId: company.id } }), 2, 'a limited look isn’t counted');
  const again = await open(people[0]);
  assert.strictEqual(again.body.limited, undefined, 're-opening someone is free');
  assert.ok(Array.isArray(again.body.experience));
  assert.strictEqual((await open(people[0], recruiter.getCandidateTests)).statusCode, 200);

  // A job applicant is always free.
  const job = await prisma.job.create({ data: { companyId: company.id, title: 'Analyst', description: 'x', requirements: [] } });
  await prisma.application.create({ data: { jobId: job.id, studentId: people[2].id } });
  const applicant = await open(people[2]);
  assert.strictEqual(applicant.body.limited, undefined);
  assert.strictEqual(applicant.body.resumeLocked, undefined);

  // A bought package with 10 more views raises the limit.
  await prisma.paymentTransaction.create({ data: { userId: user.id, orderId: `order_v${seq}`, amount: 1, currency: 'INR', planType: 'RECRUITER_5_PACK', status: 'PAID', grants: { premium: true, jobCredits: 5, profileViews: 10, profileDownloads: null } } });
  assert.deepStrictEqual((await companyAllowance(prisma, company)).profileViews, { limit: 12, used: 2 });
  await editPackage('RECRUITER_FREE', { profileViews: null });
});

test('downloads: only new candidates count, and a download over the allowance is refused whole', async () => {
  const { company } = await makeRecruiter();
  await editPackage('RECRUITER_FREE', { profileDownloads: 3 });
  assert.deepStrictEqual(await useProfileDownloads(prisma, company, ['a', 'b']), { ok: true, newCount: 2 });
  assert.deepStrictEqual(await useProfileDownloads(prisma, company, ['a', 'b', 'c']), { ok: true, newCount: 1 });
  assert.deepStrictEqual(await useProfileDownloads(prisma, company, ['a', 'd', 'e']), { ok: false, newCount: 2, remaining: 0 });
  assert.strictEqual(await prisma.profileDownload.count({ where: { companyId: company.id } }), 3);
  await editPackage('RECRUITER_FREE', { profileDownloads: null });
  assert.strictEqual((await useProfileView(prisma, company, 'z')).ok, true);
});

test('cards: locked once a part of the allowance is used up, except ones used before and own candidates', async () => {
  const { company } = await makeRecruiter();
  const cards = ['p1', 'p2', 'p3'].map((id) => ({ id, userId: `u-${id}` }));
  const isFree = async () => (card) => card.userId === 'u-p3';
  const none = await lockedCandidates(prisma, company, cards, isFree);
  assert.strictEqual(none.profiles.size + none.resumes.size, 0, 'unlimited: nothing locked');

  await editPackage('RECRUITER_FREE', { profileViews: 1, profileDownloads: 1 });
  await useProfileView(prisma, company, 'p1');
  await useProfileDownloads(prisma, company, ['p2']);
  const locked = await lockedCandidates(prisma, company, cards, isFree);
  assert.deepStrictEqual([...locked.profiles], ['p2'], 'p1 was opened before; p3 is their own');
  assert.deepStrictEqual([...locked.resumes], ['p1'], 'p2 was downloaded before');
  await editPackage('RECRUITER_FREE', { profileViews: null, profileDownloads: null });
});

test('the export has the profile data, no contact details, and can’t smuggle formulas', () => {
  const csv = candidatesCsv([{
    name: '=HYPERLINK("http://evil")', username: 'asha', email: 'asha@x.example', phone: '9876543210', dob: '2001-01-01',
    education: [{ degree: 'B.Tech', institute: 'IIT X', endDate: '2024-05' }],
    skills: [{ name: 'SQL', rating: 9, verifiedRating: 9 }, { name: 'Teamwork', rating: 6 }],
    experience: [{ designation: 'Intern', companyName: 'Acme' }], projects: [{ title: 'Churn model' }],
    preferredWorkModes: ['Remote'], preferredWorkTypes: ['Internship'], preferredLocations: ['Pune'], openToAnyLocation: true,
    resumeUrl: 'https://cdn.example/r.pdf', publicProfile: true
  }], { publicBase: 'https://candidate.example' });
  assert.ok(csv.startsWith('﻿Name,Username,'));
  const row = csv.split('\r\n')[1];
  assert.ok(row.startsWith(`"'=HYPERLINK(""http://evil"")"`), row);
  for (const part of ['B.Tech, IIT X', '2024', 'SQL 9/10', 'Teamwork 6/10', 'Intern at Acme', 'Churn model', 'Open to any location; Pune', 'https://candidate.example/u/asha']) {
    assert.ok(row.includes(part), `${part} in ${row}`);
  }
  for (const secret of ['asha@x.example', '9876543210', '2001-01-01']) assert.ok(!csv.includes(secret), `${secret} left out`);
});

test('resumes: the link is hidden from profiles, and opening one uses a download unless they applied', async () => {
  const { user, company } = await makeRecruiter();
  await editPackage('RECRUITER_FREE', { profileDownloads: 1 });
  const person = async (i) => {
    const u = await prisma.user.create({ data: { email: `cv${seq}-${i}@pricing.example`, password: 'x', role: 'STUDENT' } });
    return prisma.profile.create({ data: { userId: u.id, name: `CV ${i}`, resumeUrl: `https://drive.google.com/file/cv-${i}`, skills: [] } });
  };
  const [a, b, applicant] = [await person(1), await person(2), await person(3)];
  const call = async (handler, profile) => {
    const res = fakeRes();
    await handler({ user, params: { candidateId: profile.id } }, res);
    return res;
  };

  const detail = await call(recruiter.getCandidateDetail, a);
  assert.strictEqual(detail.statusCode, 200);
  assert.ok(!('resumeUrl' in JSON.parse(JSON.stringify(detail.body))), 'no resume link in the profile');
  assert.strictEqual(detail.body.hasResumeLink, true);
  assert.strictEqual(detail.body.resumeLocked, false, 'a download is left');

  const first = await call(recruiter.getCandidateResume, a);
  assert.strictEqual(first.statusCode, 200);
  assert.strictEqual(first.body.resumeUrl, 'https://drive.google.com/file/cv-1');
  const second = await call(recruiter.getCandidateResume, b);
  assert.strictEqual(second.statusCode, 403);
  assert.strictEqual(second.body.code, 'PROFILE_DOWNLOAD_LIMIT');
  assert.strictEqual((await call(recruiter.getCandidateResume, a)).statusCode, 200, 'the same candidate again is free');
  assert.strictEqual((await call(recruiter.getCandidateDetail, b)).body.resumeLocked, true, 'downloads used up: the button is locked');
  assert.strictEqual((await call(recruiter.getCandidateDetail, a)).body.resumeLocked, false, 'one downloaded before stays open');

  const job = await prisma.job.create({ data: { companyId: company.id, title: 'Analyst', description: 'x', requirements: [] } });
  await prisma.application.create({ data: { jobId: job.id, studentId: applicant.id } });
  assert.strictEqual((await call(recruiter.getCandidateResume, applicant)).statusCode, 200, 'their own applicants are free');
  assert.strictEqual(await prisma.profileDownload.count({ where: { companyId: company.id } }), 1);
  await editPackage('RECRUITER_FREE', { profileDownloads: null });
});
