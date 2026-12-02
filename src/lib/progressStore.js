// Keys: lq_progress_{subjectId} = { [topicId]: { stars, quizScore, completed, unlockedAt } }
// Also: lq_arcade_scores = [{ topicId, gameType, score, date }]

const KEY = (sid) => `lq_progress_${sid}`

export function getProgress(subjectId) {
  try { return JSON.parse(localStorage.getItem(KEY(subjectId)) || '{}') } catch { return {} }
}

export function setLevelProgress(subjectId, topicId, data) {
  const p = getProgress(subjectId)
  p[topicId] = { ...p[topicId], ...data }
  localStorage.setItem(KEY(subjectId), JSON.stringify(p))
}

export function resetSubjectProgress(subjectId) {
  localStorage.removeItem(KEY(subjectId))
}

export function setSubjectProgressUpTo(subjectId, topics, completedCount) {
  const sorted = [...topics].sort((a, b) => (a.order || 0) - (b.order || 0))
  if (completedCount <= 0) {
    localStorage.removeItem(KEY(subjectId))
    return {}
  }
  const existing = getProgress(subjectId)
  const next = {}
  sorted.forEach((t, idx) => {
    if (idx < completedCount) {
      next[t.id] = {
        quizScore: existing[t.id]?.quizScore ?? 80,
        stars: existing[t.id]?.stars ?? 2,
        completed: true,
        completedAt: existing[t.id]?.completedAt || new Date().toISOString(),
      }
    }
  })
  localStorage.setItem(KEY(subjectId), JSON.stringify(next))
  return next
}

export function getLastCompletedLevelIndex(subjectId, topics) {
  const sorted = [...topics].sort((a, b) => (a.order || 0) - (b.order || 0))
  const p = getProgress(subjectId)
  let lastIdx = 0
  for (let i = 0; i < sorted.length; i++) {
    if (p[sorted[i].id]?.completed) {
      lastIdx = i + 1
    } else {
      break
    }
  }
  return lastIdx // 0 = none completed (Level 1 open), 1 = Level 1 completed (Level 2 open), etc.
}

export function isLevelUnlocked(subjectId, topicId, topicOrder, topics) {
  const sorted = [...topics].sort((a, b) => (a.order || 0) - (b.order || 0))
  const idx = sorted.findIndex(t => Number(t.id) === Number(topicId))
  if (idx <= 0) return true // hanya level pertama yang terbuka sejak awal
  const p = getProgress(subjectId)
  // Semua level sebelumnya harus sudah menyelesaikan kuis
  return sorted.slice(0, idx).every(prev => !!(p[prev.id] && p[prev.id].completed))
}

export function getLevelStars(quizScore) {
  if (quizScore >= 90) return 3
  if (quizScore >= 70) return 2
  if (quizScore >= 50) return 1
  return 0
}

export function getArcadeScores() {
  try { return JSON.parse(localStorage.getItem('lq_arcade_scores') || '[]') } catch { return [] }
}

export function saveArcadeScore(topicId, gameType, score) {
  const scores = getArcadeScores()
  scores.unshift({ topicId, gameType, score, date: new Date().toISOString() })
  localStorage.setItem('lq_arcade_scores', JSON.stringify(scores.slice(0, 100)))
}
