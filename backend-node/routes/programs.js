const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

function fmtPrice(n) {
  return 'Rp ' + Number(n).toLocaleString('id-ID');
}

function enrichProgram(p) {
  return {
    ...p,
    priceFormatted: fmtPrice(p.price),
    available: p.quota - p.registered,
    isFull: p.registered >= p.quota,
  };
}

router.get('/', async (req, res) => {
  const { category } = req.query;
  const rows = await db.getPrograms(category);
  res.json(rows.map(enrichProgram));
});

router.get('/:id', async (req, res) => {
  const p = await db.getProgram(req.params.id);
  if (!p) return res.status(404).json({ message: 'Program tidak ditemukan' });
  res.json(enrichProgram(p));
});

router.post('/', authMiddleware, adminOnly, async (req, res) => {
  const { name, category, description, price, duration, schedule, quota, coach } = req.body;
  const p = await db.createProgram({ name, category, description, price, duration, schedule, quota, coach });
  res.status(201).json(enrichProgram(p));
});

router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  const { name, category, description, price, duration, schedule, quota, coach, is_active } = req.body;
  const p = await db.updateProgram(req.params.id, { name, category, description, price, duration, schedule, quota, coach, is_active });
  res.json(enrichProgram(p));
});

module.exports = router;
