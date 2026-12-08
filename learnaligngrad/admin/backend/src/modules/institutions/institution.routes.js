const express = require('express');
const adminAuth = require('../../middleware/adminAuth');
const validate = require('../../middleware/validate');
const controller = require('./institution.controller');
const {
  createInstitutionSchema,
  updateInstitutionSchema,
  deleteInstitutionSchema
} = require('./institution.validator');

const publicRouter = express.Router();
publicRouter.get('/', controller.getPublicInstitutions);

const adminRouter = express.Router();
adminRouter.use(adminAuth);
adminRouter.get('/', controller.getAdminInstitutions);
adminRouter.post('/', validate(createInstitutionSchema), controller.createInstitution);
adminRouter.patch('/:id', validate(updateInstitutionSchema), controller.updateInstitution);
adminRouter.delete('/:id', validate(deleteInstitutionSchema), controller.deleteInstitution);

module.exports = { publicRouter, adminRouter };
