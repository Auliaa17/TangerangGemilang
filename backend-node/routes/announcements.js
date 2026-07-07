const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

router.get('/', async (req, res) => {
  const list = await db.getAnnouncements();
  return res.json({ announcements: list });
});

router.post('/', authMiddleware, adminOnly, async (req, res) => {
  const { title, content, priority } = req.body;
  if (!title || !content) return res.status(400).json({ message: 'Title dan content wajib diisi' });
  const a = await db.createAnnouncement({ title, content, priority: priority || 'normal' });
  return res.status(201).json({ announcement: a });
});

module.exports = router;
