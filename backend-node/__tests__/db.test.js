const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const TEST_DB_DIR = path.join(__dirname, '..', 'data', 'test');
const TEST_DB_FILE = path.join(TEST_DB_DIR, 'db.json');

// Backup original db module
const origDir = path.join(__dirname, '..', 'data');
const testDir = TEST_DB_DIR;

beforeAll(() => {
  if (!fs.existsSync(testDir)) fs.mkdirSync(testDir, { recursive: true });
});

afterAll(() => {
  if (fs.existsSync(testDir)) {
    fs.rmSync(testDir, { recursive: true, force: true });
  }
});

describe('Database Module', () => {
  let db;

  beforeEach(() => {
    jest.resetModules();
    process.env.JWT_SECRET = 'test_secret_key_12345';
    db = require('../db');
  });

  test('should seed initial data on first run', () => {
    const data = db._load();
    expect(data.users).toBeDefined();
    expect(data.schedules).toBeDefined();
    expect(data.announcements).toBeDefined();
    expect(data.users.length).toBeGreaterThanOrEqual(2);
    expect(data.schedules.length).toBeGreaterThanOrEqual(5);
  });

  test('should find user by email', () => {
    const user = db.findUserByEmail('admin@voligemilang.id');
    expect(user).not.toBeNull();
    expect(user.email).toBe('admin@voligemilang.id');
    expect(user.role).toBe('admin');
  });

  test('should find user by id', () => {
    const user = db.findUserByEmail('admin@voligemilang.id');
    const found = db.findUserById(user.id);
    expect(found).not.toBeNull();
    expect(found.id).toBe(user.id);
  });

  test('should create a new user with hashed password', () => {
    const user = db.createUser({
      name: 'Test User',
      email: 'test@example.com',
      password: bcrypt.hashSync('password123', 10),
      role: 'user',
    });
    expect(user).not.toBeNull();
    expect(user.name).toBe('Test User');
    expect(user.email).toBe('test@example.com');
    expect(user.id).toBeDefined();
    expect(user.created_at).toBeDefined();
    const found = db.findUserByEmail('test@example.com');
    expect(found).not.toBeNull();
  });

  test('should update user', () => {
    const user = db.findUserByEmail('admin@voligemilang.id');
    const updated = db.updateUser(user.id, { name: 'Admin Updated' });
    expect(updated.name).toBe('Admin Updated');
  });

  test('should create registration', () => {
    const reg = db.createRegistration({
      user_id: 'test',
      full_name: 'Test Athlete',
      birth_date: '2010-01-01',
      gender: 'Laki-laki',
      address: 'Test Address',
      phone: '08123456789',
      parent_name: 'Parent Test',
      parent_phone: '08123456788',
      category: 'U-12',
      position: 'Setter',
      experience: 'Pemula',
    });
    expect(reg).not.toBeNull();
    expect(reg.status).toBe('pending');
    expect(reg.id).toBeDefined();
  });

  test('should get schedules', () => {
    const schedules = db.getSchedules();
    expect(schedules.length).toBeGreaterThan(0);
  });

  test('should get announcements', () => {
    const announcements = db.getAnnouncements();
    expect(announcements.length).toBeGreaterThan(0);
  });
});
