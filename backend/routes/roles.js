const express = require('express');
const auth = require('../middleware/auth');
const {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
  getMyProductionRoles
} = require('../controllers/roleController');

const router = express.Router();

router.get('/production/mine', auth, getMyProductionRoles);
router.get('/', getRoles);
router.get('/:id', getRoleById);
router.post('/', auth, createRole);
router.put('/:id', auth, updateRole);
router.delete('/:id', auth, deleteRole);

module.exports = router;
