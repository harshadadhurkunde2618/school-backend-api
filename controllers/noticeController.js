const Notice = require('../models/Notice');

// GET /api/notices — active notices only, newest first (for the homepage ticker)
exports.getActiveNotices = async (req, res) => {
  try {
    const now = new Date();
    const notices = await Notice.find({
      active: true,
      $or: [{ expiresAt: null }, { expiresAt: { $gte: now } }]
    }).sort({ createdAt: -1 });

    res.json(notices);
  } catch (err) {
    res.status(500).json({ message: 'Server error while fetching notices', error: err.message });
  }
};

// POST /api/notices — admin creates a notice
exports.createNotice = async (req, res) => {
  try {
    const notice = await Notice.create(req.body);
    res.status(201).json(notice);
  } catch (err) {
    res.status(400).json({ message: 'Could not create notice', error: err.message });
  }
};

// DELETE /api/notices/:id
exports.deleteNotice = async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notice deleted' });
  } catch (err) {
    res.status(400).json({ message: 'Could not delete notice', error: err.message });
  }
};
