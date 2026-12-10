const { getDB } = require('../../config/database');
const studentEnquiryService = require('./studentEnquiry.service');

exports.createPublicStudentEnquiry = async (req, res, next) => {
  try {
    const db = getDB();
    const enquiry = await studentEnquiryService.createStudentEnquiry(db, req.body);
    return res.status(201).json({ success: true, enquiry });
  } catch (err) {
    return next(err);
  }
};

exports.listAdminStudentEnquiries = async (req, res, next) => {
  try {
    const db = getDB();
    const enquiries = await studentEnquiryService.listStudentEnquiries(db);
    return res.json({ success: true, enquiries });
  } catch (err) {
    return next(err);
  }
};

exports.updateStudentEnquiryStatus = async (req, res, next) => {
  try {
    const db = getDB();
    const enquiry = await studentEnquiryService.updateStudentEnquiryStatus(
      db,
      req.params.id,
      req.body.status
    );
    if (!enquiry) {
      return res.status(404).json({ success: false, error: 'Student enquiry not found.' });
    }
    return res.json({ success: true, enquiry });
  } catch (err) {
    return next(err);
  }
};
