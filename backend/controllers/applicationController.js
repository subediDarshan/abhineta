const Role = require('../models/Role');
const Application = require('../models/Application');

const allowedStatuses = ['shortlisted', 'rejected', 'audition_invited', 'selected'];

exports.createApplication = async (req, res) => {
  try {
    if (req.user.role !== 'actor') {
      return res.status(403).json({ message: 'Only actors can apply for roles.' });
    }

    const { roleId, coverNote } = req.body;
    if (!roleId) {
      return res.status(400).json({ message: 'roleId is required.' });
    }

    const role = await Role.findById(roleId);
    if (!role) {
      return res.status(404).json({ message: 'Role not found.' });
    }

    const existingApplication = await Application.findOne({ actor: req.user._id, role: roleId });
    if (existingApplication) {
      return res.status(409).json({ message: 'You have already applied to this role.' });
    }

    const application = await Application.create({
      actor: req.user._id,
      role: roleId,
      coverNote
    });

    const populatedApplication = await Application.findById(application._id)
      .populate({
        path: 'role',
        populate: {
          path: 'productionHouse',
          select: 'name productionProfile.companyName'
        }
      });

    return res.status(201).json(populatedApplication);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to create application.' });
  }
};

exports.getActorApplications = async (req, res) => {
  try {
    if (req.user.role !== 'actor') {
      return res.status(403).json({ message: 'Only actors can view their applications.' });
    }

    const applications = await Application.find({ actor: req.user._id })
      .sort({ appliedAt: -1 })
      .populate({
        path: 'role',
        populate: {
          path: 'productionHouse',
          select: 'name productionProfile.companyName'
        }
      })
      .populate('auditResult');

    return res.json(applications);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to fetch actor applications.' });
  }
};

exports.getApplicationsByRole = async (req, res) => {
  try {
    if (req.user.role !== 'production') {
      return res.status(403).json({ message: 'Only production houses can review applicants.' });
    }

    const role = await Role.findById(req.params.roleId);
    if (!role) {
      return res.status(404).json({ message: 'Role not found.' });
    }

    if (String(role.productionHouse) !== req.user._id) {
      return res.status(403).json({ message: 'You do not own this role.' });
    }

    const applications = await Application.find({ role: req.params.roleId })
      .sort({ appliedAt: -1 })
      .populate('actor', '-password')
      .populate('auditResult');

    return res.json(applications);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to fetch role applications.' });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    if (req.user.role !== 'production') {
      return res.status(403).json({ message: 'Only production houses can update application statuses.' });
    }

    const { status } = req.body;
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status provided.' });
    }

    const application = await Application.findById(req.params.id).populate('role');
    if (!application) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    if (String(application.role.productionHouse) !== req.user._id) {
      return res.status(403).json({ message: 'You do not own this role.' });
    }

    application.status = status;
    await application.save();

    const updatedApplication = await Application.findById(application._id)
      .populate('actor', '-password')
      .populate('auditResult')
      .populate({
        path: 'role',
        populate: {
          path: 'productionHouse',
          select: 'name productionProfile.companyName'
        }
      });

    return res.json(updatedApplication);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to update application status.' });
  }
};
