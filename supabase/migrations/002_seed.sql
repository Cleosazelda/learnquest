-- LearnQuest Seed Data
-- Run AFTER 001_init.sql
-- Provides example content for Grade 10, 11, 12

-- ============================================================
-- GRADES
-- ============================================================
insert into grades (name, level, description, emoji, color) values
  ('Grade X',   10, 'Kelas 10 - Tahun Pertama SMA',  '🌱', '#4CAF50'),
  ('Grade XI',  11, 'Kelas 11 - Tahun Kedua SMA',    '🌿', '#6C3FE0'),
  ('Grade XII', 12, 'Kelas 12 - Tahun Ketiga SMA',   '🌟', '#FFD700');

-- ============================================================
-- SUBJECTS
-- ============================================================
insert into subjects (grade_id, name, icon, color, description, topic_count) values
  -- Grade 10
  (1, 'Mathematics',    '➕', '#FF6B35', 'Aljabar, Geometri, Trigonometri', 3),
  (1, 'Bahasa Indonesia','📚', '#4CAF50', 'Teks, Sastra, dan Kebahasaan', 2),
  (1, 'Informatics',    '💻', '#00E5FF', 'Algoritma, Pemrograman, Teknologi', 2),
  (1, 'English',        '🇬🇧', '#9B72FF', 'Grammar, Reading, Vocabulary', 2),
  (1, 'History',        '🏛️', '#FF4FA3', 'Sejarah Indonesia dan Dunia', 2),
  -- Grade 11
  (2, 'Biology',        '🧬', '#4CAF50', 'Sel, Jaringan, Ekosistem, Evolusi', 3),
  (2, 'Physics',        '⚡', '#FFD700', 'Mekanika, Gelombang, Termodinamika', 3),
  (2, 'Chemistry',      '⚗️', '#FF6B35', 'Ikatan Kimia, Reaksi, Mol', 2),
  (2, 'Mathematics',    '➕', '#6C3FE0', 'Fungsi, Trigonometri, Statistika', 2),
  (2, 'English',        '🇬🇧', '#00E5FF', 'Report Text, Explanation, Speaking', 2),
  -- Grade 12
  (3, 'Mathematics',    '➕', '#FFD700', 'Integral, Limit, Statistika Lanjut', 3),
  (3, 'History',        '🏛️', '#FF4FA3', 'Kemerdekaan Indonesia, Perang Dunia', 2),
  (3, 'English',        '🇬🇧', '#9B72FF', 'Reading Comprehension, Essay, TOEFL', 2),
  (3, 'Biology',        '🧬', '#4CAF50', 'Genetika, Evolusi, Bioteknologi', 2),
  (3, 'Chemistry',      '⚗️', '#FF6B35', 'Kimia Organik dan Polimer', 2);

-- ============================================================
-- TOPICS (sample: 1 per key subject)
-- ============================================================
insert into topics (subject_id, title, description, difficulty, duration_minutes, "order") values
  -- Grade 10 Math
  (1, 'Aljabar Dasar', 'Memahami operasi aljabar, persamaan linear, dan fungsi dasar', 'Easy', 20, 1),
  (1, 'Persamaan Kuadrat', 'Menyelesaikan persamaan kuadrat dengan berbagai metode', 'Medium', 25, 2),
  -- Grade 11 Biology
  (6, 'Sel & Jaringan', 'Struktur sel prokariotik dan eukariotik, jaringan tumbuhan dan hewan', 'Medium', 25, 1),
  -- Grade 11 Physics
  (7, 'Kinematika', 'Gerak lurus beraturan, berubah beraturan, dan gerak parabola', 'Medium', 30, 1),
  -- Grade 12 Math
  (11, 'Integral Dasar', 'Konsep integral tak tentu, tentu, dan aplikasinya', 'Hard', 35, 1),
  -- Grade 12 History
  (12, 'Proklamasi Kemerdekaan', 'Peristiwa menjelang dan sesudah proklamasi 17 Agustus 1945', 'Easy', 20, 1),
  -- Grade 12 English
  (13, 'Reading Comprehension', 'Strategies for understanding and analyzing English texts', 'Medium', 25, 1);

-- ============================================================
-- QUESTIONS (sample for Aljabar Dasar - topic id 1)
-- ============================================================
-- Note: correct_answer index is stored securely, not exposed to client
insert into questions (topic_id, type, question_text, options, correct_answer, explanation, "order") values
  (1, 'multiple_choice', 'Sederhanakan: 4x + 3y - x + 2y',
    '["3x + 5y", "5x + 5y", "3x + y", "5x + y"]', 0,
    '4x - x = 3x, dan 3y + 2y = 5y. Jadi hasilnya 3x + 5y.', 1),
  (1, 'multiple_choice', 'Jika 3x - 6 = 9, maka nilai x adalah...',
    '["3", "5", "1", "7"]', 1,
    '3x = 9 + 6 = 15, maka x = 15/3 = 5.', 2),
  (1, 'multiple_choice', 'Manakah yang merupakan contoh variabel dalam aljabar?',
    '["7", "x", "3.14", "100"]', 1,
    'Variabel adalah simbol (biasanya huruf) yang mewakili nilai tidak diketahui, seperti x.', 3),
  (1, 'multiple_choice', 'Hasil dari 2(3x - 4) adalah...',
    '["6x - 8", "6x - 4", "5x - 8", "6x + 8"]', 0,
    'Gunakan sifat distributif: 2 × 3x = 6x dan 2 × (-4) = -8. Jadi 6x - 8.', 5);

-- ============================================================
-- LEADERBOARD (sample entries)
-- ============================================================
insert into leaderboard (nickname, grade_id, subject_id, topic_id, quiz_score, game_score) values
  ('BintangSenja',  1, 1, 1, 95, 88),
  ('AlphaWolf99',   1, 1, 1, 90, 92),
  ('PelajarHebat',  1, 1, 1, 85, 90),
  ('NinjaKalkulus', 1, 1, 1, 80, 85),
  ('CerdasBerkilau',1, 1, 1, 75, 80);
