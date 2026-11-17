// Local seed data - full content for all 3 grades
// Used as fallback when Supabase is not configured

export const grades = [
  { id: 1, name: 'Grade X', level: 10, description: 'Kelas 10 - Tahun Pertama SMA', emoji: '🌱', color: '#4CAF50' },
  { id: 2, name: 'Grade XI', level: 11, description: 'Kelas 11 - Tahun Kedua SMA', emoji: '🌿', color: '#6C3FE0' },
  { id: 3, name: 'Grade XII', level: 12, description: 'Kelas 12 - Tahun Ketiga SMA', emoji: '🌟', color: '#FFD700' },
]

export const subjects = [
  // Grade 10
  { id: 1, grade_id: 1, name: 'Mathematics', icon: '➕', color: '#FF6B35', description: 'Aljabar, Geometri, Trigonometri', topic_count: 3 },
  { id: 2, grade_id: 1, name: 'Bahasa Indonesia', icon: '📚', color: '#4CAF50', description: 'Teks, Sastra, dan Kebahasaan', topic_count: 2 },
  { id: 3, grade_id: 1, name: 'Informatics', icon: '💻', color: '#00E5FF', description: 'Algoritma, Pemrograman, dan Teknologi', topic_count: 2 },
  { id: 4, grade_id: 1, name: 'English', icon: '🇬🇧', color: '#9B72FF', description: 'Grammar, Reading, dan Vocabulary', topic_count: 2 },
  { id: 5, grade_id: 1, name: 'History', icon: '🏛️', color: '#FF4FA3', description: 'Sejarah Indonesia dan Dunia', topic_count: 2 },
  // Grade 11
  { id: 6, grade_id: 2, name: 'Biology', icon: '🧬', color: '#4CAF50', description: 'Sel, Jaringan, Ekosistem, dan Evolusi', topic_count: 3 },
  { id: 7, grade_id: 2, name: 'Physics', icon: '⚡', color: '#FFD700', description: 'Mekanika, Gelombang, dan Termodinamika', topic_count: 3 },
  { id: 8, grade_id: 2, name: 'Chemistry', icon: '⚗️', color: '#FF6B35', description: 'Ikatan Kimia, Reaksi, dan Mol', topic_count: 2 },
  { id: 9, grade_id: 2, name: 'Mathematics', icon: '➕', color: '#6C3FE0', description: 'Fungsi, Trigonometri, dan Statistika', topic_count: 2 },
  { id: 10, grade_id: 2, name: 'English', icon: '🇬🇧', color: '#00E5FF', description: 'Report Text, Explanation, dan Speaking', topic_count: 2 },
  // Grade 12
  { id: 11, grade_id: 3, name: 'Mathematics', icon: '➕', color: '#FFD700', description: 'Integral, Limit, dan Statistika Lanjut', topic_count: 3 },
  { id: 12, grade_id: 3, name: 'History', icon: '🏛️', color: '#FF4FA3', description: 'Kemerdekaan Indonesia dan Perang Dunia', topic_count: 2 },
  { id: 13, grade_id: 3, name: 'English', icon: '🇬🇧', color: '#9B72FF', description: 'Reading Comprehension, Essay, dan TOEFL', topic_count: 2 },
  { id: 14, grade_id: 3, name: 'Biology', icon: '🧬', color: '#4CAF50', description: 'Genetika, Evolusi, dan Bioteknologi', topic_count: 2 },
  { id: 15, grade_id: 3, name: 'Chemistry', icon: '⚗️', color: '#FF6B35', description: 'Kimia Organik dan Polimer', topic_count: 2 },
]

export const topics = [
  // Grade 10 - Mathematics
  {
    id: 1, subject_id: 1, title: 'Aljabar Dasar',
    description: 'Memahami operasi aljabar, persamaan linear, dan fungsi dasar',
    difficulty: 'Easy', duration_minutes: 20, order: 1, stars: 3,
  },
  {
    id: 2, subject_id: 1, title: 'Persamaan Kuadrat',
    description: 'Menyelesaikan persamaan kuadrat dengan berbagai metode',
    difficulty: 'Medium', duration_minutes: 25, order: 2, stars: 2,
  },
  // Grade 10 - Bahasa Indonesia
  {
    id: 3, subject_id: 2, title: 'Teks Deskripsi',
    description: 'Memahami struktur dan kaidah teks deskripsi',
    difficulty: 'Easy', duration_minutes: 15, order: 1, stars: 3,
  },
  // Grade 10 - Informatics
  {
    id: 4, subject_id: 3, title: 'Algoritma & Flowchart',
    description: 'Memahami konsep algoritma dan representasi flowchart',
    difficulty: 'Easy', duration_minutes: 20, order: 1, stars: 2,
  },
  // Grade 11 - Biology
  {
    id: 5, subject_id: 6, title: 'Sel & Jaringan',
    description: 'Struktur sel prokariotik dan eukariotik, jaringan tumbuhan dan hewan',
    difficulty: 'Medium', duration_minutes: 25, order: 1, stars: 3,
  },
  // Grade 11 - Physics
  {
    id: 6, subject_id: 7, title: 'Kinematika',
    description: 'Gerak lurus beraturan, berubah beraturan, dan gerak parabola',
    difficulty: 'Medium', duration_minutes: 30, order: 1, stars: 2,
  },
  // Grade 11 - Chemistry
  {
    id: 7, subject_id: 8, title: 'Ikatan Kimia',
    description: 'Ikatan ionik, kovalen, kovalen polar, dan logam',
    difficulty: 'Medium', duration_minutes: 25, order: 1, stars: 2,
  },
  // Grade 12 - Mathematics
  {
    id: 8, subject_id: 11, title: 'Integral Dasar',
    description: 'Konsep integral tak tentu, integral tentu, dan aplikasinya',
    difficulty: 'Hard', duration_minutes: 35, order: 1, stars: 1,
  },
  // Grade 12 - History
  {
    id: 9, subject_id: 12, title: 'Proklamasi Kemerdekaan',
    description: 'Peristiwa menjelang dan sesudah proklamasi 17 Agustus 1945',
    difficulty: 'Easy', duration_minutes: 20, order: 1, stars: 3,
  },
  // Grade 12 - English
  {
    id: 10, subject_id: 13, title: 'Reading Comprehension',
    description: 'Strategies for understanding and analyzing English texts',
    difficulty: 'Medium', duration_minutes: 25, order: 1, stars: 2,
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
}

// Helper to get subjects for a grade
export const getSubjectsByGrade = (gradeId) => subjects.filter(s => s.grade_id === gradeId)

// Helper to get topics for a subject
export const getTopicsBySubject = (subjectId) => topics.filter(t => t.subject_id === subjectId)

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
