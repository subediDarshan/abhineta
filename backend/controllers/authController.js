const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (user) => jwt.sign(
  { _id: user._id, email: user.email, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

const sanitizeUser = (user) => {
  const object = user.toObject ? user.toObject() : { ...user };
  delete object.password;
  return object;
};

const normalizeList = (value) => {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'Name, email, password, and role are required.' });
    }

    if (!['actor', 'production'].includes(role)) {
      return res.status(400).json({ message: 'Role must be either actor or production.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const userPayload = {
      name,
      email: email.toLowerCase(),
      password,
      role
    };

    if (role === 'actor') {
      userPayload.actorProfile = {
        age: req.body.age,
        gender: req.body.gender,
        languages: normalizeList(req.body.languages),
        skills: normalizeList(req.body.skills),
        experienceYears: req.body.experienceYears,
        height: req.body.height,
        physique: req.body.physique,
        bio: req.body.bio,
        profilePhoto: req.body.profilePhoto,
        portfolioLinks: normalizeList(req.body.portfolioLinks)
      };
    }

    if (role === 'production') {
      userPayload.productionProfile = {
        companyName: req.body.companyName,
        description: req.body.description,
        website: req.body.website,
        logoUrl: req.body.logoUrl,
        establishedYear: req.body.establishedYear,
        genre: normalizeList(req.body.genre)
      };
    }

    const user = await User.create(userPayload);
    const token = signToken(user);

    return res.status(201).json({
      token,
      user: sanitizeUser(user)
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Registration failed.' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signToken(user);

    return res.json({
      token,
      user: sanitizeUser(user)
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Login failed.' });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to fetch user profile.' });
  }
};

exports.updateMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.name = req.body.name || user.name;

    if (user.role === 'actor') {
      user.actorProfile = {
        ...user.actorProfile?.toObject?.(),
        ...user.actorProfile,
        age: req.body.age ?? user.actorProfile?.age,
        gender: req.body.gender ?? user.actorProfile?.gender,
        languages: req.body.languages ? normalizeList(req.body.languages) : user.actorProfile?.languages,
        skills: req.body.skills ? normalizeList(req.body.skills) : user.actorProfile?.skills,
        experienceYears: req.body.experienceYears ?? user.actorProfile?.experienceYears,
        height: req.body.height ?? user.actorProfile?.height,
        physique: req.body.physique ?? user.actorProfile?.physique,
        bio: req.body.bio ?? user.actorProfile?.bio,
        profilePhoto: req.body.profilePhoto ?? user.actorProfile?.profilePhoto,
        portfolioLinks: req.body.portfolioLinks ? normalizeList(req.body.portfolioLinks) : user.actorProfile?.portfolioLinks
      };
    }

    if (user.role === 'production') {
      user.productionProfile = {
        ...user.productionProfile?.toObject?.(),
        ...user.productionProfile,
        companyName: req.body.companyName ?? user.productionProfile?.companyName,
        description: req.body.description ?? user.productionProfile?.description,
        website: req.body.website ?? user.productionProfile?.website,
        logoUrl: req.body.logoUrl ?? user.productionProfile?.logoUrl,
        establishedYear: req.body.establishedYear ?? user.productionProfile?.establishedYear,
        genre: req.body.genre ? normalizeList(req.body.genre) : user.productionProfile?.genre
      };
    }

    await user.save();

    return res.json(sanitizeUser(user));
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to update user profile.' });
  }
};
