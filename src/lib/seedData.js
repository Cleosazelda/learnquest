// Local seed data - full content for all 3 grades
// Used as fallback when Supabase is not configured

export const grades = [
  { id: 1, name: 'Grade X', level: 10, description: 'Kelas 10 - Tahun Pertama SMA', emoji: '🌱', color: '#4CAF50' },
  { id: 2, name: 'Grade XI', level: 11, description: 'Kelas 11 - Tahun Kedua SMA', emoji: '🌿', color: '#6C3FE0' },
  { id: 3, name: 'Grade XII', level: 12, description: 'Kelas 12 - Tahun Ketiga SMA', emoji: '🌟', color: '#FFD700' },
]

export const subjects = [
  // Grade 10
  { id: 1, grade_id: 1, name: 'Matematika', icon: '➕', color: '#FF6B35', description: 'Aljabar, Persamaan Kuadrat, dan Geometri', topic_count: 2 },
  { id: 2, grade_id: 1, name: 'Bahasa Indonesia', icon: '📚', color: '#4CAF50', description: 'Teks, Sastra, dan Kebahasaan', topic_count: 1 },
  { id: 4, grade_id: 1, name: 'Bahasa Inggris', icon: '🇬🇧', color: '#9B72FF', description: 'Grammar, Reading, dan Vocabulary', topic_count: 0 },
  // Grade 11
  { id: 9, grade_id: 2, name: 'Matematika', icon: '➕', color: '#6C3FE0', description: 'Fungsi, Trigonometri, dan Statistika', topic_count: 0 },
  { id: 16, grade_id: 2, name: 'Bahasa Indonesia', icon: '📚', color: '#4CAF50', description: 'Teks Eksplanasi, Ceramah, dan Karya Ilmiah', topic_count: 0 },
  { id: 10, grade_id: 2, name: 'Bahasa Inggris', icon: '🇬🇧', color: '#00E5FF', description: 'Report Text, Explanation, dan Speaking', topic_count: 0 },
  // Grade 12
  { id: 11, grade_id: 3, name: 'Matematika', icon: '➕', color: '#FFD700', description: 'Integral, Limit, dan Statistika Lanjut', topic_count: 1 },
  { id: 17, grade_id: 3, name: 'Bahasa Indonesia', icon: '📚', color: '#4CAF50', description: 'Surat Lamaran, Teks Editorial, dan Novel', topic_count: 0 },
  { id: 13, grade_id: 3, name: 'Bahasa Inggris', icon: '🇬🇧', color: '#9B72FF', description: 'Reading Comprehension, Essay, dan TOEFL', topic_count: 1 },
]

export const topics = [
  // Grade 10 - Mathematics
  {
    id: 1, subject_id: 1, title: 'Aljabar Dasar',
    description: 'Memahami operasi aljabar, persamaan linear, dan fungsi dasar',
    difficulty: 'Easy', duration_minutes: 20, order: 1, stars: 3,
    min_score: 60, published: true,
  },
  {
    id: 2, subject_id: 1, title: 'Persamaan Kuadrat',
    description: 'Menyelesaikan persamaan kuadrat dengan berbagai metode',
    difficulty: 'Medium', duration_minutes: 25, order: 2, stars: 2,
    min_score: 60, published: true,
  },
  {
    id: 11, subject_id: 1, title: 'Sistem Persamaan Linear (SPLDV)',
    description: 'Menyelesaikan SPLDV dengan metode substitusi, eliminasi, dan grafik',
    difficulty: 'Medium', duration_minutes: 25, order: 3, stars: 0,
    min_score: 60, published: true,
  },
  {
    id: 12, subject_id: 1, title: 'Fungsi & Relasi',
    description: 'Memahami domain, kodomain, range, dan notasi fungsi',
    difficulty: 'Medium', duration_minutes: 25, order: 4, stars: 0,
    min_score: 60, published: true,
  },
  {
    id: 13, subject_id: 1, title: 'Trigonometri Dasar',
    description: 'Perbandingan sinus, cosinus, dan tangen pada segitiga siku-siku',
    difficulty: 'Hard', duration_minutes: 30, order: 5, stars: 0,
    min_score: 60, published: true,
  },
  // Grade 10 - Bahasa Indonesia
  {
    id: 3, subject_id: 2, title: 'Teks Deskripsi',
    description: 'Memahami struktur dan kaidah teks deskripsi',
    difficulty: 'Easy', duration_minutes: 15, order: 1, stars: 3,
    min_score: 60, published: true,
  },
  // Grade 10 - Informatics
  {
    id: 4, subject_id: 3, title: 'Algoritma & Flowchart',
    description: 'Memahami konsep algoritma dan representasi flowchart',
    difficulty: 'Easy', duration_minutes: 20, order: 1, stars: 2,
    min_score: 60, published: true,
  },
  // Grade 11 - Biology
  {
    id: 5, subject_id: 6, title: 'Sel & Jaringan',
    description: 'Struktur sel prokariotik dan eukariotik, jaringan tumbuhan dan hewan',
    difficulty: 'Medium', duration_minutes: 25, order: 1, stars: 3,
    min_score: 60, published: true,
  },
  // Grade 11 - Physics
  {
    id: 6, subject_id: 7, title: 'Kinematika',
    description: 'Gerak lurus beraturan, berubah beraturan, dan gerak parabola',
    difficulty: 'Medium', duration_minutes: 30, order: 1, stars: 2,
    min_score: 60, published: true,
  },
  // Grade 11 - Chemistry
  {
    id: 7, subject_id: 8, title: 'Ikatan Kimia',
    description: 'Ikatan ionik, kovalen, kovalen polar, dan logam',
    difficulty: 'Medium', duration_minutes: 25, order: 1, stars: 2,
    min_score: 60, published: true,
  },
  // Grade 12 - Mathematics
  {
    id: 8, subject_id: 11, title: 'Integral Dasar',
    description: 'Konsep integral tak tentu, integral tentu, dan aplikasinya',
    difficulty: 'Hard', duration_minutes: 35, order: 1, stars: 1,
    min_score: 60, published: true,
  },
  // Grade 12 - History
  {
    id: 9, subject_id: 12, title: 'Proklamasi Kemerdekaan',
    description: 'Peristiwa menjelang dan sesudah proklamasi 17 Agustus 1945',
    difficulty: 'Easy', duration_minutes: 20, order: 1, stars: 3,
    min_score: 60, published: true,
  },
  // Grade 12 - English
  {
    id: 10, subject_id: 13, title: 'Reading Comprehension',
    description: 'Strategies for understanding and analyzing English texts',
    difficulty: 'Medium', duration_minutes: 25, order: 1, stars: 2,
    min_score: 60, published: true,
  },
]

