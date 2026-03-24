const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { generateToken } = require('../services/authService');

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken({ userId: user._id, storeId: user.storeId });
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        storeId: user.storeId
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// simple seed endpoint to create a default manager account
const seedUserController = async (req, res) => {
  try {
    const existing = await User.findOne({ email: 'manager@example.com' });
    if (existing) {
      return res.json({ message: 'Seed user already exists', email: existing.email });
    }
    const password = 'password123';
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: 'Default Manager',
      email: 'manager@example.com',
      passwordHash,
      storeId: 'STORE-001'
    });
    res.json({
      message: 'Seed user created',
      credentials: { email: user.email, password }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Seed failed' });
  }
};

module.exports = { loginController, seedUserController };

