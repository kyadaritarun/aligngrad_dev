const express = require('express');
const validate = require('../../middleware/validate');
const controller = require('./candidate.controller');
const { verifyCandidateSchema } = require('./candidate.validator');

const publicRouter = express.Router();
publicRouter.post('/verify', validate(verifyCandidateSchema), controller.verifyCandidate);

module.exports = { publicRouter };
