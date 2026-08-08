const express = require('express');
const router = express.Router();
const { getAvailableSlots, generateSlots } = require('../controllers/slotController');
const { protect } = require('../middleware/authMiddleware');

router.get('/available', getAvailableSlots); // Public: Patients need to see this
router.post('/', protect, generateSlots);    // Protected: Only Admin can create slots

module.exports = router;