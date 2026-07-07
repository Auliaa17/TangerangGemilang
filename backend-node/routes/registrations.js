const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

router.post('/', async (req, res) => {
  const {
    full_name, birth_date, gender, address, phone,
    parent_name, parent_phone, category, position,
    experience, school, notes,
  } = req.body;

  if (!full_name || !birth_date || !gender || !address || !phone ||
      !parent_name || !parent_phone || !category || !position)
    return res.status(400).json({ message: 'Semua field wajib diisi' });

  const reg = await db.createRegistration({
    user_id: 'guest',
    full_name, birth_date, gender, address, phone,
    parent_name, parent_phone, category, position,
    experience: experience || 'Pemula',
    school: school || null,
    notes: notes || null,
  });
  return res.status(201).json({ registration: reg });
});

router.get('/mine', async (req, res) => {
  const { phone } = req.query;
  if (!phone) return res.json({ registrations: [] });
  const all = await db.getRegistrations({});
  const filtered = all.filter(r => r.phone === phone);
  return res.json({ registrations: filtered });
});

router.get('/', authMiddleware, adminOnly, async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.category) filter.category = req.query.category;
  return res.json({ registrations: await db.getRegistrations(filter) });
});

router.get('/:id', async (req, res) => {
  const reg = await db.findRegistration(req.params.id);
  if (!reg) return res.status(404).json({ message: 'Pendaftaran tidak ditemukan' });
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
  await db.deleteRegistration(req.params.id);
  return res.json({ message: 'Pendaftaran berhasil dibatalkan' });
});

module.exports = router;
