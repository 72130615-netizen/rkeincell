const express = require('express');
const router = express.Router();
const { loginValidators, login } = require('../controllers/authController');

router.post('/login', loginValidators, login);

module.exports = router;
