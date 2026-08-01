const Result = require('../models/Result');

// GET /api/results/:rollNumber
exports.getResultByRoll = async (req, res) => {
  try {
    const rollNumber = req.params.rollNumber.trim().toUpperCase();
    const result = await Result.findOne({ rollNumber });

    if (!result) {
      return res.status(404).json({ message: `No student found with roll number ${rollNumber}` });
    }

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Server error while fetching result', error: err.message });
  }
};

// POST /api/results  (admin use — add/update a result)
exports.upsertResult = async (req, res) => {
  try {
    const { rollNumber } = req.body;
    if (!rollNumber) return res.status(400).json({ message: 'rollNumber is required' });

    const result = await Result.findOneAndUpdate(
      { rollNumber: rollNumber.trim().toUpperCase() },
      req.body,
      { new: true, upsert: true, runValidators: true }
    );

    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ message: 'Could not save result', error: err.message });
  }
};

// GET /api/results  (admin use — list all, paginated)
exports.listResults = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const results = await Result.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Result.countDocuments();

    res.json({ results, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: 'Server error while listing results', error: err.message });
  }
};
