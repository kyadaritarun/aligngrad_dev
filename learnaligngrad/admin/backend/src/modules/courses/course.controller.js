const { getDB } = require('../../config/database');
const courseService = require('./course.service');

exports.getPublicCourses = async (req, res, next) => {
  try {
    const courses = await courseService.listPublicCourses(getDB());
    return res.json({ success: true, courses });
  } catch (err) {
    return next(err);
  }
};

exports.getPublicCoursePlans = async (req, res, next) => {
  try {
    const course = await courseService.getPublicCoursePlans(getDB(), req.params.slug);
    if (!course) {
      return res.status(404).json({ success: false, error: 'Course not found.' });
    }
    return res.json({ success: true, course });
  } catch (err) {
    return next(err);
  }
};

exports.getAdminCourses = async (req, res, next) => {
  try {
    const courses = await courseService.listAllCourses(getDB());
    return res.json({ success: true, courses });
  } catch (err) {
    return next(err);
  }
};

exports.updateCourse = async (req, res, next) => {
  try {
    const updated = await courseService.updateCourseStatus(getDB(), req.params.slug, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Course not found.' });
    }
    return res.json({ success: true, course: updated });
  } catch (err) {
    return next(err);
  }
};

exports.updateCoursePlan = async (req, res, next) => {
  try {
    const plan = await courseService.updatePlan(getDB(), req.params.slug, req.params.planKey, req.body);
    if (!plan) {
      return res.status(404).json({ success: false, error: 'Course plan not found.' });
    }
    return res.json({ success: true, plan });
  } catch (err) {
    return next(err);
  }
};

exports.createCoursePlan = async (req, res, next) => {
  try {
    const result = await courseService.createPlan(getDB(), req.params.slug, req.body);
    if (result.notFound) {
      return res.status(404).json({ success: false, error: 'Course not found.' });
    }
    return res.status(201).json({ success: true, plan: result.plan });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ success: false, error: 'A plan with this key already exists for this course.' });
    }
    return next(err);
  }
};

exports.deleteCoursePlan = async (req, res, next) => {
  try {
    const result = await courseService.deletePlan(getDB(), req.params.slug, req.params.planKey);
    if (result.notFound) {
      return res.status(404).json({ success: false, error: 'Course plan not found.' });
    }
    if (result.hasPayments) {
      return res.status(409).json({
        success: false,
        error: 'This plan has Razorpay payment records and cannot be deleted. Uncheck "Shown on landing page" to hide it instead.'
      });
    }
    return res.json({ success: true, deleted: result.deleted });
  } catch (err) {
    return next(err);
  }
};
