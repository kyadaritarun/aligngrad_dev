// The shareable verified profile (sheet case 9): only when the student turns it on, and only the
// fields a CV header would show. Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const { prisma, isMock } = require('../../src/infrastructure/database');
const student = require('../../src/modules/students/student.controller');

function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}
const view = async (username) => {
  const res = fakeRes();
  await student.getPublicProfile({ params: { username } }, res);
  return res;
};
let user;

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('setup: a student with contact details, education and tested skills', async () => {
  user = await prisma.user.create({ data: { email: 'neha@public.example', password: 'x', role: 'STUDENT' } });
  await prisma.profile.create({
    data: {
      userId: user.id, name: 'Neha Shah', username: 'neha_s', bio: 'Data analyst', email: 'neha@public.example', phone: '9876543210',
      dob: '2002-02-02', gender: 'Female', profilePic: 'https://cdn.example/n.png',
      education: [{ degree: 'B.Tech', institute: 'IIT X', endDate: '2024-05' }, { degree: 'Class 12', institute: 'School', endDate: '2020-03' }],
      skills: [{ name: 'SQL', rating: 9, verifiedRating: 9 }, { name: 'Python', rating: 8, verifiedRating: 8 }, { name: 'Teamwork', rating: 7 }]
    }
  });
});

test('off by default: nobody can see it', async () => {
  assert.strictEqual((await view('neha_s')).statusCode, 404);
});

test('once the student turns it on, it shows the CV header and passed skills, and nothing personal', async () => {
  const save = fakeRes();
  await student.updateProfile({ user: { id: user.id, role: 'STUDENT' }, body: { publicProfile: true } }, save);
  assert.strictEqual(save.statusCode, 200, JSON.stringify(save.body));
  assert.strictEqual(save.body.publicProfile, true);

  const res = await view('NEHA_S');
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.deepStrictEqual(Object.keys(res.body).sort(), ['badges', 'bio', 'education', 'name', 'profilePic', 'username', 'verifiedSkills']);
  assert.deepStrictEqual(res.body.education, { degree: 'B.Tech', institute: 'IIT X', endDate: '2024-05' });
  assert.deepStrictEqual(res.body.verifiedSkills, [{ name: 'SQL', score: 9 }, { name: 'Python', score: 8 }]);
  for (const secret of ['9876543210', 'neha@public.example', '2002-02-02']) assert.ok(!JSON.stringify(res.body).includes(secret), `${secret} not shown`);
});

test('turning it off hides it again, and nonsense usernames are just not found', async () => {
  const save = fakeRes();
  await student.updateProfile({ user: { id: user.id, role: 'STUDENT' }, body: { publicProfile: false } }, save);
  assert.strictEqual((await view('neha_s')).statusCode, 404);
  assert.strictEqual((await view('../../etc')).statusCode, 404);
});
