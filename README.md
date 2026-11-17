# LearnQuest 🎮
**Platform Pembelajaran Interaktif Berbasis Gamifikasi**
SMA Kartika XIX-1 Bandung

---

## 🚀 Setup & Menjalankan

### 1. Install Dependencies
```bash
npm install
```

### 2. Konfigurasi Environment (Opsional — Supabase)
```bash
# Salin file .env.example
copy .env.example .env
```
Edit `.env` dan isi:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```
> **Tanpa Supabase**: Aplikasi tetap berjalan penuh menggunakan local seed data. Semua alur siswa dapat diuji.

### 3. Jalankan Dev Server
```bash
npm run dev
```
Buka: http://localhost:5173

### 4. Build Production
```bash
npm run build
```

---

## 🗄️ Setup Supabase (Opsional)

### Langkah 1 — Buat Project
1. Buka [supabase.com](https://supabase.com) → New Project
2. Catat **Project URL** dan **anon public key** dari Settings → API

### Langkah 2 — Jalankan Migrasi
Di Supabase Dashboard → **SQL Editor** → **New Query**, paste dan jalankan:
1. `supabase/migrations/001_init.sql` — skema tabel + RLS
2. `supabase/migrations/002_seed.sql` — data contoh

### Langkah 3 — Buat Admin User
1. Supabase Dashboard → **Authentication** → **Users** → **Invite User**
2. Masukkan email guru (contoh: `guru@kartika.sch.id`)
3. Setelah user terdaftar, buka **SQL Editor** dan jalankan:

```sql
-- Ganti 'email-guru@example.com' dengan email yang didaftarkan
update auth.users
set raw_user_meta_data = raw_user_meta_data || '{"role": "admin"}'
where email = 'email-guru@example.com';
```

4. Guru login via `/admin` dengan email + password yang telah diatur

> **Demo Mode** (tanpa Supabase): Login dengan `admin@learnquest.id` / `admin123`

---

## 🎮 Alur Siswa

```
Landing (/) → PLAY
  → Pilih Kelas (/grade)
  → Pilih Mata Pelajaran (/subject)
  → Pilih Topik (/topic)
  → Materi Belajar (/learn)
  → Quiz (/quiz)        ← 5 soal: MC, Drag&Drop, Listen&Choose
  → Mini Game (/minigame) ← Word Catch / Memory Match / Trivia Arcade
  → Hasil (/results)
  → Input Nickname (/nickname)
  → Leaderboard (/leaderboard)
```

## 👨‍🏫 Admin Dashboard

```
/admin → Login (email + password)
  → /admin/dashboard    — Statistik & ringkasan
  → /admin/grades       — CRUD kelas
  → /admin/subjects     — CRUD mata pelajaran
  → /admin/topics       — CRUD topik + kesulitan
  → /admin/materials    — CRUD materi (markdown)
  → /admin/questions    — Bank soal
  → /admin/games        — Konten mini games
  → /admin/leaderboard  — Kelola & moderasi skor
```

---

## 🔐 Keamanan

| Fitur | Implementasi |
|-------|-------------|
| Jawaban kuis tersembunyi | `correct_answer` tidak dikirim ke client; validasi di backend |
| Validasi skor | DB constraint: `quiz_score` 0–100, `game_score` 0–100 |
| Admin role | `user_metadata.role = 'admin'` dicek di Supabase JWT + RLS |
| RLS | Semua tabel dilindungi; siswa hanya READ + INSERT leaderboard |
| Input sanitasi | Nickname: 3-20 karakter, hanya alfanumerik + spasi/underscore |

---

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | React 18 + Vite 6 |
| Styling | Tailwind CSS v3 + Custom CSS |
| Animasi | Framer Motion |
| Routing | React Router v6 |
| Icons | Lucide React |
| Backend | Supabase (Auth + PostgreSQL + RLS) |
| Font | Press Start 2P (pixel) + Nunito (body) |

---

## 📁 Struktur Project

```
src/
├── assets/          ← background.jpg + logo.png
├── components/
│   ├── ui/          ← Button, Card, Badge, Modal, ProgressBar
│   ├── game/        ← Timer, StarRating, ScoreDisplay
│   └── layout/      ← GameLayout, Navbar
├── lib/
│   ├── supabase.js  ← Supabase client + auth helpers
│   └── seedData.js  ← Local fallback data (materials, questions, games)
├── pages/
│   ├── Landing.jsx … Leaderboard.jsx  ← 10 halaman siswa
│   └── admin/       ← 9 halaman admin
├── store/
│   └── GameContext.jsx  ← Global game session state
└── App.jsx          ← Router setup
```
