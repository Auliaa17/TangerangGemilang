const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { sanitize } = require('../middleware/sanitize');

router.post('/', async (req, res) => {
  const {
    full_name, birth_date, gender, address, phone,
    parent_name, parent_phone, category, position,
    experience, school, notes,
  } = sanitize(req.body, [
    'full_name', 'birth_date', 'gender', 'address', 'phone',
    'parent_name', 'parent_phone', 'category', 'position',
    'experience', 'school', 'notes',
  ]);

  if (!full_name || !birth_date || !gender || !address || !phone ||
      !parent_name || !parent_phone || !category || !position)
    return res.status(400).json({ message: 'Semua field wajib diisi' });

  if (phone.replace(/[^0-9]/g, '').length < 10)
    return res.status(400).json({ message: 'Nomor HP tidak valid' });

  let user_id = 'guest';
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    try {
      const jwt = require('jsonwebtoken');
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await db.findUserById(decoded.id);
      if (user) user_id = user.id;
    } catch {}
  }

  const reg = await db.createRegistration({
    user_id,
    full_name, birth_date, gender, address, phone,
    parent_name, parent_phone, category, position,
    experience: experience || 'Pemula',
    school: school || null,
    notes: notes || null,
  });
  return res.status(201).json({ registration: reg });
});

router.get('/mine', authMiddleware, async (req, res) => {
  const all = await db.getRegistrations({ user_id: req.user.id });
  return res.json({ registrations: all });
});

router.get('/', authMiddleware, adminOnly, async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.category) filter.category = req.query.category;
  return res.json({ registrations: await db.getRegistrations(filter) });
});

router.get('/:id', authMiddleware, async (req, res) => {
  const reg = await db.findRegistration(req.params.id);
  if (!reg) return res.status(404).json({ message: 'Pendaftaran tidak ditemukan' });

  if (req.user.role !== 'admin' && reg.user_id !== req.user.id) {
    return res.status(403).json({ message: 'Akses ditolak' });
  }

  return res.json({ registration: reg });
});

router.patch('/:id/status', authMiddleware, adminOnly, async (req, res) => {
  const { status } = req.body;
  if (!['pending', 'diterima', 'ditolak'].includes(status))
    return res.status(400).json({ message: 'Status tidak valid' });
  const reg = await db.updateRegistration(req.params.id, { status });
  return res.json({ registration: reg });
});

router.delete('/:id', authMiddleware, async (req, res) => {
  const reg = await db.findRegistration(req.params.id);
  if (!reg) return res.status(404).json({ message: 'Pendaftaran tidak ditemukan' });

  if (req.user.role !== 'admin' && reg.user_id !== req.user.id) {
    return res.status(403).json({ message: 'Akses ditolak' });
  }

  await db.deleteRegistration(req.params.id);
  return res.json({ message: 'Pendaftaran berhasil dibatalkan' });
});

module.exports = router;