export const materials = {
  1: [ // Aljabar Dasar
    {
      id: 1, type: 'intro', title: 'Pengenalan Aljabar',
      content: `Aljabar adalah cabang matematika yang menggunakan simbol (variabel) untuk mewakili angka yang tidak diketahui.

**Konsep Dasar:**
- **Variabel**: Simbol seperti x, y, z yang mewakili nilai yang tidak diketahui
- **Konstanta**: Nilai tetap seperti 2, 5, -3
- **Koefisien**: Angka yang mengalikan variabel (3 dalam 3x)
- **Ekspresi**: Kombinasi variabel dan konstanta (2x + 5)
- **Persamaan**: Dua ekspresi yang dihubungkan tanda sama dengan (2x + 5 = 11)`,
    },
    {
      id: 2, type: 'concepts', title: 'Operasi Aljabar',
      content: `**1. Penjumlahan & Pengurangan**
Hanya suku sejenis yang bisa dijumlah/dikurang:
- 3x + 2x = 5x ✓
- 3x + 2y ≠ 5xy ✗

**2. Perkalian**
- Perkalian konstanta: 3 × (2x) = 6x
- Perkalian variabel: x × x = x²
- Distributif: 2(x + 3) = 2x + 6

**3. Pembagian**
- 6x ÷ 2 = 3x
- x² ÷ x = x

**4. Pemangkatan**
- x² berarti x × x
- (2x)³ = 8x³`,
    },
    {
      id: 3, type: 'examples', title: 'Contoh Soal',
      content: `**Contoh 1: Sederhanakan ekspresi**
5x + 3y - 2x + y

**Penyelesaian:**
= (5x - 2x) + (3y + y)
= 3x + 4y ✓

---

**Contoh 2: Selesaikan persamaan**
2x + 7 = 15

**Penyelesaian:**
2x = 15 - 7
2x = 8
x = 4 ✓

**Verifikasi:** 2(4) + 7 = 8 + 7 = 15 ✓

---

**Contoh 3: Persamaan linear dua variabel**
x + y = 10 dan x - y = 4

**Penyelesaian (eliminasi):**
(x + y) + (x - y) = 10 + 4
2x = 14 → x = 7
y = 10 - 7 = 3 ✓`,
    },
    {
      id: 4, type: 'summary', title: 'Ringkasan',
      content: `✅ **Yang sudah dipelajari:**

1. **Variabel & Konstanta** — simbol dan nilai tetap dalam aljabar
2. **Operasi Dasar** — penjumlahan, pengurangan, perkalian, pembagian suku aljabar
3. **Persamaan Linear** — cara menyelesaikan dengan eliminasi dan substitusi
4. **Penyederhanaan** — mengelompokkan suku sejenis

🎯 **Tips:**
- Selalu kelompokkan suku sejenis sebelum menghitung
- Verifikasi jawaban dengan substitusi ke persamaan asal
- Perhatikan tanda (+/-) saat memindah suku antar ruas`,
    },
  ],
  5: [ // Sel & Jaringan
    {
      id: 1, type: 'intro', title: 'Pengenalan Sel',
      content: `Sel adalah unit terkecil kehidupan. Semua makhluk hidup tersusun atas sel.

**Dua Tipe Utama Sel:**
- **Sel Prokariotik**: Tidak memiliki membran inti (bakteri, archaea)
- **Sel Eukariotik**: Memiliki membran inti (tumbuhan, hewan, jamur, protista)

**Teori Sel:**
1. Semua makhluk hidup tersusun dari sel
2. Sel adalah unit dasar struktural dan fungsional kehidupan
3. Sel berasal dari sel yang sudah ada sebelumnya`,
    },
    {
      id: 2, type: 'concepts', title: 'Organel Sel',
      content: `**Organel Utama Sel Eukariotik:**

| Organel | Fungsi |
|---------|--------|
| Nukleus | Mengatur seluruh aktivitas sel, menyimpan DNA |
| Mitokondria | Respirasi seluler, produksi energi (ATP) |
| Ribosom | Sintesis protein |
| RE Kasar | Sintesis protein membran |
| RE Halus | Sintesis lipid, detoksifikasi |
| Aparatus Golgi | Modifikasi dan pengiriman protein |
| Lisosom | Pencernaan intraseluler |
| Kloroplas | Fotosintesis (hanya sel tumbuhan) |
| Vakuola | Menyimpan air dan zat sisa |`,
    },
    {
      id: 3, type: 'examples', title: 'Perbedaan Sel Tumbuhan & Hewan',
      content: `**Sel Tumbuhan memiliki:**
- Dinding sel (selulosa) ✓
- Kloroplas ✓
- Vakuola besar ✓
- Plasmodesmata ✓

**Sel Hewan memiliki:**
- Sentriol ✓
- Lisosom besar ✓
- Vakuola kecil/tidak ada ✓

**Keduanya memiliki:**
- Membran plasma ✓
- Nukleus ✓
- Mitokondria ✓
- Ribosom ✓
- RE ✓
- Aparatus Golgi ✓`,
    },
    {
      id: 4, type: 'summary', title: 'Ringkasan',
      content: `✅ **Poin Kunci:**

1. **Sel** = unit terkecil kehidupan
2. **Prokariotik** vs **Eukariotik** — perbedaan ada tidaknya membran inti
3. **Organel** = bagian sel dengan fungsi spesifik
4. **Sel tumbuhan** punya dinding sel & kloroplas
5. **Sel hewan** punya sentriol & lisosom besar

🎯 **Hafalan Penting:**
- Mitokondria = "pembangkit listrik" sel
- Ribosom = pabrik protein
- Nukleus = "otak" sel`,
    },
  ],
  8: [ // Integral Dasar
    {
      id: 1, type: 'intro', title: 'Konsep Integral',
      content: `Integral adalah operasi kebalikan dari turunan (diferensial). Jika f'(x) = g(x), maka ∫g(x)dx = f(x) + C.

**Jenis Integral:**
- **Integral Tak Tentu**: ∫f(x)dx = F(x) + C (ada konstanta C)
- **Integral Tentu**: ∫[a,b] f(x)dx = F(b) - F(a) (ada batas)

**Makna Geometris:**
Integral tentu mewakili luas daerah di bawah kurva y = f(x) dari x = a hingga x = b.`,
    },
    {
      id: 2, type: 'concepts', title: 'Rumus Integral Dasar',
      content: `**Rumus-rumus penting:**

| Fungsi | Integral |
|--------|---------|
| ∫k dx | kx + C |
| ∫xⁿ dx | xⁿ⁺¹/(n+1) + C (n ≠ -1) |
| ∫eˣ dx | eˣ + C |
| ∫sin x dx | -cos x + C |
| ∫cos x dx | sin x + C |
| ∫1/x dx | ln|x| + C |

**Sifat Integral:**
- ∫[f(x) + g(x)]dx = ∫f(x)dx + ∫g(x)dx
- ∫k·f(x)dx = k·∫f(x)dx`,
    },
    {
      id: 3, type: 'examples', title: 'Contoh Soal',
      content: `**Contoh 1: Integral Tak Tentu**
∫(3x² + 2x - 5)dx

**Penyelesaian:**
= 3·x³/3 + 2·x²/2 - 5x + C
= x³ + x² - 5x + C ✓

---

**Contoh 2: Integral Tentu**
∫[1,3] (2x + 1)dx

**Penyelesaian:**
F(x) = x² + x
= F(3) - F(1)
= (9 + 3) - (1 + 1)
= 12 - 2 = **10** ✓

---

**Contoh 3: Luas Daerah**
Hitung luas daerah y = x² dari x=0 ke x=3

= ∫[0,3] x² dx = [x³/3]₀³ = 27/3 - 0 = **9** satuan luas ✓`,
    },
    {
      id: 4, type: 'summary', title: 'Ringkasan',
      content: `✅ **Yang sudah dipelajari:**

1. **Integral tak tentu** — kebalikan dari turunan, hasilnya + C
2. **Integral tentu** — ada batas atas dan bawah, hasilnya bilangan
3. **Teorema Dasar Kalkulus** — ∫[a,b]f(x)dx = F(b) - F(a)
4. **Aplikasi** — menghitung luas daerah di bawah kurva

🎯 **Tips Mengerjakan:**
- Gunakan rumus xⁿ → xⁿ⁺¹/(n+1) untuk polinomial
- Selalu cek dengan diferensiasi hasilnya
- Jangan lupa + C untuk integral tak tentu`,
    },
  ],
  9: [ // Proklamasi Kemerdekaan
    {
      id: 1, type: 'intro', title: 'Latar Belakang Proklamasi',
      content: `Proklamasi Kemerdekaan Indonesia dibacakan pada **17 Agustus 1945** oleh Soekarno-Hatta atas nama bangsa Indonesia.

**Kondisi Dunia 1945:**
- Perang Dunia II hampir berakhir
- Jepang menyerah kepada Sekutu setelah bom atom di Hiroshima (6 Agustus) dan Nagasaki (9 Agustus)
- Kekosongan kekuasaan (vacuum of power) di Indonesia
- Para pemuda mendesak proklamasi segera dilaksanakan`,
    },
    {
      id: 2, type: 'concepts', title: 'Peristiwa Rengasdengklok',
      content: `**16 Agustus 1945 — Peristiwa Rengasdengklok:**

Para pemuda (Chaerul Saleh, Wikana, Sukarni) menculik Soekarno-Hatta ke Rengasdengklok, Karawang.

**Tujuan:**
- Menjauhkan dari pengaruh Jepang
- Memaksa agar proklamasi segera dibacakan

**Perundingan:**
Ahmad Subardjo menjamin proklamasi akan dilakukan keesokan harinya (17 Agustus 1945).

**Penyusunan Teks Proklamasi:**
- Di rumah Laksamana Maeda, Jl. Imam Bonjol No. 1, Jakarta
- Disusun oleh Soekarno, Hatta, dan Ahmad Subardjo
- Diketik oleh Sayuti Melik`,
    },
    {
      id: 3, type: 'examples', title: 'Teks Proklamasi',
      content: `**PROKLAMASI**

Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia. Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan dengan tjara saksama dan dalam tempo jang sesingkat-singkatnja.

*Djakarta, hari 17 boelan 8 tahoen 05*
*Atas nama bangsa Indonesia:*
*Soekarno/Hatta*

---

**Makna Proklamasi:**
1. Puncak perjuangan bangsa Indonesia
2. Lahirnya negara Indonesia yang merdeka dan berdaulat
3. Dasar hukum pembentukan negara Indonesia
4. Momentum kebangkitan nasional`,
    },
    {
      id: 4, type: 'summary', title: 'Ringkasan',
      content: `✅ **Poin Kunci Proklamasi:**

| Aspek | Detail |
|-------|--------|
| Tanggal | 17 Agustus 1945 |
| Waktu | 10.00 WIB |
| Tempat | Jl. Pegangsaan Timur No. 56, Jakarta |
| Pembaca | Ir. Soekarno |
| Saksi | Mohammad Hatta |
| Penulis Teks | Soekarno, Hatta, Ahmad Subardjo |
| Pengetik | Sayuti Melik |

🎯 **Tokoh Penting:**
- Soekarno & Hatta — Proklamator
- Ahmad Subardjo — Jaminan proklamasi
- Fatmawati — Penjahit bendera Merah Putih`,
    },
  ],
  10: [ // Reading Comprehension
    {
      id: 1, type: 'intro', title: 'What is Reading Comprehension?',
      content: `Reading comprehension is the ability to read a text, process it, and understand its meaning.

**Key Reading Strategies:**
- **Skimming**: Reading quickly to get the main idea
- **Scanning**: Looking for specific information
- **Detailed reading**: Reading carefully for full understanding

**Types of Questions:**
- Literal: Information directly stated in the text
- Inferential: Drawing conclusions from hints in the text
- Vocabulary: Understanding words in context
- Main idea: Identifying the central theme`,
    },
    {
      id: 2, type: 'concepts', title: 'Text Structure',
      content: `**Common Text Types:**

**1. Narrative Text**
- Purpose: To entertain / tell a story
- Structure: Orientation → Complication → Resolution

**2. Descriptive Text**
- Purpose: To describe a person, place, or thing
- Structure: Identification → Description

**3. Expository Text**
- Purpose: To inform or explain
- Structure: Thesis → Arguments → Conclusion

**4. Argumentative Text**
- Purpose: To persuade readers
- Key features: Claims, evidence, counterarguments`,
    },
    {
      id: 3, type: 'examples', title: 'Sample Text & Analysis',
      content: `**Read the following text:**

*"Komodo dragons are the world's largest living lizards. Found mainly on the Indonesian islands of Komodo, Rinca, and Flores, they can grow up to 3 meters long and weigh up to 70 kilograms. These reptiles are carnivores and have a powerful bite with venom glands. Despite their slow appearance, Komodo dragons can run at speeds of up to 20 km/h."*

**Question 1:** What is the main topic?
✅ Komodo dragons and their characteristics

**Question 2:** Where are Komodo dragons found?
✅ Indonesian islands: Komodo, Rinca, and Flores

**Question 3:** What does "carnivore" mean (from context)?
✅ An animal that eats meat (they have a powerful bite)`,
    },
    {
      id: 4, type: 'summary', title: 'Summary',
      content: `✅ **Key Takeaways:**

1. **Skimming & Scanning** — essential first reading strategies
2. **Text types** — narrative, descriptive, expository, argumentative
3. **Question types** — literal, inferential, vocabulary, main idea
4. **Context clues** — use surrounding words to guess vocabulary

🎯 **Tips for Exam:**
- Always read the questions BEFORE reading the text
- Underline key information as you read
- Eliminate obviously wrong answers first
- Don't spend too long on one question`,
    },
  ],
  2: [ // Persamaan Kuadrat
    {
      id: 1, type: 'intro', title: 'Apa itu Persamaan Kuadrat?',
      content: `Persamaan kuadrat adalah persamaan polinomial berderajat dua dengan bentuk umum:

**ax² + bx + c = 0**, di mana a ≠ 0

**Komponen:**
- **a** = koefisien x² (tidak boleh nol)
- **b** = koefisien x
- **c** = konstanta
- **x** = variabel yang dicari

**Contoh:** 2x² - 5x + 3 = 0 (a=2, b=-5, c=3)`,
    },
    {
      id: 2, type: 'concepts', title: 'Metode Penyelesaian',
      content: `**1. Pemfaktoran**
Ubah ax² + bx + c menjadi (px + q)(rx + s) = 0
Contoh: x² - 5x + 6 = (x-2)(x-3) = 0 → x = 2 atau x = 3

**2. Rumus Kuadratik (Rumus ABC)**
x = (-b ± √(b²-4ac)) / 2a

**3. Melengkapi Kuadrat Sempurna**
x² + bx + c = 0
x² + bx = -c
(x + b/2)² = (b/2)² - c

**Diskriminan D = b² - 4ac:**
- D > 0 → Dua akar real berbeda
- D = 0 → Dua akar real sama
- D < 0 → Tidak ada akar real`,
    },
    {
      id: 3, type: 'examples', title: 'Contoh Soal',
      content: `**Contoh 1: Pemfaktoran**
Selesaikan x² - 7x + 12 = 0

**Penyelesaian:**
Cari dua bilangan yang perkaliannya 12 dan jumlahnya -7: (-3) dan (-4)
x² - 7x + 12 = (x - 3)(x - 4) = 0
x = 3 atau x = 4 ✓

---

**Contoh 2: Rumus ABC**
Selesaikan 2x² + 3x - 2 = 0

**Penyelesaian:**
a=2, b=3, c=-2
D = 9 - 4(2)(-2) = 9 + 16 = 25
x = (-3 ± √25) / 4 = (-3 ± 5) / 4
x₁ = 2/4 = 1/2 atau x₂ = -8/4 = -2 ✓

---

**Contoh 3: Diskriminan**
Tentukan jenis akar dari x² + 4x + 5 = 0
D = 16 - 4(1)(5) = 16 - 20 = -4 < 0
→ Tidak ada akar real`,
    },
    {
      id: 4, type: 'summary', title: 'Ringkasan',
      content: `✅ **Yang sudah dipelajari:**

1. **Bentuk umum** ax² + bx + c = 0, dengan a ≠ 0
2. **Pemfaktoran** — cepat jika akar merupakan bilangan bulat
3. **Rumus ABC** — universal untuk semua persamaan kuadrat
4. **Diskriminan D = b² - 4ac** — menentukan jenis akar

🎯 **Tips:**
- Selalu periksa apakah bisa difaktorkan dulu (lebih cepat)
- Gunakan rumus ABC jika pemfaktoran sulit
- Verifikasi hasil dengan substitusi ke persamaan asal`,
    },
  ],
  3: [ // Teks Deskripsi
    {
      id: 1, type: 'intro', title: 'Pengertian Teks Deskripsi',
      content: `Teks deskripsi adalah teks yang menggambarkan suatu objek secara detail sehingga pembaca seolah-olah bisa melihat, merasakan, atau mengalami langsung objek yang digambarkan.

**Tujuan Teks Deskripsi:**
- Memberikan gambaran yang jelas tentang suatu objek
- Membantu pembaca membayangkan objek yang dijelaskan
- Menyampaikan kesan atau perasaan penulis tentang objek

**Objek yang Dapat Dideskripsikan:**
- Orang/tokoh
- Tempat/lokasi
- Benda
- Peristiwa/kejadian
- Hewan`,
    },
    {
      id: 2, type: 'concepts', title: 'Struktur Teks Deskripsi',
      content: `**Struktur Teks Deskripsi:**

**1. Identifikasi/Pernyataan Umum**
Bagian yang menyebutkan nama dan gambaran umum objek yang akan dideskripsikan.

**2. Deskripsi Bagian**
Penjelasan rinci tentang bagian-bagian objek, karakteristik, ciri-ciri, sifat, dll.

**Ciri Kebahasaan:**
- Menggunakan kata sifat (adjektif) → indah, luas, tinggi
- Menggunakan kata kerja aktif → berdiri, terletak, mengalir
- Menggunakan perincian yang spesifik → "setinggi 10 meter"
- Menggunakan majas (perumpamaan, personifikasi)
- Kalimat deskriptif yang detail`,
    },
    {
      id: 3, type: 'examples', title: 'Contoh Teks Deskripsi',
      content: `**Contoh Teks Deskripsi: Pantai Parangtritis**

*Pantai Parangtritis adalah salah satu pantai terindah di Yogyakarta. Pantai ini terletak sekitar 27 km di selatan kota Yogyakarta.*

*Hamparan pasir hitam yang luas membentang sepanjang pantai. Ombak besar berwarna keabu-abuan memecah di tepi pantai dengan suara gemuruh yang kuat. Di kejauhan, bukit-bukit kapur berdiri kokoh seperti penjaga setia pantai.*

**Analisis:**
- Identifikasi: "Pantai Parangtritis adalah salah satu pantai terindah..."
- Deskripsi: warna pasir, ombak, bukit kapur
- Kata sifat: indah, besar, keabu-abuan, kokoh
- Majas: "seperti penjaga setia" (simile)`,
    },
    {
      id: 4, type: 'summary', title: 'Ringkasan',
      content: `✅ **Poin Kunci Teks Deskripsi:**

1. **Tujuan** — menggambarkan objek secara detail agar pembaca seolah mengalami langsung
2. **Struktur** — Identifikasi → Deskripsi Bagian
3. **Ciri Bahasa** — kata sifat, perincian spesifik, majas
4. **Objek** — orang, tempat, benda, hewan, peristiwa

🎯 **Tips Menulis Teks Deskripsi:**
- Gunakan indra (penglihatan, pendengaran, penciuman) untuk mendeskripsikan
- Berikan detail yang spesifik dan konkret
- Susun deskripsi dari umum ke khusus`,
    },
  ],
  4: [ // Algoritma & Flowchart
    {
      id: 1, type: 'intro', title: 'Pengertian Algoritma',
      content: `**Algoritma** adalah urutan langkah-langkah yang terstruktur dan logis untuk menyelesaikan suatu masalah.

**Ciri-ciri Algoritma yang Baik:**
- **Finiteness** — memiliki titik akhir yang jelas
- **Definiteness** — setiap instruksi jelas dan tidak ambigu
- **Input** — memiliki nol atau lebih masukan
- **Output** — menghasilkan satu atau lebih keluaran
- **Effectiveness** — setiap instruksi dapat dilaksanakan

**Contoh Algoritma Sehari-hari:**
Memasak mie instan → rebus air → masukkan mie → tunggu 3 menit → tiriskan → tambahkan bumbu → sajikan`,
    },
    {
      id: 2, type: 'concepts', title: 'Flowchart (Diagram Alir)',
      content: `**Flowchart** adalah representasi visual dari algoritma menggunakan simbol-simbol standar.

**Simbol-simbol Utama Flowchart:**

| Simbol | Bentuk | Fungsi |
|--------|--------|--------|
| Terminal | Oval | Mulai/Selesai |
| Proses | Persegi Panjang | Operasi/Perhitungan |
| Keputusan | Belah Ketupat | Percabangan (Ya/Tidak) |
| Input/Output | Jajargenjang | Baca/Tulis data |
| Panah | Garis panah | Alur eksekusi |

**Jenis Struktur:**
- **Sequence** — berurutan dari atas ke bawah
- **Selection** — percabangan (IF-THEN-ELSE)
- **Iteration** — perulangan (LOOP)`,
    },
    {
      id: 3, type: 'examples', title: 'Contoh Algoritma & Flowchart',
      content: `**Algoritma: Menentukan Bilangan Genap atau Ganjil**

1. Mulai
2. Masukkan bilangan N
3. Hitung sisa pembagian: sisa = N MOD 2
4. Jika sisa = 0, maka tampilkan "Genap"
5. Jika tidak, tampilkan "Ganjil"
6. Selesai

**Pseudocode:**
\`\`\`
BEGIN
  READ N
  IF N MOD 2 = 0 THEN
    PRINT "Genap"
  ELSE
    PRINT "Ganjil"
  END IF
END
\`\`\`

**Kompleksitas:**
- Algoritma sederhana: O(1) — waktu konstan
- Algoritma linear: O(n) — waktu bertambah linear`,
    },
    {
      id: 4, type: 'summary', title: 'Ringkasan',
      content: `✅ **Yang sudah dipelajari:**

1. **Algoritma** — langkah logis untuk menyelesaikan masalah (Finite, Definite, Input, Output, Effective)
2. **Flowchart** — representasi visual algoritma dengan simbol standar
3. **Simbol Utama** — Oval (Terminal), Persegi (Proses), Belah Ketupat (Keputusan)
4. **Struktur** — Sequence, Selection, Iteration

🎯 **Penting diingat:**
- Algoritma harus memiliki awal dan akhir yang jelas
- Setiap langkah harus dapat dilaksanakan
- Flowchart harus mengikuti simbol standar ISO`,
    },
  ],
  6: [ // Kinematika
    {
      id: 1, type: 'intro', title: 'Pengertian Kinematika',
      content: `**Kinematika** adalah cabang fisika yang mempelajari gerak benda tanpa memperhatikan penyebab gerak tersebut (gaya).

**Besaran-besaran dalam Kinematika:**
- **Posisi (x)** — letak benda dalam koordinat (meter)
- **Perpindahan (Δx)** — perubahan posisi dari awal ke akhir (m)
- **Jarak (d)** — panjang lintasan yang ditempuh (m)
- **Kecepatan (v)** — laju perpindahan (m/s)
- **Percepatan (a)** — perubahan kecepatan per satuan waktu (m/s²)

**Perbedaan Jarak dan Perpindahan:**
- Jarak = skalar (hanya besar)
- Perpindahan = vektor (besar dan arah)`,
    },
    {
      id: 2, type: 'concepts', title: 'Jenis-jenis Gerak',
      content: `**1. Gerak Lurus Beraturan (GLB)**
- Kecepatan konstan, percepatan = 0
- v = s/t
- Contoh: mobil di jalan tol dengan kecepatan tetap

**2. Gerak Lurus Berubah Beraturan (GLBB)**
- Percepatan konstan (a = konstan)
- Rumus:
  - vₜ = v₀ + at
  - s = v₀t + ½at²
  - vₜ² = v₀² + 2as

**3. Gerak Parabola**
- Kombinasi GLB (horizontal) dan GLBB (vertikal)
- Contoh: bola yang dilempar miring
- vₓ = v₀ cos θ (komponen horizontal, konstan)
- vᵧ = v₀ sin θ - gt (komponen vertikal)`,
    },
    {
      id: 3, type: 'examples', title: 'Contoh Soal',
      content: `**Contoh 1: GLB**
Mobil bergerak dengan kecepatan 72 km/jam. Berapa jarak yang ditempuh dalam 2 menit?

**Penyelesaian:**
v = 72 km/jam = 20 m/s, t = 2 menit = 120 s
s = v × t = 20 × 120 = **2400 m** ✓

---

**Contoh 2: GLBB**
Sepeda motor bergerak dengan v₀ = 10 m/s, percepatan a = 2 m/s². Kecepatan setelah 5 detik?

**Penyelesaian:**
vₜ = v₀ + at = 10 + 2(5) = **20 m/s** ✓

Jarak: s = v₀t + ½at² = 10(5) + ½(2)(25) = 50 + 25 = **75 m** ✓

---

**Contoh 3: Jatuh Bebas**
Benda jatuh dari ketinggian 80 m. Waktu yang diperlukan (g = 10 m/s²)?

h = ½gt² → 80 = ½(10)t² → t² = 16 → **t = 4 s** ✓`,
    },
    {
      id: 4, type: 'summary', title: 'Ringkasan',
      content: `✅ **Yang sudah dipelajari:**

| Jenis Gerak | Percepatan | Rumus Utama |
|-------------|-----------|-------------|
| GLB | a = 0 | s = v.t |
| GLBB | a = konstan | vₜ = v₀ + at |
| Jatuh bebas | a = g | h = ½gt² |

🎯 **Tips Mengerjakan:**
- Identifikasi jenis gerak terlebih dahulu
- Tuliskan besaran yang diketahui dan ditanya
- Pilih rumus yang tepat
- Perhatikan satuan (konversi km/jam → m/s: bagi 3,6)`,
    },
  ],
  7: [ // Ikatan Kimia
    {
      id: 1, type: 'intro', title: 'Pengertian Ikatan Kimia',
      content: `**Ikatan kimia** adalah gaya tarik-menarik yang menghubungkan atom-atom dalam suatu molekul atau senyawa.

**Mengapa Atom Berikatan?**
Atom berikatan untuk mencapai konfigurasi elektron yang stabil (seperti gas mulia / oktet penuh).

**Aturan Oktet:**
Atom-atom cenderung membentuk ikatan hingga memiliki 8 elektron di kulit terluar.

**Jenis-jenis Ikatan:**
1. Ikatan Ion
2. Ikatan Kovalen
3. Ikatan Kovalen Polar
4. Ikatan Logam`,
    },
    {
      id: 2, type: 'concepts', title: 'Jenis Ikatan Kimia',
      content: `**1. Ikatan Ion**
- Terjadi antara logam dan non-logam
- Transfer elektron dari logam ke non-logam
- Contoh: NaCl (Na⁺ + Cl⁻)
- Sifat: titik didih tinggi, larut dalam air, dapat menghantarkan listrik (larutan)

**2. Ikatan Kovalen**
- Terjadi antara dua non-logam
- Pemakaian elektron bersama
- Kovalen tunggal: H₂, Cl₂
- Kovalen rangkap dua: O₂ (O=O)
- Kovalen rangkap tiga: N₂ (N≡N)

**3. Ikatan Kovalen Polar**
- Pemakaian elektron tidak merata
- Contoh: HCl, H₂O
- Memiliki dipol (δ+ dan δ-)

**4. Ikatan Logam**
- Antar atom logam
- Elektron bergerak bebas ("lautan elektron")
- Sifat: konduktor listrik, mengkilap, dapat ditempa`,
    },
    {
      id: 3, type: 'examples', title: 'Contoh Ikatan',
      content: `**Contoh: Ikatan Ion — NaCl (Garam Dapur)**

Na: 2, 8, 1 → melepas 1 elektron → Na⁺
Cl: 2, 8, 7 → menerima 1 elektron → Cl⁻
Na⁺ + Cl⁻ → NaCl (ikatan ionik) ✓

---

**Contoh: Ikatan Kovalen — H₂O (Air)**

O memiliki 6 elektron valensi, butuh 2 lagi
H memiliki 1 elektron valensi, butuh 1 lagi
O berbagi 2 elektron dengan 2 atom H
Sudut ikatan H-O-H ≈ 104,5°

---

**Perbedaan Utama:**

| Sifat | Ion | Kovalen |
|-------|-----|---------|
| Jenis atom | Logam + Non-logam | Non-logam + Non-logam |
| Proses | Transfer e⁻ | Berbagi e⁻ |
| Larutan | Konduktor | Non-konduktor |
| Contoh | NaCl, MgO | H₂O, CO₂ |`,
    },
    {
      id: 4, type: 'summary', title: 'Ringkasan',
      content: `✅ **Poin Kunci Ikatan Kimia:**

1. **Ikatan Ion** — transfer elektron, logam + non-logam (NaCl)
2. **Ikatan Kovalen** — pemakaian bersama, non-logam + non-logam (H₂)
3. **Ikatan Kovalen Polar** — pemakaian tidak merata (HCl, H₂O)
4. **Ikatan Logam** — lautan elektron, antar logam

🎯 **Cara Cepat Menentukan Jenis Ikatan:**
- Logam + Non-logam → Ion
- Non-logam + Non-logam → Kovalen
- Perbedaan elektronegativitas besar → Polar
- Sesama logam → Ikatan Logam`,
    },
  ],
  11: [ // SPLDV
    {
      id: 1, type: 'intro', title: 'Pengenalan SPLDV', order: 1,
      content: `# Sistem Persamaan Linear Dua Variabel (SPLDV)

SPLDV terdiri dari dua persamaan linear yang memiliki dua variabel (biasanya x dan y).

**Bentuk Umum:**
- a₁x + b₁y = c₁
- a₂x + b₂y = c₂`,
    },
    {
      id: 2, type: 'concepts', title: 'Metode Penyelesaian', order: 2,
      content: `# Metode Menyelesaikan SPLDV

- **Substitusi**: Mengganti salah satu variabel dari persamaan satu ke persamaan lain.
- **Eliminasi**: Menghilangkan salah satu variabel dengan menjumlahkan atau mengurangkan kedua persamaan.
- **Campuran**: Gabungan eliminasi lalu substitusi.`,
    },
  ],
  12: [ // Fungsi & Relasi
    {
      id: 1, type: 'intro', title: 'Pengenalan Relasi & Fungsi', order: 1,
      content: `# Relasi dan Fungsi

**Relasi** adalah hubungan antara anggota himpunan A ke himpunan B.
**Fungsi (Pemetaan)** adalah relasi khusus di mana setiap anggota A berpasangan dengan **tepat satu** anggota B.

- **Domain**: Daerah asal (Himpunan A)
- **Kodomain**: Daerah kawan (Himpunan B)
- **Range**: Daerah hasil`,
    },
  ],
  13: [ // Trigonometri Dasar
    {
      id: 1, type: 'intro', title: 'Perbandingan Trigonometri', order: 1,
      content: `# Trigonometri Segitiga Siku-Siku

Untuk sudut θ pada segitiga siku-siku:
- **sin θ** = Sisi Depan / Sisi Miring (DeMi)
- **cos θ** = Sisi Samping / Sisi Miring (SaMi)
- **tan θ** = Sisi Depan / Sisi Samping (DeSa)`,
    },
  ],
}

