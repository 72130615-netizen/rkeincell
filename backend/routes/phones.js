const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/auth');
const { uploadPhoneImage } = require('../middleware/upload');
const {
  listPhones,
  phoneValidators,
  createPhone,
  updatePhone,
  deletePhone,
} = require('../controllers/phonesController');

router.get('/', listPhones);

router.post('/', requireAdmin, uploadPhoneImage.single('image'), phoneValidators, createPhone);
router.put('/:id', requireAdmin, uploadPhoneImage.single('image'), phoneValidators, updatePhone);
router.delete('/:id', requireAdmin, deletePhone);

module.exports = router;
