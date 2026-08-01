const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// GET /api/events — upcoming events, soonest first
router.get('/', async (req, res) => {
  try {
    const events = await Event.find({ date: { $gte: new Date() } }).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: 'Server error while fetching events', error: err.message });
  }
});

// POST /api/events
router.post('/', async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ message: 'Could not create event', error: err.message });
  }
});

module.exports = router;
