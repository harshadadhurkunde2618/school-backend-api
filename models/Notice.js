const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, enum: ['event', 'academic', 'admission', 'general'], default: 'general' },
    active: { type: Boolean, default: true },
    expiresAt: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notice', noticeSchema);
