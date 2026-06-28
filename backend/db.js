/**
 * Database layer — pure JSON file, tanpa dependency eksternal.
 * Semua data disimpan di backend/data/db.json
 */
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// ── Read / Write ─────────────────────────────────────────────────────────────
function read() {
  if (!fs.existsSync(DB_FILE)) return null;
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8')); } catch { return null; }
}

function write(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// ── Init schema & seed ───────────────────────────────────────────────────────
let _db = read();
if (!_db) {
  _db = { users: [], registrations: [], schedules: [], announcements: [] };

  // Seed admin
  _db.users.push({
    id: uuidv4(), name: 'Admin Tangerang Gemilang',
    email: 'admin@voligemilang.id',
    password: bcrypt.hashSync('admin123', 10),
    phone: '08111000001', role: 'admin',
    created_at: new Date().toISOString(),
  });
  _db.users.push({
    id: uuidv4(), name: 'Sandra Dwi',
    email: 'sandra@gmail.com',
    password: bcrypt.hashSync('user123', 10),
    phone: '08123456789', role: 'user',
    created_at: new Date().toISOString(),
  });

  // Seed schedules — data spesifik Tangerang Gemilang
  [
    // SELASA
    { title: 'Putra/Putri A Senior', category: 'Senior', day: 'Selasa', time_start: '17:00', time_end: '20:00', location: 'GOR PWS', coach: 'Bambang Siswantoro' },

    // RABU
    { title: 'Putri C', category: 'Putri C', day: 'Rabu', time_start: '17:30', time_end: '20:30', location: 'GOR Sudirman', coach: 'Muhammad Rifki' },

    // KAMIS
    { title: 'Putra/Putri C', category: 'Putra/Putri C', day: 'Kamis', time_start: '16:00', time_end: '18:00', location: 'GOR PWS', coach: 'Arif Rohman Habibie' },
    { title: 'Putri B', category: 'Putri B', day: 'Kamis', time_start: '16:00', time_end: '19:00', location: 'GOR PWS', coach: 'Muhammad Rifki' },
    { title: 'Putri A', category: 'Putri A', day: 'Kamis', time_start: '17:00', time_end: '19:30', location: 'GOR PWS', coach: 'Bambang Siswantoro' },

    // SABTU
    { title: 'Putra/Putri C', category: 'Putra/Putri C', day: 'Sabtu', time_start: '11:00', time_end: '14:00', location: 'GOR PWS', coach: 'Arif Rohman Habibie' },
    { title: 'Putra/Putri B', category: 'Putra/Putri B', day: 'Sabtu', time_start: '13:00', time_end: '15:30', location: 'GOR PWS', coach: 'Muhammad Rifki' },
    { title: 'Putra/Putri A', category: 'Putra/Putri A', day: 'Sabtu', time_start: '14:00', time_end: '17:00', location: 'GOR PWS', coach: 'Bambang Siswantoro' },

    // MINGGU
    { title: 'Putra/Putri C', category: 'Putra/Putri C', day: 'Minggu', time_start: '11:00', time_end: '14:00', location: 'GOR PWS', coach: 'Arif Rohman Habibie' },
    { title: 'Putra/Putri B', category: 'Putra/Putri B', day: 'Minggu', time_start: '13:00', time_end: '15:30', location: 'GOR PWS', coach: 'Muhammad Rifki' },
    { title: 'Putra/Putri A', category: 'Putra/Putri A', day: 'Minggu', time_start: '14:00', time_end: '17:00', location: 'GOR PWS', coach: 'Bambang Siswantoro' },
  ].forEach(s => _db.schedules.push({ id: uuidv4(), ...s, created_at: new Date().toISOString() }));

  // Seed announcements
  [
    { title: 'Pendaftaran Atlet Baru Dibuka!', content: 'Sekolah Bola Voli Tangerang Gemilang membuka pendaftaran atlet baru untuk semua kategori usia. Segera daftarkan dirimu dan raih prestasi bersama kami!', priority: 'penting' },
    { title: 'Jadwal Seleksi Bulan Juli 2026', content: 'Seleksi perdana akan dilaksanakan pada 5 Juli 2026 di GOR Tangerang Gemilang. Peserta wajib membawa peralatan olahraga lengkap.', priority: 'penting' },
    { title: 'Selamat kepada Tim U-16!', content: 'Tim U-16 Tangerang Gemilang meraih Juara 2 pada Turnamen Voli Pelajar Banten 2026. Terus semangat!', priority: 'normal' },
  ].forEach(a => _db.announcements.push({ id: uuidv4(), ...a, created_at: new Date().toISOString() }));

  write(_db);
}

// ── Simple ORM helpers ───────────────────────────────────────────────────────
const db = {
  _load() { return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8')); },
  _save(data) { write(data); },

  // users
  findUser(pred) { return this._load().users.find(pred) || null; },
  findUserById(id) { return this.findUser(u => u.id === id); },
  findUserByEmail(email) { return this.findUser(u => u.email === email); },
  createUser(data) {
    const d = this._load();
    const user = { id: uuidv4(), ...data, created_at: new Date().toISOString() };
    d.users.push(user); this._save(d); return user;
  },
  updateUser(id, patch) {
    const d = this._load();
    d.users = d.users.map(u => u.id === id ? { ...u, ...patch } : u);
    this._save(d);
    return d.users.find(u => u.id === id);
  },

  // registrations
  getRegistrations(filter = {}) {
    let r = this._load().registrations;
    if (filter.user_id) r = r.filter(x => x.user_id === filter.user_id);
    if (filter.status) r = r.filter(x => x.status === filter.status);
    if (filter.category) r = r.filter(x => x.category === filter.category);
    return r.sort((a, b) => b.created_at.localeCompare(a.created_at));
  },
  findRegistration(id) { return this._load().registrations.find(r => r.id === id) || null; },
  createRegistration(data) {
    const d = this._load();
    const reg = { id: uuidv4(), ...data, status: 'pending', created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    d.registrations.push(reg); this._save(d); return reg;
  },
  updateRegistration(id, patch) {
    const d = this._load();
    d.registrations = d.registrations.map(r => r.id === id ? { ...r, ...patch, updated_at: new Date().toISOString() } : r);
    this._save(d);
    return d.registrations.find(r => r.id === id);
  },
  deleteRegistration(id) {
    const d = this._load();
    d.registrations = d.registrations.filter(r => r.id !== id);
    this._save(d);
  },

  // schedules
  getSchedules(category) {
    let s = this._load().schedules;
    if (category) s = s.filter(x => x.category === category);
    return s;
  },
  createSchedule(data) {
    const d = this._load();
    const s = { id: uuidv4(), ...data, created_at: new Date().toISOString() };
    d.schedules.push(s); this._save(d); return s;
  },

  // announcements
  getAnnouncements() {
    return this._load().announcements.sort((a, b) => b.created_at.localeCompare(a.created_at));
  },
  createAnnouncement(data) {
    const d = this._load();
    const a = { id: uuidv4(), ...data, created_at: new Date().toISOString() };
    d.announcements.push(a); this._save(d); return a;
  },
};

module.exports = db;
