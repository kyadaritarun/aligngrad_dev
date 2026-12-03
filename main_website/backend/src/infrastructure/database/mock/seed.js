// Empty in-memory tables for automated tests (see ../index.js). Tests create the
// rows they need; there is no sample data.

const mockDb = {
  users: [],
  profiles: [],
  companies: [],
  jobs: [],
  applications: [],
  testAttempts: [],
  contactReveals: [],
  // The packages migration 20261202190000_packages_coupons_limits seeds (prices in paise).
  packages: [
    { id: 'pk0000000000000000000001', code: 'STUDENT_LIFETIME', role: 'STUDENT', label: 'Lifetime access', amount: 250000, currency: 'INR', purchasable: true, active: true, premium: true, jobCredits: null, profileViews: null, profileDownloads: null, createdAt: new Date('2026-12-02T00:00:00Z') },
    { id: 'pk0000000000000000000002', code: 'RECRUITER_5_PACK', role: 'RECRUITER', label: '5 job credits', amount: 250000, currency: 'INR', purchasable: true, active: true, premium: true, jobCredits: 5, profileViews: null, profileDownloads: null, createdAt: new Date('2026-12-02T00:00:01Z') },
    { id: 'pk0000000000000000000003', code: 'RECRUITER_FREE', role: 'RECRUITER', label: 'Free plan', amount: 0, currency: 'INR', purchasable: false, active: true, premium: false, jobCredits: null, profileViews: null, profileDownloads: null, createdAt: new Date('2026-12-02T00:00:02Z') }
  ],
  coupons: [],
  couponRedemptions: [],
  profileViews: [],
  profileDownloads: [],
  gigs: [],
  gigApplicants: [],
  gigMessages: [],
  gigSubmissions: [],
  gigReviews: [],
  skillDefinitions: [],
  questions: [],
  testSessions: [],
  assessmentRecords: [],
  skillRoadmaps: [],
  communities: [],
  communityMembers: [],
  communityInvites: [],
  posts: [],
  medias: [],
  postReactions: [],
  postComments: [],
  savedPosts: [],
  postViews: [],
  paymentTransactions: [],
  courses: [],
  courseEnrollments: [],
  supportTickets: [],
  supportMessages: []
};

module.exports = { mockDb };
