const router = require('express').Router();
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const safe = u => { const { password, ...r } = u; return r; };

router.get('/me', authMiddleware, async (req, res) => {
  const user = await db.findUserById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
  return res.json({ user: safe(user) });
});

router.put('/me', authMiddleware, async (req, res) => {
  const { name, phone } = req.body;
  const user = await db.updateUser(req.user.id, { name, phone: phone || null });
  return res.json({ user: safe(user) });
});

module.exports = router;
