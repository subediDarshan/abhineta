const mongoose = require('mongoose');

const RoleSchema = new mongoose.Schema({
  productionHouse: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  projectName: String,
  description: String,
  roleType: {
    type: String,
    enum: ['hero', 'villain', 'supporting', 'comedian', 'romantic', 'action', 'child', 'elderly', 'other'],
    required: true
  },
  requirements: {
    gender: { type: String, enum: ['male', 'female', 'any'], default: 'any' },
    ageMin: Number,
    ageMax: Number,
    languages: [String],
    skills: [String],
    physique: [String],
    experienceMin: { type: Number, default: 0 }
  },
  compensation: String,
  location: String,
  deadline: Date,
  status: { type: String, enum: ['open', 'closed'], default: 'open' },
  emotionProfile: {
    primaryEmotion: {
      type: String,
      enum: ['angry', 'happy', 'sad', 'fearful', 'disgusted', 'surprised', 'neutral'],
      default: 'neutral'
    },
    emotionWeights: {
      angry: { type: Number, default: 0 },
      happy: { type: Number, default: 0 },
      sad: { type: Number, default: 0 },
      fearful: { type: Number, default: 0 },
      disgusted: { type: Number, default: 0 },
      surprised: { type: Number, default: 0 },
      neutral: { type: Number, default: 100 }
    }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Role', RoleSchema);
