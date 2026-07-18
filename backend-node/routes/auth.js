const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');
const { sanitize } = require('../middleware/sanitize');

if (!process.env.JWT_SECRET) {
  console.error('FATAL: JWT_SECRET environment variable is required');
  process.exit(1);
}
const JWT_SECRET = process.env.JWT_SECRET;
const safe = u => { const { password, ...r } = u; return r; };
const token = u => jwt.sign({ id: u.id, email: u.email, role: u.role }, JWT_SECRET, { expiresIn: '7d' });

router.post('/register', async (req, res) => {
  const { name, email, password, phone } = sanitize(req.body, ['name', 'email', 'password', 'phone']);
  if (!name || !email || !password) return res.status(400).json({ message: 'Nama, email, dan password wajib diisi' });
  if (password.length < 6) return res.status(400).json({ message: 'Password minimal 6 karakter' });
  if (await db.findUserByEmail(email)) return res.status(409).json({ message: 'Email sudah terdaftar' });
  const user = await db.createUser({ name, email, password: bcrypt.hashSync(password, 10), phone: phone || null, role: 'user' });
  return res.status(201).json({ token: token(user), user: safe(user) });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email dan password wajib diisi' });
  const user = await db.findUserByEmail(email);
  if (!user || !bcrypt.compareSync(password, user.password)) return res.status(401).json({ message: 'Email atau password salah' });
  return res.json({ token: token(user), user: safe(user) });
});

router.get('/me', authMiddleware, async (req, res) => {
  const user = await db.findUserById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
  return res.json({ user: safe(user) });
});

router.put('/password', authMiddleware, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) return res.status(400).json({ message: 'Kedua password wajib diisi' });
  if (newPassword.length < 6) return res.status(400).json({ message: 'Password baru minimal 6 karakter' });
  const user = await db.findUserById(req.user.id);
  if (!bcrypt.compareSync(currentPassword, user.password)) return res.status(401).json({ message: 'Password lama salah' });
  await db.updateUser(req.user.id, { password: bcrypt.hashSync(newPassword, 10) });
  return res.json({ message: 'Password berhasil diperbarui' });
});

module.exports = router;
