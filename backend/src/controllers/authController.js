const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

function createToken(admin) {
  return jwt.sign(
    { id: admin._id.toString(), email: admin.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

async function login(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = req.body.email.toLowerCase().trim();
    const admin = await Admin.findOne({ email }).select('+password');

    if (!admin || !(await admin.comparePassword(req.body.password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = createToken(admin);
    res.json({
      message: 'Login successful.',
      token,
      admin: { id: admin._id.toString(), name: admin.name, email: admin.email }
    });
  } catch (error) {
    next(error);
  }
}

async function me(req, res) {
  res.json({ admin: req.admin });
}

module.exports = { login, me };
