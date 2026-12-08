const express = require('express');
const router = express.Router();
const authMiddleware = require('../../middleware/auth');
const { relaxedLimit, costlyLimit } = require('../../middleware/rateLimiter');
const validate = require('../../middleware/validate');
const studentController = require('./student.controller');
const careerGoals = require('./careerGoals');
const {
  saveCareerGoalsSchema,
  updateProfileSchema,
  applyJobSchema,
  submitTestSchema,
  generateTestSchema,
  submitSkillTestSchema,
  saveIntroVideoSchema
} = require('./student.validator');

// Student Profile & Opportunities Routes
router.get('/profile', authMiddleware, relaxedLimit, studentController.getProfile);
router.get('/check-username', authMiddleware, relaxedLimit, studentController.checkUsername);
router.put('/profile', authMiddleware, relaxedLimit, validate(updateProfileSchema), studentController.updateProfile);
// Public Job Brief Route (no login required for shared links)
router.get('/jobs/:jobId/public', relaxedLimit, studentController.getPublicJobBrief);
// Shareable verified profile (sheet case 9): public, only when the student turned it on.
router.get('/public/:username', relaxedLimit, studentController.getPublicProfile);

router.get('/jobs', authMiddleware, relaxedLimit, studentController.getJobs);
router.post('/jobs/:jobId/apply', authMiddleware, relaxedLimit, validate(applyJobSchema), studentController.applyJob);
router.post('/tests', authMiddleware, relaxedLimit, validate(submitTestSchema), studentController.submitTest);
router.get('/tests/skills', authMiddleware, relaxedLimit, studentController.getTechnicalSkills);
// costlyLimit: each start picks questions and opens a test session (30 an hour per user by default).
router.post('/tests/generate', authMiddleware, relaxedLimit, costlyLimit, validate(generateTestSchema), studentController.generateSkillTest);
router.post('/tests/submit', authMiddleware, relaxedLimit, validate(submitSkillTestSchema), studentController.submitSkillTest);
router.get('/applications', authMiddleware, relaxedLimit, studentController.getStudentApplications);
router.post('/intro-video', authMiddleware, relaxedLimit, validate(saveIntroVideoSchema), studentController.saveIntroVideo);
router.post('/video-upload-url', authMiddleware, relaxedLimit, studentController.requestVideoUploadUrl);
// "Set career goal": the roles admins listed, and saving the candidate's picks (adds their skills).
router.get('/career-roles', authMiddleware, relaxedLimit, careerGoals.listCareerRoles);
router.put('/career-goals', authMiddleware, relaxedLimit, validate(saveCareerGoalsSchema), careerGoals.saveCareerGoals);
// Partner tie-up institutions fetched from learn.aligngrad for Institution Certificates.
router.get('/institutions', authMiddleware, relaxedLimit, studentController.getPartnerInstitutions);

module.exports = router;
