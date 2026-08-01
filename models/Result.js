const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema(
  {
    rollNumber: { type: String, required: true, unique: true, uppercase: true, trim: true },
    studentName: { type: String, required: true },
    grade: { type: String, required: true },
    attendance: { type: Number, min: 0, max: 100, required: true },
    marks: {
      mathematics: { type: Number, min: 0, max: 100, required: true },
      science: { type: Number, min: 0, max: 100, required: true },
      english: { type: Number, min: 0, max: 100, required: true },
      socialStudies: { type: Number, min: 0, max: 100, required: true }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Result', resultSchema);
