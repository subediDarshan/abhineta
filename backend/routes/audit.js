const express = require('express');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const { submitAudit, getAuditResult } = require('../controllers/auditController');

const router = express.Router();

router.post('/submit', auth, (req, res, next) => {
  upload(req, res, (error) => {
    if (error) {
      return res.status(400).json({ message: error.message });
    }

    return next();
  });
}, submitAudit);

router.get('/result/:applicationId', auth, getAuditResult);

module.exports = router;
