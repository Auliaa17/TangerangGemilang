const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// GET /announcements — publik
router.get('/', (req, res) => {
  const list = db.getAnnouncements();
  return res.json({ announcements: list });
});

// POST /announcements — admin
router.post('/', authMiddleware, adminOnly, (req, res) => {
  const { title, content, priority } = req.body;
  if (!title || !content) return res.status(400).json({ message: 'Title dan content wajib diisi' });
  const a = db.createAnnouncement({ title, content, priority: priority || 'normal' });
  return res.status(201).json({ announcement: a });
});

module.exports = router;
