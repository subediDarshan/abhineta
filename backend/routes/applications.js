const express = require('express');
const auth = require('../middleware/auth');
const {
  createApplication,
  getActorApplications,
  getApplicationsByRole,
  updateApplicationStatus
} = require('../controllers/applicationController');

const router = express.Router();

router.post('/', auth, createApplication);
router.get('/actor/mine', auth, getActorApplications);
router.get('/role/:roleId', auth, getApplicationsByRole);
router.put('/:id/status', auth, updateApplicationStatus);

module.exports = router;
