const Role = require('../models/Role');
const User = require('../models/User');

const listOverlapScore = (roleItems = [], actorItems = [], pointsPerMatch = 5, maxPoints = 20) => {
  const actorSet = new Set((actorItems || []).map((item) => String(item).toLowerCase()));
  const overlaps = (roleItems || []).filter((item) => actorSet.has(String(item).toLowerCase()));
  return Math.min(maxPoints, overlaps.length * pointsPerMatch);
};

exports.getActorRecommendations = async (req, res) => {
  try {
    if (req.user.role !== 'actor') {
      return res.status(403).json({ message: 'Only actors can view AI recommendations.' });
    }

    const actor = await User.findById(req.user._id).select('actorProfile name');
    if (!actor || !actor.actorProfile) {
      return res.status(404).json({ message: 'Actor profile not found.' });
    }

    const roles = await Role.find({ status: 'open' }).populate('productionHouse', 'name productionProfile.companyName');
    const profile = actor.actorProfile;

    const recommendations = roles.map((role) => {
      let score = 0;
      const { requirements = {} } = role;

      if (requirements.gender === profile.gender) {
        score += 20;
      } else if (requirements.gender === 'any') {
        score += 10;
      }

      if (
        typeof profile.age === 'number' &&
        typeof requirements.ageMin === 'number' &&
        typeof requirements.ageMax === 'number' &&
        profile.age >= requirements.ageMin &&
        profile.age <= requirements.ageMax
      ) {
        score += 15;
      }

      score += listOverlapScore(requirements.languages, profile.languages, 5, 20);
      score += listOverlapScore(requirements.skills, profile.skills, 5, 20);

      if (profile.physique && Array.isArray(requirements.physique) && requirements.physique.includes(profile.physique)) {
        score += 10;
      }

      if (
        typeof profile.experienceYears === 'number' &&
        typeof requirements.experienceMin === 'number' &&
        profile.experienceYears >= requirements.experienceMin
      ) {
        score += 15;
      }

      return {
        score: Math.min(100, score),
        role
      };
    });

    recommendations.sort((a, b) => b.score - a.score);
    return res.json(recommendations.slice(0, 5));
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to fetch recommendations.' });
  }
};
