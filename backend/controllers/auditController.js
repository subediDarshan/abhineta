const path = require('path');
const fs = require('fs');
const axios = require('axios');
const Application = require('../models/Application');
const Role = require('../models/Role');
const AuditResult = require('../models/AuditResult');

exports.submitAudit = async (req, res) => {
  try {
    if (req.user.role !== 'actor') {
      if (req.file?.path) {
        fs.unlink(req.file.path, () => {});
      }
      return res.status(403).json({ message: 'Only actors can submit audition videos.' });
    }

    const { applicationId } = req.body;
    if (!applicationId) {
      if (req.file?.path) {
        fs.unlink(req.file.path, () => {});
      }
      return res.status(400).json({ message: 'applicationId is required.' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'A video upload is required.' });
    }

    const application = await Application.findById(applicationId).populate('role');
    if (!application) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    if (String(application.actor) !== req.user._id) {
      return res.status(403).json({ message: 'You can only submit auditions for your own applications.' });
    }

    const role = await Role.findById(application.role._id);
    const absoluteVideoPath = path.resolve(req.file.path);

    const { data } = await axios.post(`${process.env.AI_SERVICE_URL}/analyze`, {
      video_path: absoluteVideoPath,
      emotion_weights: role?.emotionProfile?.emotionWeights || {}
    });

    const auditResult = await AuditResult.create({
      application: application._id,
      videoPath: `/uploads/${path.basename(req.file.path)}`,
      emotionBreakdown: data.emotionBreakdown,
      dominantEmotion: data.dominantEmotion,
      matchScore: data.matchScore,
      verdict: data.verdict
    });

    application.auditResult = auditResult._id;
    await application.save();

    const populatedResult = await AuditResult.findById(auditResult._id).populate({
      path: 'application',
      populate: [
        { path: 'actor', select: '-password' },
        { path: 'role', populate: { path: 'productionHouse', select: 'name productionProfile.companyName' } }
      ]
    });

    return res.status(201).json(populatedResult);
  } catch (error) {
    if (req.file?.path && !fs.existsSync(req.file.path)) {
      return res.status(500).json({ message: 'Audition upload failed.' });
    }

    return res.status(500).json({
      message: error.response?.data?.error || error.message || 'Unable to process audition video.'
    });
  }
};

exports.getAuditResult = async (req, res) => {
  try {
    const application = await Application.findById(req.params.applicationId).populate('role');
    if (!application) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    const isActorOwner = req.user.role === 'actor' && String(application.actor) === req.user._id;
    const isProductionOwner = req.user.role === 'production' && String(application.role.productionHouse) === req.user._id;

    if (!isActorOwner && !isProductionOwner) {
      return res.status(403).json({ message: 'You are not authorized to view this audit result.' });
    }

    const auditResult = await AuditResult.findOne({ application: application._id }).populate({
      path: 'application',
      populate: [
        { path: 'actor', select: '-password' },
        { path: 'role', populate: { path: 'productionHouse', select: 'name productionProfile.companyName' } }
      ]
    });

    if (!auditResult) {
      return res.status(404).json({ message: 'Audit result not found.' });
    }

    return res.json(auditResult);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to fetch audit result.' });
  }
};
