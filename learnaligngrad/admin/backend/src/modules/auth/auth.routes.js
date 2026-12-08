const express = require('express');
const validate = require('../../middleware/validate');
const controller = require('./auth.controller');
const { loginSchema } = require('./auth.validator');

const router = express.Router();
router.post('/login', validate(loginSchema), controller.login);

module.exports = router;
