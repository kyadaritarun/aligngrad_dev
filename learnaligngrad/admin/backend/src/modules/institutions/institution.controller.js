const { getDB } = require('../../config/database');
const institutionService = require('./institution.service');

exports.getPublicInstitutions = async (req, res, next) => {
  try {
    const institutions = await institutionService.listPublicInstitutions(getDB());
    return res.json({ success: true, institutions });
  } catch (err) {
    return next(err);
  }
};

exports.getAdminInstitutions = async (req, res, next) => {
  try {
    const institutions = await institutionService.listAllInstitutions(getDB());
    return res.json({ success: true, institutions });
  } catch (err) {
    return next(err);
  }
};

exports.createInstitution = async (req, res, next) => {
  try {
    const institution = await institutionService.createInstitution(getDB(), req.body);
    return res.status(201).json({ success: true, institution });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({
        success: false,
        error: 'An institution with this name already exists.'
      });
    }
    return next(err);
  }
};

exports.updateInstitution = async (req, res, next) => {
  try {
    const institution = await institutionService.updateInstitution(getDB(), req.params.id, req.body);
    if (!institution) {
      return res.status(404).json({ success: false, error: 'Institution not found.' });
    }
    return res.json({ success: true, institution });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({
        success: false,
        error: 'An institution with this name already exists.'
      });
    }
    return next(err);
  }
};

exports.deleteInstitution = async (req, res, next) => {
  try {
    const deleted = await institutionService.deleteInstitution(getDB(), req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Institution not found.' });
    }
    return res.json({ success: true, deleted });
  } catch (err) {
    return next(err);
  }
};