// Questions - answers NOT exposed (checked server-side or with hash)
// In local mode, we simulate server validation
export const questions = {
  1: [ // Aljabar Dasar
    {
      id: 1, type: 'multiple_choice',
      question: 'Sederhanakan: 4x + 3y - x + 2y',
      options: ['3x + 5y', '5x + 5y', '3x + y', '5x + y'],
      correct_index: 0, // 0-indexed, only used server-side
      explanation: '4x - x = 3x, dan 3y + 2y = 5y. Jadi hasilnya 3x + 5y.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Jika 3x - 6 = 9, maka nilai x adalah...',
      options: ['3', '5', '1', '7'],
      correct_index: 1,
      explanation: '3x = 9 + 6 = 15, maka x = 15/3 = 5.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Manakah yang merupakan contoh variabel dalam aljabar?',
      options: ['7', 'x', '3.14', '100'],
      correct_index: 1,
      explanation: 'Variabel adalah simbol (biasanya huruf) yang mewakili nilai yang tidak diketahui, seperti x.',
    },
    {
      id: 4, type: 'drag_drop',
      question: 'Pasangkan istilah dengan definisinya',
      items: ['Variabel', 'Koefisien', 'Konstanta', 'Persamaan'],
      targets: [
        'Nilai tetap yang tidak berubah (contoh: 5)',
        'Angka yang mengalikan variabel (contoh: 3 dalam 3x)',
        'Simbol yang mewakili nilai tidak diketahui',
        'Hubungan dua ekspresi dengan tanda sama dengan',
      ],
      correct_pairs: { 0: 2, 1: 1, 2: 0, 3: 3 },
      explanation: 'Variabel = simbol tidak diketahui, Koefisien = pengali variabel, Konstanta = nilai tetap, Persamaan = hubungan dengan tanda =.',
    },
    {
      id: 5, type: 'multiple_choice',
      question: 'Hasil dari 2(3x - 4) adalah...',
      options: ['6x - 8', '6x - 4', '5x - 8', '6x + 8'],
      correct_index: 0,
      explanation: 'Gunakan sifat distributif: 2 × 3x = 6x dan 2 × (-4) = -8. Jadi 6x - 8.',
    },
  ],
  5: [ // Sel & Jaringan
    {
      id: 1, type: 'multiple_choice',
      question: 'Organel yang berfungsi sebagai "pembangkit energi" sel adalah...',
      options: ['Ribosom', 'Nukleus', 'Mitokondria', 'Vakuola'],
      correct_index: 2,
      explanation: 'Mitokondria melakukan respirasi seluler untuk menghasilkan ATP (energi).',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Perbedaan utama sel prokariotik dan eukariotik adalah...',
      options: [
        'Ukuran sel',
        'Ada tidaknya membran inti',
        'Jumlah kromosom',
        'Kemampuan bereproduksi',
      ],
      correct_index: 1,
      explanation: 'Sel eukariotik memiliki membran inti (nukleus sejati), sedangkan prokariotik tidak memiliki membran inti.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Organel yang HANYA ditemukan pada sel tumbuhan adalah...',
      options: ['Mitokondria', 'Ribosom', 'Kloroplas', 'Aparatus Golgi'],
      correct_index: 2,
      explanation: 'Kloroplas adalah organel khas sel tumbuhan yang berfungsi untuk fotosintesis.',
    },
    {
      id: 4, type: 'drag_drop',
      question: 'Pasangkan organel dengan fungsinya',
      items: ['Nukleus', 'Ribosom', 'Mitokondria', 'Lisosom'],
      targets: [
        'Sintesis protein',
        'Pusat kendali sel / menyimpan DNA',
        'Pencernaan intraseluler',
        'Produksi energi (ATP)',
      ],
      correct_pairs: { 0: 1, 1: 0, 2: 3, 3: 2 },
      explanation: 'Nukleus = pusat kendali, Ribosom = sintesis protein, Mitokondria = energi, Lisosom = pencernaan.',
    },
    {
      id: 5, type: 'multiple_choice',
      question: 'Teori sel menyatakan bahwa sel baru berasal dari...',
      options: [
        'Campuran zat kimia',
        'Sel yang sudah ada sebelumnya',
        'Udara dan air',
        'Atom-atom yang bergabung',
      ],
      correct_index: 1,
      explanation: 'Omnis cellula e cellula — setiap sel berasal dari sel yang sudah ada (Rudolf Virchow, 1855).',
    },
  ],
  8: [ // Integral Dasar
    {
      id: 1, type: 'multiple_choice',
      question: 'Hasil dari ∫x³ dx adalah...',
      options: ['x⁴ + C', 'x⁴/4 + C', '3x² + C', '4x⁴ + C'],
      correct_index: 1,
      explanation: 'Gunakan rumus ∫xⁿ dx = xⁿ⁺¹/(n+1) + C. Jadi ∫x³ dx = x⁴/4 + C.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: '∫(2x + 3) dx = ...',
      options: ['x² + 3x + C', '2x² + 3x + C', 'x² + C', '2 + C'],
      correct_index: 0,
      explanation: '∫2x dx = x² dan ∫3 dx = 3x. Jadi hasilnya x² + 3x + C.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: '∫[0,2] 3x² dx = ...',
      options: ['6', '8', '12', '4'],
      correct_index: 1,
      explanation: 'F(x) = x³. F(2) - F(0) = 8 - 0 = 8.',
    },
    {
      id: 4, type: 'multiple_choice',
      question: 'Integral tak tentu selalu memiliki...',
      options: ['Batas atas dan bawah', 'Konstanta C', 'Nilai numerik', 'Tanda negatif'],
      correct_index: 1,
      explanation: 'Integral tak tentu selalu disertai konstanta sembarang C karena turunan dari konstanta = 0.',
    },
    {
      id: 5, type: 'multiple_choice',
      question: 'Luas daerah di bawah kurva y = 2 dari x = 0 ke x = 5 adalah...',
      options: ['5', '10', '7', '2'],
      correct_index: 1,
      explanation: '∫[0,5] 2 dx = [2x]₀⁵ = 10 - 0 = 10.',
    },
  ],
  9: [ // Proklamasi
    {
      id: 1, type: 'multiple_choice',
      question: 'Proklamasi Kemerdekaan Indonesia dibacakan pada tanggal...',
      options: ['15 Agustus 1945', '16 Agustus 1945', '17 Agustus 1945', '18 Agustus 1945'],
      correct_index: 2,
      explanation: 'Proklamasi dibacakan pada 17 Agustus 1945 pukul 10.00 WIB.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Teks proklamasi diketik oleh...',
      options: ['Soekarno', 'Mohammad Hatta', 'Ahmad Subardjo', 'Sayuti Melik'],
      correct_index: 3,
      explanation: 'Sayuti Melik adalah tokoh yang mengetik naskah proklamasi yang telah dirumuskan.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Peristiwa Rengasdengklok terjadi pada tanggal...',
      options: ['14 Agustus 1945', '15 Agustus 1945', '16 Agustus 1945', '17 Agustus 1945'],
      correct_index: 2,
      explanation: 'Peristiwa Rengasdengklok terjadi pada 16 Agustus 1945, sehari sebelum proklamasi.',
    },
    {
      id: 4, type: 'drag_drop',
      question: 'Pasangkan tokoh dengan perannya dalam proklamasi',
      items: ['Soekarno', 'Mohammad Hatta', 'Fatmawati', 'Ahmad Subardjo'],
      targets: [
        'Menjahit bendera Merah Putih',
        'Menjamin proklamasi akan dilaksanakan',
        'Proklamator, pembaca teks proklamasi',
        'Proklamator, mendampingi Soekarno',
      ],
      correct_pairs: { 0: 2, 1: 3, 2: 0, 3: 1 },
      explanation: 'Soekarno membaca proklamasi, Hatta mendampingi, Fatmawati menjahit bendera, Ahmad Subardjo memberi jaminan.',
    },
    {
      id: 5, type: 'multiple_choice',
      question: 'Naskah proklamasi disusun di rumah...',
      options: [
        'Ir. Soekarno di Jl. Pegangsaan Timur',
        'Laksamana Maeda di Jl. Imam Bonjol',
        'Mohammad Hatta di Kebayoran',
        'Ahmad Subardjo di Rengasdengklok',
      ],
      correct_index: 1,
      explanation: 'Naskah proklamasi disusun di rumah Laksamana Maeda, Jl. Imam Bonjol No. 1, Jakarta Pusat.',
    },
  ],
  10: [ // Reading Comprehension
    {
      id: 1, type: 'multiple_choice',
      question: 'Which reading strategy involves quickly looking for specific information?',
      options: ['Skimming', 'Scanning', 'Detailed reading', 'Inferring'],
      correct_index: 1,
      explanation: 'Scanning is the strategy of moving your eyes quickly through a text to find specific information.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'A text that aims to entertain and tell a story is called...',
      options: ['Descriptive text', 'Expository text', 'Narrative text', 'Argumentative text'],
      correct_index: 2,
      explanation: 'Narrative text is a type of text that tells a story with the purpose of entertaining readers.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'What does "carnivore" mean based on context clues?',
      options: ['Plant-eating animal', 'Meat-eating animal', 'Large reptile', 'Fast runner'],
      correct_index: 1,
      explanation: 'The text says Komodo dragons are carnivores and have a "powerful bite," suggesting they eat meat.',
    },
    {
      id: 4, type: 'multiple_choice',
      question: 'The main idea of the Komodo dragon text is...',
      options: [
        'Komodo dragons are found in Flores',
        'Komodo dragons are the largest lizards with unique characteristics',
        'Komodo dragons can run fast',
        'Komodo dragons are dangerous',
      ],
      correct_index: 1,
      explanation: 'The text covers multiple characteristics of Komodo dragons — their size, location, diet, and speed.',
    },
    {
      id: 5, type: 'multiple_choice',
      question: 'In descriptive text, the structure is...',
      options: [
        'Orientation → Complication → Resolution',
        'Identification → Description',
        'Thesis → Arguments → Conclusion',
        'Problem → Solution',
      ],
      correct_index: 1,
      explanation: 'Descriptive text follows the Identification (what/who) → Description (characteristics) structure.',
    },
  ],
  2: [ // Persamaan Kuadrat
    {
      id: 1, type: 'multiple_choice',
      question: 'Bentuk umum persamaan kuadrat adalah...',
      options: ['ax + b = 0', 'ax² + bx + c = 0', 'ax³ + bx² + c = 0', 'a + b + c = 0'],
      correct_index: 1,
      explanation: 'Persamaan kuadrat memiliki derajat 2 dengan bentuk umum ax² + bx + c = 0, di mana a ≠ 0.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Selesaikan x² - 5x + 6 = 0. Nilai x adalah...',
      options: ['x = 2 atau x = 3', 'x = -2 atau x = -3', 'x = 1 atau x = 6', 'x = -1 atau x = -6'],
      correct_index: 0,
      explanation: 'Faktorkan: (x-2)(x-3) = 0, sehingga x = 2 atau x = 3.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Jika D = b² - 4ac < 0, maka persamaan kuadrat memiliki...',
      options: ['Dua akar real berbeda', 'Dua akar real sama', 'Tidak ada akar real', 'Satu akar real'],
      correct_index: 2,
      explanation: 'Jika diskriminan D < 0, persamaan kuadrat tidak memiliki akar real (akar imaginer).',
    },
    {
      id: 4, type: 'multiple_choice',
      question: 'Rumus kuadratik (Rumus ABC) adalah...',
      options: ['x = -b/2a', 'x = (-b ± √D) / 2a', 'x = √(b² - 4ac)', 'x = b/a'],
      correct_index: 1,
      explanation: 'Rumus ABC: x = (-b ± √(b²-4ac)) / 2a, di mana D = b²-4ac adalah diskriminan.',
    },
    {
      id: 5, type: 'drag_drop',
      question: 'Pasangkan nilai diskriminan dengan jenis akarnya',
      items: ['D > 0', 'D = 0', 'D < 0', 'a = 0'],
      targets: [
        'Bukan persamaan kuadrat',
        'Dua akar real berbeda',
        'Tidak ada akar real',
        'Dua akar real sama (kembar)',
      ],
      correct_pairs: { 0: 1, 1: 3, 2: 2, 3: 0 },
      explanation: 'D>0: 2 akar berbeda, D=0: 2 akar sama, D<0: tidak ada akar real, a=0: bukan persamaan kuadrat.',
    },
  ],
  3: [ // Teks Deskripsi
    {
      id: 1, type: 'multiple_choice',
      question: 'Tujuan utama teks deskripsi adalah...',
      options: [
        'Menceritakan rangkaian peristiwa',
        'Menggambarkan objek secara detail',
        'Meyakinkan pembaca tentang suatu pendapat',
        'Menjelaskan proses terjadinya sesuatu',
      ],
      correct_index: 1,
      explanation: 'Teks deskripsi bertujuan menggambarkan objek secara detail sehingga pembaca seolah melihat/merasakan langsung.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Struktur teks deskripsi yang benar adalah...',
      options: [
        'Orientasi → Komplikasi → Resolusi',
        'Tesis → Argumen → Penegasan',
        'Identifikasi → Deskripsi Bagian',
        'Abstrak → Orientasi → Krisis → Reaksi',
      ],
      correct_index: 2,
      explanation: 'Teks deskripsi memiliki struktur: Identifikasi (gambaran umum) → Deskripsi Bagian (rincian objek).',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Ciri kebahasaan teks deskripsi adalah...',
      options: [
        'Banyak konjungsi temporal',
        'Menggunakan kata sifat yang detail',
        'Banyak kalimat perintah',
        'Menggunakan data dan fakta statistik',
      ],
      correct_index: 1,
      explanation: 'Teks deskripsi menggunakan banyak kata sifat (adjektif) untuk menggambarkan karakteristik objek.',
    },
    {
      id: 4, type: 'multiple_choice',
      question: '"Pantai itu berpasir putih seperti kapas, airnya biru jernih bagaikan kristal." Kalimat ini termasuk bagian...',
      options: ['Identifikasi', 'Deskripsi bagian', 'Komplikasi', 'Simpulan'],
      correct_index: 1,
      explanation: 'Kalimat tersebut mendeskripsikan ciri-ciri pantai secara rinci, sehingga termasuk bagian Deskripsi.',
    },
    {
      id: 5, type: 'multiple_choice',
      question: 'Majas yang digunakan dalam kalimat "bukit berdiri kokoh seperti penjaga setia" adalah...',
      options: ['Metafora', 'Personifikasi', 'Simile (Perumpamaan)', 'Hiperbola'],
      correct_index: 2,
      explanation: 'Kata "seperti" menunjukkan majas simile (perumpamaan), membandingkan bukit dengan penjaga menggunakan kata pembanding.',
    },
  ],
  4: [ // Algoritma & Flowchart
    {
      id: 1, type: 'multiple_choice',
      question: 'Algoritma adalah...',
      options: [
        'Program komputer yang berjalan otomatis',
        'Urutan langkah-langkah logis untuk menyelesaikan masalah',
        'Bahasa pemrograman tingkat tinggi',
        'Diagram yang menggambarkan sistem komputer',
      ],
      correct_index: 1,
      explanation: 'Algoritma adalah urutan langkah-langkah yang terstruktur dan logis untuk menyelesaikan suatu masalah.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Simbol belah ketupat dalam flowchart digunakan untuk...',
      options: ['Proses/operasi', 'Input/Output', 'Percabangan/Keputusan', 'Mulai/Selesai'],
      correct_index: 2,
      explanation: 'Simbol belah ketupat (diamond) dalam flowchart digunakan untuk percabangan atau keputusan (IF-THEN).',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Simbol OVAL dalam flowchart digunakan untuk...',
      options: ['Proses/perhitungan', 'Input/Output data', 'Terminal (Mulai/Selesai)', 'Percabangan'],
      correct_index: 2,
      explanation: 'Simbol oval (terminal) digunakan untuk menandai titik Mulai (Start) dan Selesai (End) dari flowchart.',
    },
    {
      id: 4, type: 'drag_drop',
      question: 'Pasangkan simbol flowchart dengan fungsinya',
      items: ['Oval', 'Persegi Panjang', 'Belah Ketupat', 'Jajargenjang'],
      targets: [
        'Input atau Output data',
        'Terminal (Mulai/Selesai)',
        'Proses atau Perhitungan',
        'Percabangan (Ya/Tidak)',
      ],
      correct_pairs: { 0: 1, 1: 2, 2: 3, 3: 0 },
      explanation: 'Oval=Terminal, Persegi=Proses, Belah Ketupat=Keputusan, Jajargenjang=Input/Output.',
    },
    {
      id: 5, type: 'multiple_choice',
      question: 'Ciri algoritma yang baik adalah KECUALI...',
      options: ['Finite (memiliki akhir)', 'Definite (instruksi jelas)', 'Infinite (tak terbatas)', 'Effective (dapat dilaksanakan)'],
      correct_index: 2,
      explanation: 'Algoritma yang baik harus Finite (memiliki akhir), bukan Infinite (tak terbatas). Algoritma yang tidak berakhir adalah bug (infinite loop).',
    },
  ],
  6: [ // Kinematika
    {
      id: 1, type: 'multiple_choice',
      question: 'Gerak Lurus Beraturan (GLB) memiliki ciri...',
      options: [
        'Kecepatan berubah, percepatan konstan',
        'Kecepatan konstan, percepatan nol',
        'Kecepatan dan percepatan berubah',
        'Kecepatan nol, percepatan konstan',
      ],
      correct_index: 1,
      explanation: 'GLB (Gerak Lurus Beraturan) ditandai dengan kecepatan yang tetap/konstan dan percepatan = 0.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Rumus untuk GLBB (Gerak Lurus Berubah Beraturan) adalah...',
      options: ['v = s/t', 'vₜ = v₀ + at', 'F = ma', 'P = mv'],
      correct_index: 1,
      explanation: 'Rumus GLBB: vₜ = v₀ + at, di mana vₜ=kecepatan akhir, v₀=kecepatan awal, a=percepatan, t=waktu.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Sepeda motor mulai dari diam (v₀=0), percepatan 3 m/s². Kecepatan setelah 4 detik?',
      options: ['8 m/s', '10 m/s', '12 m/s', '15 m/s'],
      correct_index: 2,
      explanation: 'vₜ = v₀ + at = 0 + 3×4 = 12 m/s.',
    },
    {
      id: 4, type: 'multiple_choice',
      question: 'Perbedaan jarak dan perpindahan adalah...',
      options: [
        'Keduanya sama saja',
        'Jarak = skalar, Perpindahan = vektor',
        'Jarak = vektor, Perpindahan = skalar',
        'Jarak selalu lebih kecil dari perpindahan',
      ],
      correct_index: 1,
      explanation: 'Jarak adalah besaran skalar (hanya memiliki besar), sedangkan perpindahan adalah besaran vektor (memiliki besar dan arah).',
    },
    {
      id: 5, type: 'drag_drop',
      question: 'Pasangkan jenis gerak dengan cirinya',
      items: ['GLB', 'GLBB', 'Jatuh Bebas', 'Gerak Parabola'],
      targets: [
        'Percepatan = g ke bawah, v₀ = 0',
        'Kecepatan konstan, a = 0',
        'Kombinasi GLB horizontal + GLBB vertikal',
        'Percepatan konstan, kecepatan berubah',
      ],
      correct_pairs: { 0: 1, 1: 3, 2: 0, 3: 2 },
      explanation: 'GLB: v konstan, a=0. GLBB: a konstan. Jatuh bebas: a=g. Parabola: gabungan GLB+GLBB.',
    },
  ],
  7: [ // Ikatan Kimia
    {
      id: 1, type: 'multiple_choice',
      question: 'Ikatan ion terbentuk antara...',
      options: [
        'Dua atom non-logam',
        'Dua atom logam',
        'Atom logam dan non-logam',
        'Dua atom yang sama',
      ],
      correct_index: 2,
      explanation: 'Ikatan ion terbentuk melalui transfer elektron antara atom logam (melepas elektron) dan non-logam (menerima elektron).',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'H₂O (air) memiliki jenis ikatan...',
      options: ['Ikatan ion', 'Ikatan kovalen polar', 'Ikatan logam', 'Ikatan hidrogen'],
      correct_index: 1,
      explanation: 'Air (H₂O) memiliki ikatan kovalen polar karena O dan H sama-sama non-logam, namun pemakaian elektron tidak merata (O lebih elektronegatif).',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Aturan Oktet menyatakan bahwa atom cenderung...',
      options: [
        'Memiliki 8 proton',
        'Membentuk 8 ikatan',
        'Memiliki 8 elektron di kulit terluar',
        'Memiliki massa atom 8',
      ],
      correct_index: 2,
      explanation: 'Aturan Oktet: atom-atom cenderung berikatan hingga memiliki 8 elektron di kulit terluarnya (seperti konfigurasi gas mulia).',
    },
    {
      id: 4, type: 'drag_drop',
      question: 'Pasangkan senyawa dengan jenis ikatannya',
      items: ['NaCl', 'H₂', 'HCl', 'Fe (besi)'],
      targets: [
        'Ikatan Kovalen Polar',
        'Ikatan Ion',
        'Ikatan Logam',
        'Ikatan Kovalen Non-polar',
      ],
      correct_pairs: { 0: 1, 1: 3, 2: 0, 3: 2 },
      explanation: 'NaCl=Ion, H₂=Kovalen Non-polar, HCl=Kovalen Polar, Fe=Logam.',
    },
    {
      id: 5, type: 'multiple_choice',
      question: 'Ikatan logam terjadi karena...',
      options: [
        'Transfer elektron antara atom logam',
        'Elektron bergerak bebas ("lautan elektron")',
        'Pemakaian elektron secara bersama',
        'Pembentukan ion positif dan negatif',
      ],
      correct_index: 1,
      explanation: 'Ikatan logam terjadi karena elektron valensi bergerak bebas di antara ion-ion logam positif, membentuk "lautan elektron".',
    },
  ],
  11: [ // SPLDV
    {
      id: 1, type: 'multiple_choice',
      question: 'Jika x + y = 10 dan x - y = 2, maka nilai x adalah...',
      options: ['4', '5', '6', '8'],
      correct_index: 2,
      explanation: 'Jumlahkan kedua persamaan: 2x = 12, sehingga x = 6.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Dari soal x + y = 10 dan x = 6, maka nilai y adalah...',
      options: ['2', '4', '6', '8'],
      correct_index: 1,
      explanation: 'Substitusi x = 6 ke x + y = 10 → 6 + y = 10 → y = 4.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Metode yang menghilangkan salah satu variabel dengan menjumlah/mengurang persamaan disebut...',
      options: ['Substitusi', 'Eliminasi', 'Faktorisasi', 'Grafik'],
      correct_index: 1,
      explanation: 'Eliminasi berarti menghilangkan salah satu variabel.',
    },
  ],
  12: [ // Fungsi & Relasi
    {
      id: 1, type: 'multiple_choice',
      question: 'Diketahui f(x) = 2x + 3. Nilai dari f(4) adalah...',
      options: ['8', '10', '11', '14'],
      correct_index: 2,
      explanation: 'f(4) = 2(4) + 3 = 8 + 3 = 11.',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Himpunan daerah asal dalam suatu fungsi disebut...',
      options: ['Kodomain', 'Range', 'Domain', 'Relasi'],
      correct_index: 2,
      explanation: 'Domain adalah daerah asal, Kodomain daerah kawan, dan Range daerah hasil.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Jika f(x) = x² - 1, maka nilai f(3) adalah...',
      options: ['6', '8', '9', '10'],
      correct_index: 1,
      explanation: 'f(3) = 3² - 1 = 9 - 1 = 8.',
    },
  ],
  13: [ // Trigonometri Dasar
    {
      id: 1, type: 'multiple_choice',
      question: 'Pada segitiga siku-siku, perbandingan sin θ adalah...',
      options: ['Samping / Miring', 'Depan / Miring', 'Depan / Samping', 'Miring / Depan'],
      correct_index: 1,
      explanation: 'sin θ = Depan / Miring (DeMi).',
    },
    {
      id: 2, type: 'multiple_choice',
      question: 'Nilai dari sin 30° adalah...',
      options: ['0', '1/2', '1/2 √2', '1/2 √3'],
      correct_index: 1,
      explanation: 'Sudut istimewa sin 30° = 1/2.',
    },
    {
      id: 3, type: 'multiple_choice',
      question: 'Nilai dari tan 45° adalah...',
      options: ['0', '1/2', '1', '√3'],
      correct_index: 2,
      explanation: 'tan 45° = sin 45° / cos 45° = 1.',
    },
  ],
}

