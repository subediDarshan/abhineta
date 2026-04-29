const mongoose = require('mongoose');

const AuditResultSchema = new mongoose.Schema({
  application: { type: mongoose.Schema.Types.ObjectId, ref: 'Application' },
  videoPath: String,
  emotionBreakdown: {
    angry: Number,
    happy: Number,
    sad: Number,
    fearful: Number,
    disgusted: Number,
    surprised: Number,
    neutral: Number
  },
  dominantEmotion: String,
  matchScore: Number,
  verdict: { type: String, enum: ['strong_match', 'partial_match', 'poor_match'] },
  analyzedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AuditResult', AuditResultSchema);
