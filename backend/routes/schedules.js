const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// GET /schedules — publik
router.get('/', (req, res) => {
  let list = db.getSchedules();
  if (req.query.category) list = list.filter(s => s.category === req.query.category);
  if (req.query.day) list = list.filter(s => s.day === req.query.day);
  return res.json({ schedules: list });
});

// POST /schedules — admin
router.post('/', authMiddleware, adminOnly, (req, res) => {
  const { title, category, day, time_start, time_end, location, coach } = req.body;
  if (!title || !category || !day || !time_start || !time_end || !coach)
    return res.status(400).json({ message: 'Field wajib tidak lengkap' });
  const s = db.createSchedule({ title, category, day, time_start, time_end, location: location || 'GOR PWS', coach });
  return res.status(201).json({ schedule: s });
});

module.exports = router;
