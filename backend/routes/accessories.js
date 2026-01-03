const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/auth');
const { uploadAccessoryImage } = require('../middleware/upload');
const {
  listAccessories,
  accessoryValidators,
  createAccessory,
  updateAccessory,
  deleteAccessory,
} = require('../controllers/accessoriesController');

router.get('/', listAccessories);

router.post('/', requireAdmin, uploadAccessoryImage.single('image'), accessoryValidators, createAccessory);
router.put('/:id', requireAdmin, uploadAccessoryImage.single('image'), accessoryValidators, updateAccessory);
router.delete('/:id', requireAdmin, deleteAccessory);

module.exports = router;
