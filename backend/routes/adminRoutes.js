const express = require('express');
const router = express.Router();
const { loginAdmin, registerAdmin } = require('../controllers/adminController');

router.post('/login', loginAdmin);
// Keep register active just long enough to create your first admin account, then comment it out!
router.post('/register', registerAdmin); 

module.exports = router;