# Catatan Keamanan — Sebelum Deploy / GitLab

## ✅ Sudah Aman
- Password pengguna di-hash dengan bcrypt (tidak tersimpan plain text)
- JWT token untuk autentikasi admin
- File `.env` dan `data/` tidak akan ter-commit ke GitLab

## ⚠️ Yang WAJIB dilakukan sebelum deploy ke server publik

### 1. Ganti JWT_SECRET di .env
```
JWT_SECRET=random_string_panjang_minimal_32_karakter
```
Generate di: https://generate-secret.now.sh/32

### 2. Ganti URL API di frontend
File `.env` di root project:
```
EXPO_PUBLIC_API_URL=https://url-server-kamu.com
```

### 3. Database
Untuk production gunakan PostgreSQL atau MySQL.
Saat ini pakai JSON file — cukup untuk demo/tugas.

## 📁 File yang TIDAK boleh di-commit
- `backend/data/db.json` — berisi data pengguna
- `backend/.env` — berisi JWT secret
- `.env` — berisi API URL

File-file ini sudah ada di `.gitignore`.

## 🔒 Status Keamanan untuk Tugas/Demo
| Fitur | Status |
|-------|--------|
| Password hashing | ✅ bcrypt |
| Autentikasi admin | ✅ JWT |
| Data sensitif di .gitignore | ✅ |
| HTTPS | ⚠️ Perlu server produksi |
| Rate limiting | ⚠️ Belum ada |
| Input sanitization | ⚠️ Basic saja |

Untuk **tugas kuliah / demo dosen**: sudah cukup aman.
Untuk **production nyata**: perlu HTTPS + rate limiting + server database proper.
