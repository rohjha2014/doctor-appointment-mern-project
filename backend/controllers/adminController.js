
const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// @desc    Auth admin & get token
// @route   POST /api/admin/login
exports.loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Check for admin
    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
      expiresIn: '30d',
    });

    res.json({
      _id: admin._id,
      username: admin.username,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Register initial admin (Use this ONCE via Postman to set up your account)
exports.registerAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const adminExists = await Admin.findOne({ username });
    if (adminExists) return res.status(400).json({ message: 'Admin already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const admin = await Admin.create({ username, password: hashedPassword });
    res.status(201).json({ message: 'Admin created successfully', username: admin.username });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};