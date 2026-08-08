// backend/routes/contactRoutes.js
const express = require('express');
const router = express.Router();
const sendEmail = require('../utils/sendEmail');

// @desc    Handle contact form submissions & email the admin
// @route   POST /api/contact
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    // Send an instant alert email to the Doctor/Admin
    await sendEmail({
      email: process.env.DOCTOR_EMAIL || 'rohjha2014@gmail.com', // Falls back to your email if env variable isn't read
      subject: `📩 New Contact Form Inquiry from ${name}`,
      message: `You have received a new message from the clinic website contact form:\n\n` +
               `Patient Name: ${name}\n` +
               `Reply-To Email: ${email}\n\n` +
               `Message Content:\n"${message}"\n`
    });

    res.status(200).json({ message: 'Inquiry submitted successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error tracking inquiry.', error: error.message });
  }
});

module.exports = router;