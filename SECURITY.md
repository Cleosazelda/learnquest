# Arsitektur Keamanan LearnQuest (SMA Kartika XIX-1)

Dokumen ini menjelaskan implementasi lengkap **4 elemen keamanan** beserta **hardening login web guru** dan seluruh aktor yang terlibat dalam aplikasi LearnQuest.

---

## Aktor yang Terlibat

1. **Siswa (Touchscreen Kiosk / Guest)**
   - Mengakses materi, kuis, dan ice breaking di layar sentuh kelas tanpa login.
   - Hak akses: *Read-only* pada konten terbit, mengirim jawaban kuis, dan menyimpan progres level lokal.
2. **Guru Mapel (`teacher`)**
   - Wajib login melalui halaman `/admin` (Password + 2FA OTP atau OAuth 2.0 PKCE + OIDC SSO).
   - Memiliki atribut ABAC (`assignedSubjects`, `assignedGrades`), misalnya `guru.mtk@learnquest.id` hanya berhak mengelola mata pelajaran `Matematika`.
3. **Admin Kurikulum (`admin`)**
   - Mengelola seluruh kelas, mata pelajaran, level, materi, soal, game, reset progres siswa, serta memantau **Pusat Keamanan & Audit Trail** (`/admin/security`).
4. **Identity Provider / Sistem (`IdP / Supabase Auth`)**
   - Mengeluarkan OIDC ID Token (JWT) dan OAuth 2.0 Access Token dengan PKCE (`S256`), memverifikasi `state` & `nonce`, serta mencatat Audit Trail.

---

## 1. Threat Modeling (STRIDE)

| Kategori STRIDE | Aktor Terkait | Target / Aset | Mitigasi yang Diterapkan |
| :--- | :--- | :--- | :--- |
| **Spoofing** | Penyerang / Pengguna tak sah | Form Login Guru (`/admin`) | Verifikasi password *Salted SHA-256*, **2FA/OTP 6 digit**, dan **OAuth 2.0 PKCE + OIDC ID Token** (validasi `state` & `nonce`). |
| **Tampering** | Siswa / Pihak eksternal | Data Kuis, Sesi, Audit Log | Kunci jawaban disaring sebelum dikirim ke UI kuis; sesi dienkripsi **AES-256-GCM**; Audit Log menggunakan **SHA-256 hash chain**. |
| **Repudiation** | Guru / Admin | Operasi CRUD & Reset Progres | Setiap login, kegagalan login, penolakan akses, tambah/hapus level/soal dicatat di **Audit Trail** beserta `actorId`, `role`, `timestamp`, dan `entryHash`. |
| **Information Disclosure** | Siswa / Eksternal | Token Sesi, Password, Kunci Jawaban | Token sesi terenkripsi **AES-256-GCM** di `sessionStorage`, tidak ada plaintext password, serta **CSP & Security Headers** di `index.html`. |
| **Denial of Service** | Bot / Brute-force | Login Guru (`/admin`) | **Rate limiting** (maks. 5 percobaan gagal), **CAPTCHA progresif** setelah 2 kali gagal, dan **Account Lockout 5 menit**. |
| **Elevation of Privilege** | Siswa / Guru Mapel Lain | Rute `/admin/*` & Mapel lain | Proteksi **RBAC** (`student`, `teacher`, `admin`) dan **ABAC** (`assignedSubjects`, `assignedGrades`, `mfaVerified`) pada `rbacAbac.js`. |

---

## 2. RBAC & ABAC (`src/lib/security/rbacAbac.js`)

- **RBAC (Role-Based Access Control)**:
  - `student`: `content:read`, `quiz:submit`, `progress:update_own`
  - `teacher`: `content:read`, `level:create/update/delete`, `material:crud`, `question:crud`, `game:crud`, `progress:reset`, `security:read`
  - `admin`: `*` (seluruh izin termasuk `audit:read`, `security:manage`, `system:reset`)
- **ABAC (Attribute-Based Access Control)**:
  - Mengevaluasi **Subject Attributes** (`role`, `assignedSubjects`, `assignedGrades`, `mfaVerified`), **Resource Attributes** (`subjectName`, `gradeLevel`), dan **Environment Attributes** (`sessionExpired`).
  - Contoh: `guru.mtk@learnquest.id` (`assignedSubjects: ['Matematika']`) akan **DITOLAK (`ABAC_DENIED`)** saat mencoba menambah/menghapus level pada `Bahasa Indonesia` atau `Bahasa Inggris`.

---

## 3. OAuth 2.0 & OpenID Connect (`src/lib/security/oauthOidc.js`)

- Menggunakan **Authorization Code Flow + PKCE (RFC 7636)** dengan metode `S256` (`code_challenge = BASE64URL(SHA256(code_verifier))`).
- Menghasilkan `state` acak (anti-CSRF) dan `nonce` acak (anti-replay) menggunakan `crypto.getRandomValues`.
- Menerbitkan / memvalidasi **OIDC ID Token (JWT)** berisi klaim `iss`, `aud`, `sub`, `email`, `name`, `role`, `assignedSubjects`, `assignedGrades`, `nonce`, `iat`, `exp`.
- Terhubung dengan `supabase.auth.signInWithOAuth` jika Supabase dikonfigurasi, atau simulasi OIDC SSO Sekolah saat mode lokal/offline.

---

## 4. Encryption & Audit Trail (`src/lib/security/crypto.js` & `auditTrail.js`)

- **Enkripsi Data-at-Rest**: Menggunakan **Web Crypto API (`AES-256-GCM`)** dengan IV acak 96-bit untuk mengenkripsi sesi guru dan token OIDC di `sessionStorage`.
- **Hashing**: Menggunakan **SHA-256** untuk verifikasi kredensial bergaram (*salted hash*) dan rantai integritas audit.
- **Tamper-Evident Audit Trail**: Setiap entri log menyertakan `prevHash` dan `entryHash = SHA256(prevHash|timestamp|actorId|role|action|resource|status|details)`. Integritas seluruh log dapat diverifikasi lewat tombol **Verifikasi Ulang** di `/admin/security`.

---

## 5. Keamanan Login Web Guru (`src/lib/security/authSecurity.js` & `AdminLogin.jsx`)

1. **Salted SHA-256 Password Verification** (tidak membandingkan password plaintext).
2. **Brute-Force Rate Limiting & Account Lockout** (terkunci 5 menit setelah 5 kali gagal).
3. **Progressive Math CAPTCHA** (muncul otomatis setelah 2 kali percobaan gagal).
4. **CSRF Token Validation** (`lq_sec_csrf_token` per sesi form login).
5. **2-Factor Authentication (2FA / 6-Digit OTP)** sebelum sesi aktif dibuat.
6. **OAuth 2.0 PKCE + OIDC SSO Login** untuk Admin & Guru.
7. **Encrypted Session + Idle Timeout (30 menit) & Absolute Timeout (4 jam)**.
8. **XSS Input Sanitization & Security Headers** (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`).
