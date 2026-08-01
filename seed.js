// Run with: npm run seed
// Wipes and repopulates Results, Notices, and Events with sample data.

require('dotenv').config();
const mongoose = require('mongoose');
const Result = require('./models/Result');
const Notice = require('./models/Notice');
const Event = require('./models/Event');

const results = [
  { rollNumber: 'SV-1042', studentName: 'Aarav Mehta', grade: '8', attendance: 92,
    marks: { mathematics: 88, science: 91, english: 79, socialStudies: 84 } },
  { rollNumber: 'SV-1088', studentName: 'Diya Kapoor', grade: '10', attendance: 96,
    marks: { mathematics: 95, science: 89, english: 92, socialStudies: 90 } },
  { rollNumber: 'SV-2011', studentName: 'Rohan Iyer', grade: '6', attendance: 87,
    marks: { mathematics: 72, science: 68, english: 75, socialStudies: 70 } },
  { rollNumber: 'SV-2075', studentName: 'Sara Khan', grade: '9', attendance: 94,
    marks: { mathematics: 81, science: 85, english: 88, socialStudies: 83 } },
];

const notices = [
  { title: 'Annual Sports Meet begins Aug 4 — parent registration open', category: 'event' },
  { title: 'Grade 10 Science Fair submissions due this Friday', category: 'academic' },
  { title: 'New library wing opens next term', category: 'general' },
  { title: 'Admissions for 2026–27 close September 15', category: 'admission' },
  { title: 'Inter-house Debate Finals — Auditorium, 4 PM Thursday', category: 'event' },
];

const events = [
  { title: 'Annual Sports Meet', date: new Date('2026-08-04'), location: 'Main Field', description: 'Track and field events for all grades.' },
  { title: 'Science Fair', date: new Date('2026-08-08'), location: 'Science Block', description: 'Grade 10 project exhibitions.' },
  { title: 'Debate Finals', date: new Date('2026-07-30'), location: 'Auditorium', description: 'Inter-house debate championship.' },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected — clearing existing data...');

  await Promise.all([Result.deleteMany({}), Notice.deleteMany({}), Event.deleteMany({})]);

  await Result.insertMany(results);
  await Notice.insertMany(notices);
  await Event.insertMany(events);

  console.log(`Seeded ${results.length} results, ${notices.length} notices, ${events.length} events.`);
  console.log('Try: GET /api/results/SV-1042');

  await mongoose.disconnect();
}

run().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
