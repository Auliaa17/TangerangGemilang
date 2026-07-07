const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const DB_CONFIG = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'toko_buku_aul',
  waitForConnections: true,
  connectionLimit: 10,
};

let pool;

async function initDB() {
  const initConn = await mysql.createConnection({
    host: DB_CONFIG.host,
    user: DB_CONFIG.user,
    password: DB_CONFIG.password,
  });
  await initConn.execute(`CREATE DATABASE IF NOT EXISTS \`${DB_CONFIG.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await initConn.end();

  pool = mysql.createPool(DB_CONFIG);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id VARCHAR(36) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      phone VARCHAR(20) DEFAULT NULL,
      role VARCHAR(20) DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS registrations (
      id VARCHAR(36) PRIMARY KEY,
      user_id VARCHAR(36) DEFAULT 'guest',
      full_name VARCHAR(255) NOT NULL,
      birth_date DATE NOT NULL,
      gender VARCHAR(10) NOT NULL,
      address TEXT NOT NULL,
      phone VARCHAR(20) NOT NULL,
      parent_name VARCHAR(255) NOT NULL,
      parent_phone VARCHAR(20) NOT NULL,
      category VARCHAR(50) NOT NULL,
      position VARCHAR(50) NOT NULL,
      experience VARCHAR(50) DEFAULT 'Pemula',
      school VARCHAR(255) DEFAULT NULL,
      notes TEXT DEFAULT NULL,
      status VARCHAR(20) DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS schedules (
      id VARCHAR(36) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(50) NOT NULL,
      day VARCHAR(20) NOT NULL,
      time_start VARCHAR(10) NOT NULL,
      time_end VARCHAR(10) NOT NULL,
      location VARCHAR(255) DEFAULT 'GOR PWS',
      coach VARCHAR(255) NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS announcements (
      id VARCHAR(36) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      content TEXT NOT NULL,
      priority VARCHAR(20) DEFAULT 'normal',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS qna (
      id VARCHAR(36) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      question TEXT NOT NULL,
      answer TEXT DEFAULT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      answered_at DATETIME DEFAULT NULL
    )
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS programs (
      id INTEGER PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(50) NOT NULL,
      description TEXT,
      price INTEGER NOT NULL,
      duration VARCHAR(100),
      schedule TEXT,
      quota INTEGER DEFAULT 20,
      registered INTEGER DEFAULT 0,
      coach VARCHAR(255),
      is_active TINYINT(1) DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const [users] = await pool.execute('SELECT COUNT(*) as count FROM users');
  if (users[0].count === 0) {
    await seedData();
  }

  console.log('Database MySQL siap');
}

async function seedData() {
  await pool.execute(
    'INSERT INTO users (id, name, email, password, phone, role) VALUES (?, ?, ?, ?, ?, ?)',
    [uuidv4(), 'Admin Toko Buku Aul', 'admin@tokobukuaul.id', bcrypt.hashSync('admin123', 10), '08111000001', 'admin']
  );
  await pool.execute(
    'INSERT INTO users (id, name, email, password, phone, role) VALUES (?, ?, ?, ?, ?, ?)',
    [uuidv4(), 'Sandra Dwi', 'sandra@gmail.com', bcrypt.hashSync('user123', 10), '08123456789', 'user']
  );

  const scheduleData = [
    { title: 'Putra/Putri A Senior', category: 'Senior', day: 'Selasa', time_start: '17:00', time_end: '20:00', location: 'GOR PWS', coach: 'Bambang Siswantoro' },

    { title: 'Putra/Putri C', category: 'Putra/Putri C', day: 'Kamis', time_start: '16:00', time_end: '18:00', location: 'GOR PWS', coach: 'Arif Rohman Habibie' },
    { title: 'Putri B', category: 'Putri B', day: 'Kamis', time_start: '16:00', time_end: '19:00', location: 'GOR PWS', coach: 'Muhammad Rifki' },
    { title: 'Putri A', category: 'Putri A', day: 'Kamis', time_start: '17:00', time_end: '19:30', location: 'GOR PWS', coach: 'Bambang Siswantoro' },
    { title: 'Putra/Putri C', category: 'Putra/Putri C', day: 'Sabtu', time_start: '11:00', time_end: '14:00', location: 'GOR PWS', coach: 'Arif Rohman Habibie' },
    { title: 'Putra/Putri B', category: 'Putra/Putri B', day: 'Sabtu', time_start: '13:00', time_end: '15:30', location: 'GOR PWS', coach: 'Muhammad Rifki' },
    { title: 'Putra/Putri A', category: 'Putra/Putri A', day: 'Sabtu', time_start: '14:00', time_end: '17:00', location: 'GOR PWS', coach: 'Bambang Siswantoro' },
    { title: 'Putra/Putri C', category: 'Putra/Putri C', day: 'Minggu', time_start: '11:00', time_end: '14:00', location: 'GOR PWS', coach: 'Arif Rohman Habibie' },
    { title: 'Putra/Putri B', category: 'Putra/Putri B', day: 'Minggu', time_start: '13:00', time_end: '15:30', location: 'GOR PWS', coach: 'Muhammad Rifki' },
    { title: 'Putra/Putri A', category: 'Putra/Putri A', day: 'Minggu', time_start: '14:00', time_end: '17:00', location: 'GOR PWS', coach: 'Bambang Siswantoro' },
  ];
  for (const s of scheduleData) {
    await pool.execute(
      'INSERT INTO schedules (id, title, category, day, time_start, time_end, location, coach) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [uuidv4(), s.title, s.category, s.day, s.time_start, s.time_end, s.location, s.coach]
    );
  }

  await pool.execute(
    'INSERT INTO announcements (id, title, content, priority) VALUES (?, ?, ?, ?)',
    [uuidv4(), 'Promo Spesial!', 'Toko Buku Aul menghadirkan promo spesial untuk setiap pembelian buku. Dapatkan diskon menarik untuk setiap pembelian!', 'penting']
  );
  await pool.execute(
    'INSERT INTO announcements (id, title, content, priority) VALUES (?, ?, ?, ?)',
    [uuidv4(), 'Koleksi Buku Baru!', 'Koleksi buku terbaru sudah tersedia. Temukan berbagai judul buku menarik dari penulis terkenal.', 'penting']
  );
  await pool.execute(
    'INSERT INTO announcements (id, title, content, priority) VALUES (?, ?, ?, ?)',
    [uuidv4(), 'Selamat Membaca!', 'Temukan pengalaman membaca yang menyenangkan bersama Toko Buku Aul. Buku berkualitas dengan harga terbaik.', 'normal']
  );
}

initDB().catch(err => {
  console.error('Gagal inisialisasi database:', err.message);
  process.exit(1);
});

const db = {
  _pool: () => pool,

  async findUser(pred) {
    const [rows] = await pool.execute('SELECT * FROM users');
    return rows.find(pred) || null;
  },

  async findUserById(id) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0] || null;
  },

  async findUserByEmail(email) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  },

  async createUser(data) {
    const id = uuidv4();
    await pool.execute(
      'INSERT INTO users (id, name, email, password, phone, role) VALUES (?, ?, ?, ?, ?, ?)',
      [id, data.name, data.email, data.password, data.phone || null, data.role || 'user']
    );
    return this.findUserById(id);
  },

  async updateUser(id, patch) {
    const fields = [];
    const values = [];
    for (const [key, value] of Object.entries(patch)) {
      fields.push(`${key} = ?`);
      values.push(value);
    }
    if (fields.length === 0) return this.findUserById(id);
    values.push(id);
    await pool.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);
    return this.findUserById(id);
  },

  async getRegistrations(filter = {}) {
    let sql = 'SELECT * FROM registrations';
    const conditions = [];
    const values = [];
    if (filter.user_id) { conditions.push('user_id = ?'); values.push(filter.user_id); }
    if (filter.status) { conditions.push('status = ?'); values.push(filter.status); }
    if (filter.category) { conditions.push('category = ?'); values.push(filter.category); }
    if (conditions.length > 0) sql += ' WHERE ' + conditions.join(' AND ');
    sql += ' ORDER BY created_at DESC';
    const [rows] = await pool.execute(sql, values);
    return rows;
  },

  async findRegistration(id) {
    const [rows] = await pool.execute('SELECT * FROM registrations WHERE id = ?', [id]);
    return rows[0] || null;
  },

  async createRegistration(data) {
    const id = uuidv4();
    await pool.execute(
      `INSERT INTO registrations (id, user_id, full_name, birth_date, gender, address, phone,
        parent_name, parent_phone, category, position, experience, school, notes, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [id, data.user_id || 'guest', data.full_name, data.birth_date, data.gender, data.address,
        data.phone, data.parent_name, data.parent_phone, data.category, data.position,
        data.experience || 'Pemula', data.school || null, data.notes || null]
    );
    return this.findRegistration(id);
  },

  async updateRegistration(id, patch) {
    const fields = [];
    const values = [];
    for (const [key, value] of Object.entries(patch)) {
      if (key === 'status') { fields.push('status = ?'); values.push(value); }
    }
    if (fields.length === 0) return this.findRegistration(id);
    values.push(id);
    await pool.execute(`UPDATE registrations SET ${fields.join(', ')} WHERE id = ?`, values);
    return this.findRegistration(id);
  },

  async deleteRegistration(id) {
    await pool.execute('DELETE FROM registrations WHERE id = ?', [id]);
  },

  async getSchedules() {
    const [rows] = await pool.execute('SELECT * FROM schedules ORDER BY FIELD(day, "Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"), time_start');
    return rows;
  },

  async createSchedule(data) {
    const id = uuidv4();
    await pool.execute(
      'INSERT INTO schedules (id, title, category, day, time_start, time_end, location, coach) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, data.title, data.category, data.day, data.time_start, data.time_end, data.location || 'GOR PWS', data.coach]
    );
    const [rows] = await pool.execute('SELECT * FROM schedules WHERE id = ?', [id]);
    return rows[0];
  },

  async getAnnouncements() {
    const [rows] = await pool.execute('SELECT * FROM announcements ORDER BY created_at DESC');
    return rows;
  },

  async createAnnouncement(data) {
    const id = uuidv4();
    await pool.execute(
      'INSERT INTO announcements (id, title, content, priority) VALUES (?, ?, ?, ?)',
      [id, data.title, data.content, data.priority || 'normal']
    );
    const [rows] = await pool.execute('SELECT * FROM announcements WHERE id = ?', [id]);
    return rows[0];
  },

  async getQna() {
    const [rows] = await pool.execute('SELECT * FROM qna ORDER BY created_at DESC');
    return rows;
  },

  async createQna(data) {
    const id = uuidv4();
    await pool.execute(
      'INSERT INTO qna (id, name, question) VALUES (?, ?, ?)',
      [id, data.name, data.question]
    );
    const [rows] = await pool.execute('SELECT * FROM qna WHERE id = ?', [id]);
    return rows[0];
  },

  async answerQna(id, answer) {
    await pool.execute('UPDATE qna SET answer = ?, answered_at = NOW() WHERE id = ?', [answer, id]);
    const [rows] = await pool.execute('SELECT * FROM qna WHERE id = ?', [id]);
    return rows[0] || null;
  },

  async deleteQna(id) {
    await pool.execute('DELETE FROM qna WHERE id = ?', [id]);
  },

  async getPrograms(category) {
    let sql = 'SELECT * FROM programs WHERE is_active = 1';
    const values = [];
    if (category) { sql += ' AND category = ?'; values.push(category); }
    const [rows] = await pool.execute(sql, values);
    return rows;
  },

  async getProgram(id) {
    const [rows] = await pool.execute('SELECT * FROM programs WHERE id = ?', [id]);
    return rows[0] || null;
  },

  async createProgram(data) {
    const [result] = await pool.execute(
      'INSERT INTO programs (name, category, description, price, duration, schedule, quota, coach) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [data.name, data.category, data.description || null, data.price, data.duration || null, data.schedule || null, data.quota || 20, data.coach || null]
    );
    return this.getProgram(result.insertId);
  },

  async updateProgram(id, data) {
    const fields = [];
    const values = [];
    for (const key of ['name', 'category', 'description', 'price', 'duration', 'schedule', 'quota', 'coach', 'is_active']) {
      if (data[key] !== undefined) { fields.push(`${key} = ?`); values.push(data[key]); }
    }
    if (fields.length === 0) return this.getProgram(id);
    values.push(id);
    await pool.execute(`UPDATE programs SET ${fields.join(', ')} WHERE id = ?`, values);
    return this.getProgram(id);
  },
};

module.exports = db;