export const miniGameContent = {
  1: { // Aljabar Dasar
    wordCatch: {
      instruction: 'Tangkap kata yang merupakan VARIABEL dalam aljabar!',
      correctWords: ['x', 'y', 'z', 'a', 'b', 'n'],
      incorrectWords: ['5', '10', '3.14', '100', '-7', '0'],
    },
    memoryMatch: {
      pairs: [
        { front: '3x + 2x', back: '5x' },
        { front: '2(x + 3)', back: '2x + 6' },
        { front: 'x² × x', back: 'x³' },
        { front: '6x ÷ 2', back: '3x' },
        { front: 'x + x', back: '2x' },
        { front: '(x)(x)', back: 'x²' },
      ],
    },
    trivia: [
      { question: 'Berapa nilai x jika 2x = 10?', options: ['3', '5', '8', '4'], correct: 1 },
      { question: 'Sederhanakan: 7y - 3y', options: ['4y', '10y', '21y', '4'], correct: 0 },
      { question: 'Koefisien dari 5x adalah...', options: ['x', '5', 'y', '1'], correct: 1 },
      { question: '3(2x) = ?', options: ['6x', '5x', '6', '2x+3'], correct: 0 },
      { question: 'Manakah persamaan linear?', options: ['x² = 4', '2x = 8', 'x³ + 1', 'xy = 10'], correct: 1 },
    ],
  },
  5: { // Sel & Jaringan
    wordCatch: {
      instruction: 'Tangkap kata yang merupakan ORGANEL SEL!',
      correctWords: ['Nukleus', 'Ribosom', 'Mitokondria', 'Vakuola', 'Lisosom', 'Kloroplas'],
      incorrectWords: ['Darah', 'Tulang', 'Jantung', 'Paru-paru', 'Kulit', 'Otak'],
    },
    memoryMatch: {
      pairs: [
        { front: 'Mitokondria', back: 'Pembangkit Energi' },
        { front: 'Ribosom', back: 'Sintesis Protein' },
        { front: 'Nukleus', back: 'Pusat Kendali Sel' },
        { front: 'Kloroplas', back: 'Fotosintesis' },
        { front: 'Lisosom', back: 'Pencernaan Intraseluler' },
        { front: 'Vakuola', back: 'Penyimpanan Air' },
      ],
    },
    trivia: [
      { question: 'Sel terkecil dalam tubuh manusia?', options: ['Neuron', 'Eritrosit', 'Trombosit', 'Sperma'], correct: 3 },
      { question: 'DNA tersimpan di dalam...', options: ['Ribosom', 'Nukleus', 'Mitokondria', 'Vakuola'], correct: 1 },
      { question: 'Sel yang tidak memiliki nukleus adalah...', options: ['Sel otot', 'Sel saraf', 'Eritrosit manusia', 'Sel epitel'], correct: 2 },
      { question: 'Fotosintesis terjadi di...', options: ['Mitokondria', 'Nukleus', 'Kloroplas', 'RE'], correct: 2 },
      { question: 'Bakteri termasuk sel...', options: ['Eukariotik', 'Prokariotik', 'Hewan', 'Tumbuhan'], correct: 1 },
    ],
  },
  8: { // Integral
    wordCatch: {
      instruction: 'Tangkap simbol yang berkaitan dengan INTEGRAL!',
      correctWords: ['∫', 'dx', '+C', 'F(x)', 'batas', 'luas'],
      incorrectWords: ['d/dx', "f'(x)", 'limit', 'Δx', 'turunan', 'gradien'],
    },
    memoryMatch: {
      pairs: [
        { front: '∫x dx', back: 'x²/2 + C' },
        { front: '∫x² dx', back: 'x³/3 + C' },
        { front: '∫cos x dx', back: 'sin x + C' },
        { front: '∫sin x dx', back: '-cos x + C' },
        { front: '∫eˣ dx', back: 'eˣ + C' },
        { front: '∫k dx', back: 'kx + C' },
      ],
    },
    trivia: [
      { question: '∫2x dx = ?', options: ['x² + C', '2x² + C', 'x + C', '2 + C'], correct: 0 },
      { question: '∫[0,1] x dx = ?', options: ['1', '1/2', '0', '2'], correct: 1 },
      { question: 'Integral kebalikan dari operasi...', options: ['Perkalian', 'Pembagian', 'Diferensiasi', 'Logaritma'], correct: 2 },
      { question: '∫5 dx = ?', options: ['5x', '5x + C', '5', '0'], correct: 1 },
      { question: '∫[1,3] 2 dx = ?', options: ['2', '4', '6', '3'], correct: 1 },
    ],
  },
  9: { // Proklamasi
    wordCatch: {
      instruction: 'Tangkap nama TOKOH PROKLAMASI Indonesia!',
      correctWords: ['Soekarno', 'Hatta', 'Fatmawati', 'Subardjo', 'Sukarni', 'Wikana'],
      incorrectWords: ['Napoleon', 'Churchill', 'Roosevelt', 'Stalin', 'Hitler', 'Mussolini'],
    },
    memoryMatch: {
      pairs: [
        { front: 'Soekarno', back: 'Proklamator Utama' },
        { front: 'Mohammad Hatta', back: 'Wakil Proklamator' },
        { front: 'Fatmawati', back: 'Penjahit Bendera' },
        { front: 'Sayuti Melik', back: 'Pengetik Naskah' },
        { front: 'Ahmad Subardjo', back: 'Penjamin Proklamasi' },
        { front: 'Rengasdengklok', back: 'Tempat Penculikan' },
      ],
    },
    trivia: [
      { question: 'Kapan Jepang menyerah kepada Sekutu?', options: ['14 Agustus 1945', '15 Agustus 1945', '17 Agustus 1945', '18 Agustus 1945'], correct: 1 },
      { question: 'Di mana proklamasi dibacakan?', options: ['Istana Merdeka', 'Jl. Pegangsaan Timur No. 56', 'Rengasdengklok', 'Rumah Maeda'], correct: 1 },
      { question: 'PPKI dibentuk untuk...', options: ['Mempersiapkan kemerdekaan', 'Menyerang Sekutu', 'Mendukung Jepang', 'Perang gerilya'], correct: 0 },
      { question: 'Siapa yang mengibarkan bendera pertama kali?', options: ['Soekarno', 'Hatta', 'Latief Hendraningrat', 'Ahmad Subardjo'], correct: 2 },
      { question: 'Lagu kebangsaan yang dikumandangkan setelah proklamasi?', options: ['Bagimu Negeri', 'Tanah Airku', 'Indonesia Raya', 'Maju Tak Gentar'], correct: 2 },
    ],
  },
  10: { // Reading Comprehension
    wordCatch: {
      instruction: 'Catch words related to TEXT TYPES in English!',
      correctWords: ['Narrative', 'Descriptive', 'Expository', 'Argumentative', 'Recount', 'Report'],
      incorrectWords: ['Triangle', 'Equation', 'Mitosis', 'Integral', 'Proklamasi', 'Aljabar'],
    },
    memoryMatch: {
      pairs: [
        { front: 'Skimming', back: 'Quick reading for main idea' },
        { front: 'Scanning', back: 'Looking for specific info' },
        { front: 'Narrative', back: 'Tells a story' },
        { front: 'Descriptive', back: 'Describes a person/place' },
        { front: 'Expository', back: 'Explains or informs' },
        { front: 'Inference', back: 'Reading between the lines' },
      ],
    },
    trivia: [
      { question: 'Which text type has Orientation → Complication → Resolution?', options: ['Descriptive', 'Narrative', 'Report', 'Expository'], correct: 1 },
      { question: 'The main idea of a text is usually found in...', options: ['The last sentence', 'The first paragraph', 'Footnotes', 'The title only'], correct: 1 },
      { question: 'A "topic sentence" is...', options: ['The last sentence of a paragraph', 'The main sentence of a paragraph', 'A transition word', 'A supporting detail'], correct: 1 },
      { question: 'Context clues help readers...', options: ['Write essays', 'Guess word meanings', 'Find grammar errors', 'Identify authors'], correct: 1 },
      { question: 'Which is an example of an inferential question?', options: [
        'What year was the text written?',
        'What is the author\'s name?',
        'What can we conclude about the character\'s feelings?',
        'How many paragraphs are there?'
      ], correct: 2 },
    ],
  },
  2: { // Persamaan Kuadrat
    wordCatch: {
      instruction: 'Tangkap kata yang berkaitan dengan PERSAMAAN KUADRAT!',
      correctWords: ['kuadrat', 'akar', 'diskriminan', 'faktor', 'parabola', 'koefisien'],
      incorrectWords: ['linear', 'kubik', 'logaritma', 'matriks', 'vektor', 'integral'],
    },
    memoryMatch: {
      pairs: [
        { front: 'D > 0', back: '2 akar real berbeda' },
        { front: 'D = 0', back: '2 akar real sama' },
        { front: 'D < 0', back: 'Tidak ada akar real' },
        { front: 'Rumus ABC', back: 'x = (-b ± √D) / 2a' },
        { front: 'Pemfaktoran', back: '(x-a)(x-b) = 0' },
        { front: 'D = b²-4ac', back: 'Diskriminan' },
      ],
    },
    trivia: [
      { question: 'x² - 4 = 0, nilai x?', options: ['x = ±4', 'x = ±2', 'x = 2', 'x = -4'], correct: 1 },
      { question: 'Persamaan x² + 2x + 1 = 0 memiliki...', options: ['2 akar berbeda', '2 akar sama', 'Tanpa akar real', '1 akar'], correct: 1 },
      { question: 'D = b² - 4ac disebut...', options: ['Koefisien', 'Diskriminan', 'Determinan', 'Konstan'], correct: 1 },
      { question: 'Faktor dari x² - 9 = 0?', options: ['(x+3)(x+3)', '(x-3)(x+3)', '(x-9)(x+1)', '(x+9)(x-1)'], correct: 1 },
      { question: 'Rumus ABC digunakan untuk...', options: ['GLB', 'Persamaan Kuadrat', 'Himpunan', 'Vektor'], correct: 1 },
    ],
  },
  3: { // Teks Deskripsi
    wordCatch: {
      instruction: 'Tangkap kata yang merupakan KATA SIFAT (Adjektif) untuk deskripsi!',
      correctWords: ['indah', 'luas', 'tinggi', 'cerah', 'kokoh', 'jernih'],
      incorrectWords: ['berlari', 'makan', 'tidur', 'tetapi', 'karena', 'selain'],
    },
    memoryMatch: {
      pairs: [
        { front: 'Identifikasi', back: 'Gambaran umum objek' },
        { front: 'Deskripsi', back: 'Rincian karakteristik' },
        { front: 'Kata sifat', back: 'Adjektif → indah, luas' },
        { front: 'Simile', back: 'Perumpamaan (seperti)' },
        { front: 'Personifikasi', back: 'Benda = sifat manusia' },
        { front: 'Metafora', back: 'Perbandingan langsung' },
      ],
    },
    trivia: [
      { question: 'Struktur teks deskripsi adalah...', options: ['Orientasi-Komplikasi', 'Identifikasi-Deskripsi', 'Tesis-Argumen', 'Abstrak-Isi'], correct: 1 },
      { question: 'Majas "waktu berlari cepat" termasuk...', options: ['Simile', 'Hiperbola', 'Personifikasi', 'Metafora'], correct: 2 },
      { question: 'Kata yang menunjukkan ciri objek disebut...', options: ['Kata kerja', 'Kata sifat', 'Kata keterangan', 'Kata benda'], correct: 1 },
      { question: 'Tujuan teks deskripsi adalah...', options: ['Menceritakan kisah', 'Menggambarkan objek detail', 'Meyakinkan pembaca', 'Menjelaskan proses'], correct: 1 },
      { question: 'Bagian teks deskripsi yang menyebutkan nama objek adalah...', options: ['Deskripsi', 'Identifikasi', 'Komplikasi', 'Penegasan'], correct: 1 },
    ],
  },
  4: { // Algoritma & Flowchart
    wordCatch: {
      instruction: 'Tangkap kata yang berkaitan dengan ALGORITMA & FLOWCHART!',
      correctWords: ['Algoritma', 'Flowchart', 'Input', 'Output', 'Loop', 'Proses'],
      incorrectWords: ['Fotosintesis', 'Integral', 'Proklamasi', 'Osmosis', 'Ekosistem', 'Trigonometri'],
    },
    memoryMatch: {
      pairs: [
        { front: 'Oval', back: 'Terminal (Mulai/Selesai)' },
        { front: 'Belah Ketupat', back: 'Percabangan (Ya/Tidak)' },
        { front: 'Persegi Panjang', back: 'Proses/Operasi' },
        { front: 'Jajargenjang', back: 'Input atau Output' },
        { front: 'Sequence', back: 'Alur berurutan' },
        { front: 'Iteration', back: 'Perulangan/Loop' },
      ],
    },
    trivia: [
      { question: 'Simbol flowchart untuk keputusan adalah...', options: ['Oval', 'Persegi', 'Belah Ketupat', 'Jajargenjang'], correct: 2 },
      { question: 'Ciri algoritma yang baik: memiliki akhir yang jelas disebut...', options: ['Definite', 'Finite', 'Effective', 'Input'], correct: 1 },
      { question: 'IF-THEN-ELSE dalam algoritma termasuk struktur...', options: ['Sequence', 'Selection', 'Iteration', 'Procedure'], correct: 1 },
      { question: 'Simbol OVAL dalam flowchart untuk...', options: ['Proses', 'Keputusan', 'Input', 'Terminal'], correct: 3 },
      { question: 'Algoritma yang tidak pernah berhenti disebut...', options: ['Finite loop', 'Infinite loop', 'Recursive', 'Definite'], correct: 1 },
    ],
  },
  6: { // Kinematika
    wordCatch: {
      instruction: 'Tangkap kata yang merupakan besaran dalam KINEMATIKA!',
      correctWords: ['Kecepatan', 'Percepatan', 'Perpindahan', 'Jarak', 'Waktu', 'Posisi'],
      incorrectWords: ['Massa', 'Suhu', 'Tekanan', 'Gaya', 'Muatan', 'Arus'],
    },
    memoryMatch: {
      pairs: [
        { front: 'GLB', back: 'Kecepatan konstan, a=0' },
        { front: 'GLBB', back: 'Percepatan konstan' },
        { front: 'Jatuh Bebas', back: 'a = g = 10 m/s²' },
        { front: 'vₜ = v₀ + at', back: 'Rumus GLBB' },
        { front: 'Jarak', back: 'Besaran skalar' },
        { front: 'Perpindahan', back: 'Besaran vektor' },
      ],
    },
    trivia: [
      { question: 'GLB adalah gerak dengan...', options: ['Percepatan konstan', 'Kecepatan konstan', 'Kecepatan berubah', 'Percepatan berubah'], correct: 1 },
      { question: 'Rumus GLBB vₜ = v₀ + at, jika a=0 maka...', options: ['vₜ = v₀ (GLB)', 'vₜ = 0', 'vₜ = at', 'vₜ = 2v₀'], correct: 0 },
      { question: 'Satuan percepatan adalah...', options: ['m/s', 'm/s²', 'km/jam', 'Newton'], correct: 1 },
      { question: 'Jika v₀=0 dan a=5 m/s², kecepatan setelah 3 s?', options: ['5 m/s', '10 m/s', '15 m/s', '20 m/s'], correct: 2 },
      { question: 'Gerak parabola merupakan gabungan dari...', options: ['GLB + GLBB', 'Jatuh bebas + GLB', 'GLBB + GLBB', 'GLB + GLB'], correct: 0 },
    ],
  },
  7: { // Ikatan Kimia
    wordCatch: {
      instruction: 'Tangkap nama JENIS IKATAN KIMIA yang benar!',
      correctWords: ['Ion', 'Kovalen', 'Logam', 'Polar', 'Hidrogen', 'Van der Waals'],
      incorrectWords: ['Fotosintesis', 'Osmosis', 'Kinematika', 'Parabola', 'Integral', 'Algoritma'],
    },
    memoryMatch: {
      pairs: [
        { front: 'NaCl', back: 'Ikatan Ion' },
        { front: 'H₂O', back: 'Ikatan Kovalen Polar' },
        { front: 'H₂', back: 'Ikatan Kovalen Non-polar' },
        { front: 'Fe (Besi)', back: 'Ikatan Logam' },
        { front: 'Transfer elektron', back: 'Ciri Ikatan Ion' },
        { front: 'Lautan elektron', back: 'Ciri Ikatan Logam' },
      ],
    },
    trivia: [
      { question: 'NaCl adalah contoh ikatan...', options: ['Kovalen', 'Ion', 'Logam', 'Hidrogen'], correct: 1 },
      { question: 'Ikatan yang terjadi antara dua non-logam adalah...', options: ['Ikatan Ion', 'Ikatan Logam', 'Ikatan Kovalen', 'Ikatan Hidrogen'], correct: 2 },
      { question: 'Jumlah elektron di kulit terluar yang diinginkan (Aturan Oktet) adalah...', options: ['4', '6', '8', '10'], correct: 2 },
      { question: 'Ikatan logam ditandai dengan...', options: ['Transfer elektron', 'Berbagi elektron', 'Lautan elektron', 'Ion positif-negatif'], correct: 2 },
      { question: 'H₂O bersifat polar karena...', options: ['Merupakan cairan', 'Pemakaian elektron tidak merata', 'Memiliki 2 atom H', 'Merupakan ikatan ion'], correct: 1 },
    ],
  },
  11: { // SPLDV
    wordCatch: {
      correctWords: ['Substitusi', 'Eliminasi', 'Variabel', 'Grafik', 'Persamaan', 'Solusi'],
      incorrectWords: ['Fotosintesis', 'Mitokondria', 'Proklamasi', 'Kovalen', 'Gravitasi'],
    },
  },
  12: { // Fungsi & Relasi
    wordCatch: {
      correctWords: ['Domain', 'Kodomain', 'Range', 'Pemetaan', 'Relasi', 'Fungsi'],
      incorrectWords: ['Osmosis', 'Kalor', 'Elektron', 'Sejarah', 'Sinus'],
    },
  },
  13: { // Trigonometri Dasar
    wordCatch: {
      correctWords: ['Sinus', 'Cosinus', 'Tangen', 'Siku-siku', 'Hipotenusa', 'Sudut'],
      incorrectWords: ['Aljabar', 'Variabel', 'Kovalen', 'Sel', 'Teks'],
    },
  },
}

