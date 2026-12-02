import {
  grades as seedGrades,
  subjects as seedSubjects,
  topics as seedTopics,
  materials as seedMaterials,
  questions as seedQuestions,
  miniGameContent as seedMiniGameContent,
  leaderboardSample as seedLeaderboard,
} from './seedData'

const DATA_VERSION = 'v3'
const VERSION_KEY = 'lq_data_version'

const KEYS = {
  grades: 'lq_data_grades',
  subjects: 'lq_data_subjects',
  topics: 'lq_data_topics',
  materials: 'lq_data_materials',
  questions: 'lq_data_questions',
  games: 'lq_data_games',
  leaderboard: 'lq_data_leaderboard',
}

// Migrate old v1 localStorage data to v2 (3 subjects: Matematika, B. Indonesia, B. Inggris)
function ensureDataVersion() {
  try {
    if (localStorage.getItem(VERSION_KEY) !== DATA_VERSION) {
      Object.values(KEYS).forEach(k => localStorage.removeItem(k))
      localStorage.setItem(VERSION_KEY, DATA_VERSION)
    }
  } catch {
    // ignore storage errors
  }
}

ensureDataVersion()

function readStore(key, buildDefault) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch (e) {
    console.warn(`Failed to read ${key} from localStorage:`, e)
  }
  const initial = typeof buildDefault === 'function' ? buildDefault() : buildDefault
  try {
    localStorage.setItem(key, JSON.stringify(initial))
  } catch (e) {
    console.warn(`Failed to seed ${key} in localStorage:`, e)
  }
  return initial
}

function writeStore(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.warn(`Failed to write ${key} to localStorage:`, e)
  }
  return data
}

const activeSubjectIds = new Set(seedSubjects.map(s => s.id))
const activeTopicIds = new Set(
  seedTopics.filter(t => activeSubjectIds.has(t.subject_id)).map(t => t.id)
)

function buildDefaultTopics() {
  return seedTopics
    .filter(t => activeSubjectIds.has(t.subject_id))
    .map(t => ({ min_score: 60, published: true, ...t }))
}

// Flatten seed materials object { [topicId]: [...] } -> array with topic_id
function buildDefaultMaterials() {
  const list = []
  Object.entries(seedMaterials).forEach(([topicId, items]) => {
    const tid = Number(topicId)
    if (!activeTopicIds.has(tid)) return
    items.forEach((item, idx) => {
      list.push({
        id: `${tid}_m_${item.id || idx + 1}`,
        topic_id: tid,
        type: item.type || 'intro',
        content_type: 'text', // 'text' | 'ppt'
        title: item.title || '',
        order: item.order ?? idx + 1,
        content: item.content || '',
      })
    })
  })
  return list
}

// Flatten seed questions object { [topicId]: [...] } -> array with topic_id
function buildDefaultQuestions() {
  const list = []
  Object.entries(seedQuestions).forEach(([topicId, items]) => {
    const tid = Number(topicId)
    if (!activeTopicIds.has(tid)) return
    items.forEach((q, idx) => {
      const qText = q.question_text || q.question || ''
      list.push({
        ...q,
        id: `${tid}_q_${q.id || idx + 1}`,
        topic_id: tid,
        question: qText,
        question_text: qText,
        order: q.order ?? idx + 1,
        correct_answer: q.type === 'multiple_choice'
          ? String(q.correct_index ?? 0)
          : JSON.stringify(q.correct_pairs || {}),
        options_json: q.options ? JSON.stringify(q.options) : '[]',
      })
    })
  })
  return list
}

// Flatten seed miniGameContent object { [topicId]: { wordCatch, memoryMatch, trivia } } -> array
function buildDefaultGames() {
  const list = []
  let idCounter = 1
  Object.entries(seedMiniGameContent).forEach(([topicId, content]) => {
    const tid = Number(topicId)
    if (!activeTopicIds.has(tid)) return
    const topic = seedTopics.find(t => t.id === tid)
    const topicTitle = topic ? topic.title : `Topik ${tid}`

    if (content.wordCatch) {
      const count = (content.wordCatch.correctWords?.length || 0) + (content.wordCatch.incorrectWords?.length || 0)
      list.push({
        id: idCounter++,
        topic_id: tid,
        game_type: 'wordCatch',
        name: `Word Catch - ${topicTitle}`,
        items_count: count,
        published: true,
        content: JSON.stringify(content.wordCatch, null, 2),
      })
    }
    if (content.memoryMatch) {
      const count = content.memoryMatch.pairs?.length || 0
      list.push({
        id: idCounter++,
        topic_id: tid,
        game_type: 'memoryMatch',
        name: `Memory Match - ${topicTitle}`,
        items_count: count,
        published: true,
        content: JSON.stringify(content.memoryMatch, null, 2),
      })
    }
    if (content.trivia) {
      const count = Array.isArray(content.trivia) ? content.trivia.length : 0
      list.push({
        id: idCounter++,
        topic_id: tid,
        game_type: 'trivia',
        name: `Trivia Arcade - ${topicTitle}`,
        items_count: count,
        published: true,
        content: JSON.stringify(content.trivia, null, 2),
      })
    }
  })
  return list
}

