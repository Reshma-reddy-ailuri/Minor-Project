const express = require('express');
const router = express.Router();
const { loginController, seedUserController } = require('../controllers/authController');

router.post('/login', loginController);

// development-only: seed a default manager
router.post('/seed-manager', seedUserController);

module.exports = router;

