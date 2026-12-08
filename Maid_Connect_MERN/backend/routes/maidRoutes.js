const express = require('express');
const router = express.Router();
const Maid = require('../models/Maid');

// @desc    Register a new maid
// @route   POST /api/maids/register
router.post('/register', async (req, res) => {
    try {
        const { contact } = req.body;

        const maidExists = await Maid.findOne({ contact });
        if (maidExists) {
            return res.status(400).json({ message: 'Maid with this contact already exists' });
        }

        const maid = await Maid.create(req.body);

        res.status(201).json(maid);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Search for maids
// @route   GET /api/maids/search
router.get('/search', async (req, res) => {
    try {
        const { pincode, service } = req.query;
        let query = { availabilityStatus: 'Available' };

        if (pincode) {
            query['address.pincode'] = pincode;
        }
        if (service) {
            query.servicesProvided = { $in: [service] };
        }

        const maids = await Maid.find(query);
        res.json(maids);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get all maids (Admin)
// @route   GET /api/maids
router.get('/', async (req, res) => {
    try {
        const maids = await Maid.find({});
        res.json(maids);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
