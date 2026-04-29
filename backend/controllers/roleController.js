const Role = require('../models/Role');
const Application = require('../models/Application');

const ensureProduction = (req, res) => {
  if (req.user.role !== 'production') {
    res.status(403).json({ message: 'Only production houses can perform this action.' });
    return false;
  }

  return true;
};

exports.createRole = async (req, res) => {
  try {
    if (!ensureProduction(req, res)) {
      return undefined;
    }

    const role = await Role.create({
      ...req.body,
      productionHouse: req.user._id
    });

    const populatedRole = await Role.findById(role._id).populate('productionHouse', 'name productionProfile.companyName');
    return res.status(201).json(populatedRole);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to create role.' });
  }
};

exports.getRoles = async (req, res) => {
  try {
    const { roleType, gender, language, skill, status } = req.query;
    const filters = {};

    if (roleType) {
      filters.roleType = roleType;
    }

    if (status) {
      filters.status = status;
    }

    if (gender) {
      filters['requirements.gender'] = { $in: [gender, 'any'] };
    }

    if (language) {
      filters['requirements.languages'] = language;
    }

    if (skill) {
      filters['requirements.skills'] = skill;
    }

    const roles = await Role.find(filters)
      .sort({ createdAt: -1 })
      .populate('productionHouse', 'name productionProfile.companyName');

    return res.json(roles);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to fetch roles.' });
  }
};

exports.getRoleById = async (req, res) => {
  try {
    const role = await Role.findById(req.params.id).populate('productionHouse', '-password');

    if (!role) {
      return res.status(404).json({ message: 'Role not found.' });
    }

    return res.json(role);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to fetch role.' });
  }
};

exports.updateRole = async (req, res) => {
  try {
    if (!ensureProduction(req, res)) {
      return undefined;
    }

    const role = await Role.findById(req.params.id);
    if (!role) {
      return res.status(404).json({ message: 'Role not found.' });
    }

    if (String(role.productionHouse) !== req.user._id) {
      return res.status(403).json({ message: 'You do not own this role.' });
    }

    Object.assign(role, req.body);
    await role.save();

    const updatedRole = await Role.findById(role._id).populate('productionHouse', 'name productionProfile.companyName');
    return res.json(updatedRole);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to update role.' });
  }
};

exports.deleteRole = async (req, res) => {
  try {
    if (!ensureProduction(req, res)) {
      return undefined;
    }

    const role = await Role.findById(req.params.id);
    if (!role) {
      return res.status(404).json({ message: 'Role not found.' });
    }

    if (String(role.productionHouse) !== req.user._id) {
      return res.status(403).json({ message: 'You do not own this role.' });
    }

    await Application.deleteMany({ role: role._id });
    await role.deleteOne();

    return res.json({ message: 'Role deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to delete role.' });
  }
};

exports.getMyProductionRoles = async (req, res) => {
  try {
    if (!ensureProduction(req, res)) {
      return undefined;
    }

    const roles = await Role.aggregate([
      { $match: { productionHouse: require('mongoose').Types.ObjectId.createFromHexString(req.user._id) } },
      {
        $lookup: {
          from: 'applications',
          localField: '_id',
          foreignField: 'role',
          as: 'applications'
        }
      },
      {
        $addFields: {
          applicationCount: { $size: '$applications' }
        }
      },
      {
        $project: {
          applications: 0
        }
      },
      { $sort: { createdAt: -1 } }
    ]);

    return res.json(roles);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to fetch production roles.' });
  }
};
