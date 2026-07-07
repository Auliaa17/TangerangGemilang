const router = require('express').Router();
const db = require('../db');

router.get('/', async (req, res) => {
  const list = await db.getQna();
  return res.json({ qna: list });
});

router.post('/', async (req, res) => {
  const { name, question } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ message: 'Nama wajib diisi' });
  if (!question || !question.trim()) return res.status(400).json({ message: 'Pertanyaan wajib diisi' });

  const item = await db.createQna({ name: name.trim(), question: question.trim() });
  return res.status(201).json({ qna: item });
});

router.patch('/:id/answer', async (req, res) => {
  const auth = req.headers.authorization || '';
  const isLocal = req.ip === '::1' || req.ip === '127.0.0.1' || req.ip === '::ffff:127.0.0.1';

  if (!isLocal && !auth.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Akses ditolak' });
  }
  const { answer } = req.body;
  if (!answer || !answer.trim()) return res.status(400).json({ message: 'Jawaban wajib diisi' });

  const item = await db.answerQna(req.params.id, answer.trim());
  if (!item) return res.status(404).json({ message: 'Pertanyaan tidak ditemukan' });
  return res.json({ qna: item });
});

router.delete('/:id', async (req, res) => {
  const existing = await db.getQna();
  const found = existing.find(q => q.id === req.params.id);
  if (!found) return res.status(404).json({ message: 'Pertanyaan tidak ditemukan' });

  await db.deleteQna(req.params.id);
  return res.json({ message: 'Pertanyaan berhasil dihapus' });
});

module.exports = router;