// --- Grades ---
export const getGrades = () => readStore(KEYS.grades, () => seedGrades)
export const saveGrades = (items) => writeStore(KEYS.grades, items)

// --- Subjects ---
export const getSubjects = () => readStore(KEYS.subjects, () => seedSubjects)
export const saveSubjects = (items) => writeStore(KEYS.subjects, items)
export const getSubjectsByGrade = (gradeId) =>
  getSubjects().filter(s => Number(s.grade_id) === Number(gradeId))

// --- Topics / Levels ---
export const getTopics = () => readStore(KEYS.topics, buildDefaultTopics)
export const saveTopics = (items) => writeStore(KEYS.topics, items)
export const getTopicsBySubject = (subjectId) =>
  getTopics()
    .filter(t => Number(t.subject_id) === Number(subjectId))
    .sort((a, b) => (a.order || 0) - (b.order || 0))
export const getPublishedTopics = (subjectId) =>
  getTopics()
    .filter(t => Number(t.subject_id) === Number(subjectId) && t.published !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0))

export const deleteTopicCascade = (topicId) => {
  const tid = Number(topicId)
  const nextTopics = saveTopics(getTopics().filter(t => Number(t.id) !== tid))
  saveMaterials(getMaterials().filter(m => Number(m.topic_id) !== tid))
  saveQuestions(getQuestions().filter(q => Number(q.topic_id) !== tid))
  saveGames(getGames().filter(g => Number(g.topic_id) !== tid))
  return nextTopics
}

// --- Materials ---
export const getMaterials = () => {
  const raw = readStore(KEYS.materials, buildDefaultMaterials)
  const seen = new Set()
  return raw.map((m, idx) => {
    let uid = String(m.id ?? `${m.topic_id}_m_${idx + 1}`)
    if (seen.has(uid)) uid = `${m.topic_id}_m_${uid}_${idx}`
    seen.add(uid)
    return { ...m, id: uid }
  })
}
export const saveMaterials = (items) => writeStore(KEYS.materials, items)
export const getMaterialsByTopic = (topicId) =>
  getMaterials()
    .filter(m => Number(m.topic_id) === Number(topicId))
    .sort((a, b) => (a.order || 0) - (b.order || 0))
export const hasMaterialsForTopic = (topicId) => getMaterialsByTopic(topicId).length > 0

// --- Questions ---
export const getQuestions = () => {
  const raw = readStore(KEYS.questions, buildDefaultQuestions)
  const seen = new Set()
  return raw.map((q, idx) => {
    const qText = q.question_text || q.question || ''
    let uid = String(q.id ?? `${q.topic_id}_q_${idx + 1}`)
    if (seen.has(uid)) uid = `${q.topic_id}_q_${uid}_${idx}`
    seen.add(uid)
    return { ...q, id: uid, question: qText, question_text: qText }
  })
}
export const saveQuestions = (items) => writeStore(KEYS.questions, items)
export const hasQuestionsForTopic = (topicId) =>
  getQuestions().some(q => Number(q.topic_id) === Number(topicId))

function normalizeQuestion(q) {
  let options = q.options
  if (!Array.isArray(options)) {
    try {
      options = JSON.parse(q.options_json || q.options || '[]')
    } catch {
      options = []
    }
  }
  const correctIndex = q.correct_index !== undefined
    ? Number(q.correct_index)
    : Number(q.correct_answer ?? 0)

  let correctPairs = q.correct_pairs
  if (!correctPairs && q.type === 'drag_drop') {
    try {
      correctPairs = JSON.parse(q.correct_answer || '{}')
    } catch {
      correctPairs = {}
    }
  }

  return {
    ...q,
    options,
    correct_index: correctIndex,
    correct_pairs: correctPairs || {},
  }
}

