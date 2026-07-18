const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const DB_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');

let data = null;

function load() {
  if (data) return data;
  if (fs.existsSync(DB_FILE)) {
    data = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  } else {
    data = seedData();
    save();
  }
  return data;
}

function save() {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function seedData() {
  const adminId = uuidv4();
  const userId = uuidv4();
  return {
    users: [
      { id: adminId, name: 'Admin Toko Buku Aul', email: 'admin@tokobukuaul.id', password: bcrypt.hashSync('admin123', 10), phone: '08111000001', role: 'admin', created_at: new Date().toISOString() },
      { id: userId, name: 'Sandra Dwi', email: 'sandra@gmail.com', password: bcrypt.hashSync('user123', 10), phone: '08123456789', role: 'user', created_at: new Date().toISOString() },
    ],
    registrations: [],
    schedules: [
      { id: uuidv4(), title: 'Putra/Putri A Senior', category: 'Senior', day: 'Selasa', time_start: '17:00', time_end: '20:00', location: 'GOR PWS', coach: 'Bambang Siswantoro', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Putra/Putri C', category: 'Putra/Putri C', day: 'Kamis', time_start: '16:00', time_end: '18:00', location: 'GOR PWS', coach: 'Arif Rohman Habibie', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Putri B', category: 'Putri B', day: 'Kamis', time_start: '16:00', time_end: '19:00', location: 'GOR PWS', coach: 'Muhammad Rifki', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Putri A', category: 'Putri A', day: 'Kamis', time_start: '17:00', time_end: '19:30', location: 'GOR PWS', coach: 'Bambang Siswantoro', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Putra/Putri C', category: 'Putra/Putri C', day: 'Sabtu', time_start: '11:00', time_end: '14:00', location: 'GOR PWS', coach: 'Arif Rohman Habibie', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Putra/Putri B', category: 'Putra/Putri B', day: 'Sabtu', time_start: '13:00', time_end: '15:30', location: 'GOR PWS', coach: 'Muhammad Rifki', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Putra/Putri A', category: 'Putra/Putri A', day: 'Sabtu', time_start: '14:00', time_end: '17:00', location: 'GOR PWS', coach: 'Bambang Siswantoro', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Putra/Putri C', category: 'Putra/Putri C', day: 'Minggu', time_start: '11:00', time_end: '14:00', location: 'GOR PWS', coach: 'Arif Rohman Habibie', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Putra/Putri B', category: 'Putra/Putri B', day: 'Minggu', time_start: '13:00', time_end: '15:30', location: 'GOR PWS', coach: 'Muhammad Rifki', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Putra/Putri A', category: 'Putra/Putri A', day: 'Minggu', time_start: '14:00', time_end: '17:00', location: 'GOR PWS', coach: 'Bambang Siswantoro', created_at: new Date().toISOString() },
    ],
    announcements: [
      { id: uuidv4(), title: 'Promo Spesial!', content: 'Toko Buku Aul menghadirkan promo spesial untuk setiap pembelian buku. Dapatkan diskon menarik untuk setiap pembelian!', priority: 'penting', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Koleksi Buku Baru!', content: 'Koleksi buku terbaru sudah tersedia. Temukan berbagai judul buku menarik dari penulis terkenal.', priority: 'penting', created_at: new Date().toISOString() },
      { id: uuidv4(), title: 'Selamat Membaca!', content: 'Temukan pengalaman membaca yang menyenangkan bersama Toko Buku Aul. Buku berkualitas dengan harga terbaik.', priority: 'normal', created_at: new Date().toISOString() },
    ],
    qna: [],
    programs: [],
    transactions: [
      {
        id: uuidv4(), type: 'income', amount: 5000000,
        description: 'Modal awal toko', category: 'Modal',
        date: new Date(Date.now() - 7 * 86400000).toISOString(),
        created_at: new Date(Date.now() - 7 * 86400000).toISOString(),
      },
      {
        id: uuidv4(), type: 'income', amount: 150000,
        description: 'Penjualan buku "Pemrograman Web"', category: 'Penjualan',
        date: new Date(Date.now() - 5 * 86400000).toISOString(),
        created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
      },
      {
        id: uuidv4(), type: 'expense', amount: 200000,
        description: 'Beli stok buku baru', category: 'Stok',
        date: new Date(Date.now() - 3 * 86400000).toISOString(),
        created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
      },
      {
        id: uuidv4(), type: 'income', amount: 85000,
        description: 'Penjualan buku "React Native"', category: 'Penjualan',
        date: new Date(Date.now() - 2 * 86400000).toISOString(),
        created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
      },
      {
        id: uuidv4(), type: 'expense', amount: 75000,
        description: 'Biaya kirim pesanan', category: 'Operasional',
        date: new Date(Date.now() - 1 * 86400000).toISOString(),
        created_at: new Date(Date.now() - 1 * 86400000).toISOString(),
      },
    ],
  };
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

const db = {
  async findUser(pred) {
    return load().users.find(pred) || null;
  },

  async findUserById(id) {
    return load().users.find(u => u.id === id) || null;
  },

  async findUserByEmail(email) {
    return load().users.find(u => u.email === email) || null;
  },

  async createUser(input) {
    const id = uuidv4();
    const user = {
      id, name: input.name, email: input.email, password: input.password,
      phone: input.phone || null, role: input.role || 'user',
      created_at: new Date().toISOString(),
    };
    load().users.push(user);
    save();
    return deepClone(user);
  },

  async updateUser(id, patch) {
    const users = load().users;
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    Object.assign(users[idx], patch);
    save();
    return deepClone(users[idx]);
  },

  async getRegistrations(filter = {}) {
    let list = load().registrations;
    if (filter.user_id) list = list.filter(r => r.user_id === filter.user_id);
    if (filter.status) list = list.filter(r => r.status === filter.status);
    if (filter.category) list = list.filter(r => r.category === filter.category);
    list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    return list;
  },

  async findRegistration(id) {
    return load().registrations.find(r => r.id === id) || null;
  },

  async createRegistration(input) {
    const id = uuidv4();
    const now = new Date().toISOString();
    const reg = {
      id, user_id: input.user_id || 'guest', full_name: input.full_name,
      birth_date: input.birth_date, gender: input.gender, address: input.address,
      phone: input.phone, parent_name: input.parent_name, parent_phone: input.parent_phone,
      category: input.category, position: input.position,
      experience: input.experience || 'Pemula', school: input.school || null,
      notes: input.notes || null, status: 'pending',
      created_at: now, updated_at: now,
    };
    load().registrations.push(reg);
    save();
    return deepClone(reg);
  },

  async updateRegistration(id, patch) {
    const list = load().registrations;
    const idx = list.findIndex(r => r.id === id);
    if (idx === -1) return null;
    Object.assign(list[idx], patch, { updated_at: new Date().toISOString() });
    save();
    return deepClone(list[idx]);
  },

  async deleteRegistration(id) {
    const list = load().registrations;
    const idx = list.findIndex(r => r.id === id);
    if (idx !== -1) { list.splice(idx, 1); save(); }
  },

  async getSchedules() {
    const dayOrder = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
    const list = [...load().schedules];
    list.sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day) || a.time_start.localeCompare(b.time_start));
    return list;
  },

  async createSchedule(input) {
    const id = uuidv4();
    const s = { id, title: input.title, category: input.category, day: input.day,
      time_start: input.time_start, time_end: input.time_end,
      location: input.location || 'GOR PWS', coach: input.coach,
      created_at: new Date().toISOString() };
    load().schedules.push(s);
    save();
    return deepClone(s);
  },

  async getAnnouncements() {
    const list = [...load().announcements];
    list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    return list;
  },

  async createAnnouncement(input) {
    const id = uuidv4();
    const a = { id, title: input.title, content: input.content,
      priority: input.priority || 'normal', created_at: new Date().toISOString() };
    load().announcements.push(a);
    save();
    return deepClone(a);
  },

  async getQna() {
    const list = [...load().qna];
    list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    return list;
  },

  async createQna(input) {
    const id = uuidv4();
    const q = { id, name: input.name, question: input.question,
      answer: null, created_at: new Date().toISOString(), answered_at: null };
    load().qna.push(q);
    save();
    return deepClone(q);
  },

  async answerQna(id, answer) {
    const list = load().qna;
    const idx = list.findIndex(q => q.id === id);
    if (idx === -1) return null;
    list[idx].answer = answer;
    list[idx].answered_at = new Date().toISOString();
    save();
    return deepClone(list[idx]);
  },

  async deleteQna(id) {
    const list = load().qna;
    const idx = list.findIndex(q => q.id === id);
    if (idx !== -1) { list.splice(idx, 1); save(); }
  },

  async getPrograms(category) {
    let list = load().programs.filter(p => p.is_active !== 0);
    if (category) list = list.filter(p => p.category === category);
    return list;
  },

  async getProgram(id) {
    return load().programs.find(p => p.id == id) || null;
  },

  async createProgram(input) {
    const id = load().programs.reduce((max, p) => Math.max(max, p.id || 0), 0) + 1;
    const p = { id, name: input.name, category: input.category,
      description: input.description || null, price: input.price,
      duration: input.duration || null, schedule: input.schedule || null,
      quota: input.quota || 20, registered: 0, coach: input.coach || null,
      is_active: 1, created_at: new Date().toISOString() };
    load().programs.push(p);
    save();
    return deepClone(p);
  },

  async updateProgram(id, input) {
    const list = load().programs;
    const idx = list.findIndex(p => p.id == id);
    if (idx === -1) return null;
    for (const key of ['name', 'category', 'description', 'price', 'duration', 'schedule', 'quota', 'coach', 'is_active']) {
      if (input[key] !== undefined) list[idx][key] = input[key];
    }
    save();
    return deepClone(list[idx]);
  },

  // ── Transactions / Finance ──
  async getTransactions(filter = {}) {
    let list = [...load().transactions];
    if (filter.type) list = list.filter(t => t.type === filter.type);
    if (filter.startDate) list = list.filter(t => new Date(t.date) >= new Date(filter.startDate));
    if (filter.endDate) list = list.filter(t => new Date(t.date) <= new Date(filter.endDate));
    list.sort((a, b) => new Date(b.date) - new Date(a.date));
    return list;
  },

  async createTransaction(input) {
    const id = uuidv4();
    const now = new Date().toISOString();
    const t = {
      id, type: input.type, amount: Number(input.amount),
      description: input.description || '',
      category: input.category || 'Umum',
      date: input.date || now,
      created_at: now,
    };
    load().transactions.push(t);
    save();
    return deepClone(t);
  },

  async deleteTransaction(id) {
    const list = load().transactions;
    const idx = list.findIndex(t => t.id === id);
    if (idx !== -1) { list.splice(idx, 1); save(); return true; }
    return false;
  },

  async getDashboardStats() {
    const transactions = load().transactions;
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = totalIncome - totalExpense;

    const months = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const key = `${y}-${m}`;
      months[key] = { month: key, income: 0, expense: 0 };
    }
    for (const t of transactions) {
      const key = t.date.slice(0, 7);
      if (months[key]) months[key][t.type] += t.amount;
    }

    return {
      totalIncome,
      totalExpense,
      balance,
      transactionCount: transactions.length,
      monthly: Object.values(months),
      recentTransactions: transactions.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10),
    };
  },
};

console.log('Database file siap');
module.exports = db;
