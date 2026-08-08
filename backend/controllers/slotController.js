
const TimeSlot = require('../models/TimeSlot');

// @desc    Get all available slots for a specific date
// @route   GET /api/slots/available
exports.getAvailableSlots = async (req, res) => {
  try {
    const { date } = req.query; // Expecting date format: YYYY-MM-DD
    
    if (!date) return res.status(400).json({ message: 'Date is required' });

    // Find slots for this date where isBooked is false
    const startOfDay = new Date(date);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const slots = await TimeSlot.find({
      date: { $gte: startOfDay, $lte: endOfDay },
      isBooked: false
    }).sort({ time: 1 });

    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Create new time slots (Admin only)
// @route   POST /api/slots
exports.generateSlots = async (req, res) => {
  try {
    const { date, times } = req.body; // times should be an array like ["10:00 AM", "10:30 AM"]

    const newSlots = times.map(time => ({
      date: new Date(date),
      time: time
    }));

    // Insert many, ignore duplicates based on our schema index
    await TimeSlot.insertMany(newSlots, { ordered: false });
    
    res.status(201).json({ message: 'Time slots generated successfully' });
  } catch (error) {
    // If error is code 11000 (duplicate key), some slots were already there.
    if (error.code === 11000) {
      return res.status(201).json({ message: 'Slots updated (duplicates ignored)' });
    }
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};