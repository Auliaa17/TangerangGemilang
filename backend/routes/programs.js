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

// GET /programs
router.get('/', (req, res) => {
  const { category } = req.query;
  let rows;
  if (category) {
    rows = db.prepare('SELECT * FROM programs WHERE category = ? AND is_active = 1').all(category);
  } else {
    rows = db.prepare('SELECT * FROM programs WHERE is_active = 1').all();
  }
  res.json(rows.map(enrichProgram));
});

// GET /programs/:id
router.get('/:id', (req, res) => {
  const p = db.prepare('SELECT * FROM programs WHERE id = ?').get(req.params.id);
  if (!p) return res.status(404).json({ message: 'Program tidak ditemukan' });
  res.json(enrichProgram(p));
});

// POST /programs (admin)
router.post('/', authMiddleware, adminOnly, (req, res) => {
  const { name, category, description, price, duration, schedule, quota, coach } = req.body;
  const result = db.prepare(
    'INSERT INTO programs (name, category, description, price, duration, schedule, quota, coach) VALUES (?,?,?,?,?,?,?,?)'
  ).run(name, category, description, price, duration, schedule, quota || 20, coach);
  const p = db.prepare('SELECT * FROM programs WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(enrichProgram(p));
});

// PUT /programs/:id (admin)
router.put('/:id', authMiddleware, adminOnly, (req, res) => {
  const { name, category, description, price, duration, schedule, quota, coach, is_active } = req.body;
  db.prepare(
    'UPDATE programs SET name=?, category=?, description=?, price=?, duration=?, schedule=?, quota=?, coach=?, is_active=? WHERE id=?'
  ).run(name, category, description, price, duration, schedule, quota, coach, is_active ?? 1, req.params.id);
  const p = db.prepare('SELECT * FROM programs WHERE id = ?').get(req.params.id);
  res.json(enrichProgram(p));
});

module.exports = router;
