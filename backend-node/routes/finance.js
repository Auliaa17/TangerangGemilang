const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// Dashboard stats — admin only
router.get('/dashboard', authMiddleware, adminOnly, async (req, res) => {
  try {
    const stats = await db.getDashboardStats();
    return res.json({ stats });
  } catch (e) {
    console.error('Dashboard error:', e);
    return res.status(500).json({ message: 'Gagal memuat dashboard' });
  }
});

// List transactions — admin only
router.get('/transactions', authMiddleware, adminOnly, async (req, res) => {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.startDate) filter.startDate = req.query.startDate;
    if (req.query.endDate) filter.endDate = req.query.endDate;
    const list = await db.getTransactions(filter);
    return res.json({ transactions: list });
  } catch (e) {
    console.error('Transactions list error:', e);
    return res.status(500).json({ message: 'Gagal memuat transaksi' });
  }
});

// Create transaction — admin only
router.post('/transactions', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { type, amount, description, category, date } = req.body;
    if (!type || !['income', 'expense'].includes(type))
      return res.status(400).json({ message: 'Tipe harus income atau expense' });
    if (!amount || isNaN(amount) || Number(amount) <= 0)
      return res.status(400).json({ message: 'Jumlah harus angka positif' });
    if (!description || !description.trim())
      return res.status(400).json({ message: 'Deskripsi wajib diisi' });

    const t = await db.createTransaction({
      type,
      amount: Number(amount),
      description: description.trim(),
      category: (category || 'Umum').trim(),
      date: date || new Date().toISOString(),
    });
    return res.status(201).json({ transaction: t });
  } catch (e) {
    console.error('Create transaction error:', e);
    return res.status(500).json({ message: 'Gagal menyimpan transaksi' });
  }
});

// Delete transaction — admin only
router.delete('/transactions/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const ok = await db.deleteTransaction(req.params.id);
    if (!ok) return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
    return res.json({ message: 'Transaksi berhasil dihapus' });
  } catch (e) {
    console.error('Delete transaction error:', e);
    return res.status(500).json({ message: 'Gagal menghapus transaksi' });
  }
});

module.exports = router;
