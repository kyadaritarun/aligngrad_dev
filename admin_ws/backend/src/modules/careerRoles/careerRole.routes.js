const express = require('express');
const router = express.Router();
const controller = require('./careerRole.controller');
const validate = require('../../middleware/validate');
const { createCareerRoleSchema, updateCareerRoleSchema, careerRoleIdSchema } = require('./careerRole.validator');

// Career roles candidates pick on the main site's "Set career goal" page. Mounted behind admin
// sign-in in app.js.
router.get('/', controller.listCareerRoles);
router.get('/skill-names', controller.listSkillNames);
router.post('/', validate(createCareerRoleSchema), controller.createCareerRole);
router.patch('/:roleId', validate(updateCareerRoleSchema), controller.updateCareerRole);
router.delete('/:roleId', validate(careerRoleIdSchema), controller.deleteCareerRole);

module.exports = router;
