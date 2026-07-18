// Baca .env manual tanpa package dotenv
const fs = require('fs');
const path = require('path');
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
  fs.readFileSync(envFile, 'utf-8').split('\n').forEach(line => {
    const [k, ...v] = line.split('=');
    if (k && v.length) process.env[k.trim()] = v.join('=').trim();
  });
}

require('express-async-errors');
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map(s => s.trim()) : '*',
}));
app.use(express.json());

// ── Routes ──
app.use('/auth', require('./routes/auth'));
app.use('/users', require('./routes/users'));
app.use('/registrations', require('./routes/registrations'));
app.use('/schedules', require('./routes/schedules'));
app.use('/announcements', require('./routes/announcements'));
app.use('/qna', require('./routes/qna'));
app.use('/programs', require('./routes/programs'));
app.use('/finance', require('./routes/finance'));

// ── Health check ──
app.get('/health', (_, res) => res.json({ status: 'ok', app: 'Toko Buku Aul API', version: '1.0.0' }));

// ── 404 handler ──
app.use((req, res) => res.status(404).json({ message: `Route ${req.method} ${req.path} tidak ditemukan` }));

// ── Error handler ──
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`✅ Server Toko Buku Aul berjalan di http://localhost:${PORT}`);
});
