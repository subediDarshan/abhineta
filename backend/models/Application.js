const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: mongoose.Schema.Types.ObjectId, ref: 'Role', required: true },
  coverNote: String,
  status: {
    type: String,
    enum: ['pending', 'shortlisted', 'rejected', 'audition_invited', 'selected'],
    default: 'pending'
  },
  auditResult: { type: mongoose.Schema.Types.ObjectId, ref: 'AuditResult' },
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', ApplicationSchema);