// Helper to get subjects for a grade
export const getSubjectsByGrade = (gradeId) => subjects.filter(s => s.grade_id === gradeId)

// Helper to get topics for a subject
export const getTopicsBySubject = (subjectId) =>
  topics.filter(t => t.subject_id === subjectId).sort((a, b) => (a.order || 0) - (b.order || 0))

// Get published topics for a subject (for level map)
export const getPublishedTopics = (subjectId) => {
  return (topics.filter(t => t.subject_id === subjectId && t.published !== false))
    .sort((a, b) => (a.order || 0) - (b.order || 0))
}

// Helper to get materials for a topic
export const getMaterialsByTopic = (topicId) => materials[topicId] || []

// Helper to get questions for a topic (without correct answers)
export const getQuestionsByTopic = (topicId) => {
  const qs = questions[topicId] || []
  // Strip correct_index to avoid exposing answers to client
  return qs.map(({ correct_index, correct_pairs, ...rest }) => rest)
}

// Validate answers server-side (simulated locally)
export const validateAnswers = (topicId, userAnswers) => {
  const qs = questions[topicId] || []
  let correct = 0
  const results = qs.map((q, idx) => {
    const userAnswer = userAnswers[idx]
    let isCorrect = false
    if (q.type === 'multiple_choice') {
      isCorrect = userAnswer === q.correct_index
    } else if (q.type === 'drag_drop') {
      // userAnswer should be an object { item_index: target_index }
      if (userAnswer && typeof userAnswer === 'object') {
        isCorrect = Object.entries(q.correct_pairs).every(
          ([item, target]) => String(userAnswer[item]) === String(target)
        )
      }
    }
    if (isCorrect) correct++
    return {
      questionId: q.id,
      isCorrect,
      explanation: q.explanation,
      correctAnswer: q.type === 'multiple_choice' ? q.correct_index : q.correct_pairs,
    }
  })
  const score = Math.round((correct / qs.length) * 100)
  return { score, results, total: qs.length, correct }
}

// Get mini game content for a topic
export const getMiniGameContent = (topicId) => miniGameContent[topicId] || miniGameContent[1]

export const leaderboardSample = [
  { id: 1, nickname: 'BintangSenja', grade_id: 1, subject_id: 1, topic_id: 1, quiz_score: 95, game_score: 88, total_score: 183, created_at: new Date().toISOString() },
  { id: 2, nickname: 'AlphaWolf99', grade_id: 1, subject_id: 1, topic_id: 1, quiz_score: 90, game_score: 92, total_score: 182, created_at: new Date().toISOString() },
  { id: 3, nickname: 'PelajarHebat', grade_id: 1, subject_id: 1, topic_id: 1, quiz_score: 85, game_score: 90, total_score: 175, created_at: new Date().toISOString() },
  { id: 4, nickname: 'NinjaKalkulus', grade_id: 1, subject_id: 1, topic_id: 1, quiz_score: 80, game_score: 85, total_score: 165, created_at: new Date().toISOString() },
  { id: 5, nickname: 'CerdasBerkilau', grade_id: 1, subject_id: 1, topic_id: 1, quiz_score: 75, game_score: 80, total_score: 155, created_at: new Date().toISOString() },
]
