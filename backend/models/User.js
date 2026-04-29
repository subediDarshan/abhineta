const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['actor', 'production'], required: true },
  actorProfile: {
    age: Number,
    gender: { type: String, enum: ['male', 'female', 'other'] },
    languages: [String],
    skills: [String],
    experienceYears: Number,
    height: Number,
    physique: { type: String, enum: ['slim', 'athletic', 'heavy', 'average'] },
    bio: String,
    profilePhoto: String,
    portfolioLinks: [String]
  },
  productionProfile: {
    companyName: String,
    description: String,
    website: String,
    logoUrl: String,
    establishedYear: Number,
    genre: [String]
  },
  createdAt: { type: Date, default: Date.now }
});

UserSchema.pre('save', async function preSave(next) {
  if (!this.isModified('password')) {
    return next();
  }

  this.password = await bcrypt.hash(this.password, 10);
  return next();
});

UserSchema.methods.comparePassword = function comparePassword(plain) {
  return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model('User', UserSchema);
