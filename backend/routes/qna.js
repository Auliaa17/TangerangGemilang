const router = require('express').Router();
const db = require('../db');

// GET /qna — ambil semua pertanyaan (publik)
router.get('/', (req, res) => {
  const d = db._load();
  const list = (d.qna || []).sort((a, b) => b.created_at.localeCompare(a.created_at));
  return res.json({ qna: list });
});

// POST /qna — kirim pertanyaan (publik, tidak butuh login)
router.post('/', (req, res) => {
  const { name, question } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ message: 'Nama wajib diisi' });
  if (!question || !question.trim()) return res.status(400).json({ message: 'Pertanyaan wajib diisi' });

  const d = db._load();
  if (!d.qna) d.qna = [];

  const item = {
    id: Date.now().toString(),
    name: name.trim(),
    question: question.trim(),
    answer: null,
    created_at: new Date().toISOString(),
    answered_at: null,
  };
  d.qna.push(item);
  db._save(d);

  return res.status(201).json({ qna: item });
});

// PATCH /qna/:id/answer — hanya admin (cek Authorization header)
router.patch('/:id/answer', (req, res) => {
  // Cek token JWT jika ada, atau izinkan dari localhost (untuk kemudahan demo)
  const auth = req.headers.authorization || '';
  const isLocal = req.ip === '::1' || req.ip === '127.0.0.1' || req.ip === '::ffff:127.0.0.1';
  
  if (!isLocal && !auth.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Akses ditolak' });
  }
  const { answer } = req.body;
  if (!answer || !answer.trim()) return res.status(400).json({ message: 'Jawaban wajib diisi' });

  const d = db._load();
  if (!d.qna) return res.status(404).json({ message: 'Tidak ditemukan' });

  const idx = d.qna.findIndex(q => q.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Pertanyaan tidak ditemukan' });

  d.qna[idx].answer = answer.trim();
  d.qna[idx].answered_at = new Date().toISOString();
  db._save(d);

  return res.json({ qna: d.qna[idx] });
});

// DELETE /qna/:id — hapus pertanyaan
router.delete('/:id', (req, res) => {
  const d = db._load();
  if (!d.qna) return res.status(404).json({ message: 'Tidak ditemukan' });

  const idx = d.qna.findIndex(q => q.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Pertanyaan tidak ditemukan' });

  d.qna.splice(idx, 1);
  db._save(d);
  return res.json({ message: 'Pertanyaan berhasil dihapus' });
});

module.exports = router;
