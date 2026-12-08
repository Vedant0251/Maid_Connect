const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// @desc    Create a new booking
// @route   POST /api/bookings/create
router.post('/create', async (req, res) => {
    try {
        const booking = await Booking.create(req.body);

        res.status(201).json(booking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
router.get('/', async (req, res) => {
    try {
        const bookings = await Booking.find({}).populate('assignedMaid', 'fullName contact');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