export const getQuestionsByTopic = (topicId) => {
  const qs = getQuestions()
    .filter(q => Number(q.topic_id) === Number(topicId))
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .map(normalizeQuestion)
  return qs.map(({ correct_index, correct_pairs, correct_answer, ...rest }) => rest)
}

export const validateAnswers = (topicId, userAnswers) => {
  const qs = getQuestions()
    .filter(q => Number(q.topic_id) === Number(topicId))
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .map(normalizeQuestion)

  if (qs.length === 0) {
    return { score: 0, results: [], total: 0, correct: 0 }
  }

  let correct = 0
  const results = qs.map((q, idx) => {
    const userAnswer = userAnswers[idx]
    let isCorrect = false
    let userAnswerText = '-'
    let correctAnswerText = '-'

    if (q.type === 'multiple_choice' || q.type === 'listen_choose') {
      isCorrect = Number(userAnswer) === Number(q.correct_index)
      userAnswerText = userAnswer !== undefined && userAnswer !== null ? (q.options?.[Number(userAnswer)] || '-') : 'Tidak dijawab'
      correctAnswerText = q.options?.[Number(q.correct_index)] || '-'
    } else if (q.type === 'drag_drop') {
      if (userAnswer && typeof userAnswer === 'object') {
        const entries = Object.entries(q.correct_pairs || {})
        isCorrect = entries.length > 0 && entries.every(
          ([item, target]) => String(userAnswer[item]) === String(target)
        )
        userAnswerText = Object.entries(userAnswer)
          .map(([iIdx, tIdx]) => `${q.items?.[iIdx] || iIdx} → ${q.targets?.[tIdx] || tIdx}`)
          .join(', ') || '-'
      }
      correctAnswerText = Object.entries(q.correct_pairs || {})
        .map(([iIdx, tIdx]) => `${q.items?.[iIdx] || iIdx} → ${q.targets?.[tIdx] || tIdx}`)
        .join(', ') || '-'
    }
    if (isCorrect) correct++
    return {
      questionId: q.id,
      questionText: q.question_text || q.question || '',
      isCorrect,
      userAnswerText,
      correctAnswerText,
      explanation: q.explanation || '',
      correctAnswer: q.type === 'drag_drop' ? q.correct_pairs : q.correct_index,
    }
  })
  const score = Math.round((correct / qs.length) * 100)
  return { score, results, total: qs.length, correct }
}

// --- Mini Games ---
export const getGames = () => readStore(KEYS.games, buildDefaultGames)
export const saveGames = (items) => writeStore(KEYS.games, items)

export const getPublishedGamesByTopic = (topicId) =>
  getGames().filter(g => Number(g.topic_id) === Number(topicId) && g.published !== false)

export const hasGamesForTopic = (topicId) => getPublishedGamesByTopic(topicId).length > 0

export const getAvailableGameTypesForTopic = (topicId) =>
  getPublishedGamesByTopic(topicId).map(g => g.game_type)

export const getMiniGameContent = (topicId) => {
  const tid = Number(topicId)
  const games = getPublishedGamesByTopic(tid)
  if (games.length === 0) return null

  const result = {}
  games.forEach(g => {
    if (!g.content) return
    try {
      const parsed = typeof g.content === 'string' ? JSON.parse(g.content) : g.content
      if (g.game_type === 'wordCatch') result.wordCatch = parsed
      else if (g.game_type === 'memoryMatch') result.memoryMatch = parsed
      else if (g.game_type === 'trivia') result.trivia = parsed
    } catch {
      // ignore invalid JSON
    }
  })

  return Object.keys(result).length > 0 ? result : null
}

// --- Leaderboard (kept for backwards compatibility, unused in touchscreen mode) ---
export const getLeaderboard = () => readStore(KEYS.leaderboard, () => seedLeaderboard)
export const saveLeaderboard = (items) => writeStore(KEYS.leaderboard, items)
export const addLeaderboardEntry = (entry) => {
  const current = getLeaderboard()
  const newEntry = {
    id: entry.id || Date.now(),
    created_at: entry.created_at || new Date().toISOString(),
    ...entry,
  }
  const updated = [newEntry, ...current]
  saveLeaderboard(updated)
  return newEntry
}

export const resetAllData = () => {
  Object.values(KEYS).forEach(k => localStorage.removeItem(k))
  localStorage.setItem(VERSION_KEY, DATA_VERSION)
}
