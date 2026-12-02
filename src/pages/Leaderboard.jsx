import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Medal, RotateCcw, Home } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import Button from '../components/ui/Button'
import { useGame } from '../store/GameContext'
import { fetchLeaderboard } from '../lib/supabase'
import { getLeaderboard, getGrades, getSubjects } from '../lib/dataStore'

const medalConfig = {
  0: { icon: '🥇', color: '#FFD700', textColor: 'text-quest-gold' },
  1: { icon: '🥈', color: '#C0C0C0', textColor: 'text-gray-300' },
  2: { icon: '🥉', color: '#CD7F32', textColor: 'text-amber-600' },
}

export default function Leaderboard() {
  const navigate = useNavigate()
  const { state } = useGame()
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterTab, setFilterTab] = useState('topic') // topic | subject | grade

  useEffect(() => {
    loadLeaderboard()
  }, [filterTab])

  const loadLeaderboard = async () => {
    setLoading(true)
    const filters = {}
    if (filterTab === 'topic' && state.selectedTopic) filters.topic_id = state.selectedTopic.id
    else if (filterTab === 'subject' && state.selectedSubject) filters.subject_id = state.selectedSubject.id
    else if (filterTab === 'grade' && state.selectedGrade) filters.grade_id = state.selectedGrade.id

    const { data, error } = await fetchLeaderboard(filters)

    if (data && data.length > 0) {
      setEntries(data)
    } else {
      // Local fallback + current entry
      let local = [...getLeaderboard()]
      if (filterTab === 'topic' && state.selectedTopic) {
        const byTopic = local.filter(e => Number(e.topic_id) === Number(state.selectedTopic.id))
        if (byTopic.length > 0) local = byTopic
      } else if (filterTab === 'subject' && state.selectedSubject) {
        const bySubj = local.filter(e => Number(e.subject_id) === Number(state.selectedSubject.id))
        if (bySubj.length > 0) local = bySubj
      } else if (filterTab === 'grade' && state.selectedGrade) {
        const byGrade = local.filter(e => Number(e.grade_id) === Number(state.selectedGrade.id))
        if (byGrade.length > 0) local = byGrade
      }
      local = local
        .sort((a, b) => b.total_score - a.total_score)
        .slice(0, 20)
      setEntries(local)
    }
    setLoading(false)
  }

  const currentNickname = state.nickname
  const grades = getGrades()
  const subjects = getSubjects()

  const getSubjectName = (id) => subjects.find(s => s.id === id)?.name || '-'
  const getGradeName = (id) => grades.find(g => g.id === id)?.name || '-'

  const tabs = [
    { key: 'topic', label: '📋 Topik Ini' },
    { key: 'subject', label: '📚 Mapel Ini' },
    { key: 'grade', label: '🎓 Kelas Ini' },
  ]

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <div className="text-5xl mb-3">🏆</div>
            <h1 className="font-pixel text-quest-gold text-lg sm:text-xl mb-2 text-pixel-shadow">Leaderboard</h1>
            <p className="font-body text-white/50 text-sm">
              {state.selectedTopic?.title} · {state.selectedSubject?.name}
            </p>
            {currentNickname && (
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-quest-gold/20 border border-quest-gold/40">
                <span className="text-quest-gold text-xs font-pixel">YOU: {currentNickname}</span>
              </div>
            )}
          </motion.div>

          {/* Filter tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
            {tabs.map(tab => (
              <button
                key={tab.key}
                id={`lb-tab-${tab.key}`}
                onClick={() => setFilterTab(tab.key)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl font-body text-xs font-semibold transition-all duration-200
                  ${filterTab === tab.key
                    ? 'bg-quest-purple/40 border border-quest-purple text-white'
                    : 'bg-white/5 border border-white/10 text-white/50 hover:border-white/30'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Top 3 podium */}
          {entries.length >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 mb-6 border border-quest-gold/20"
            >
              <div className="flex items-end justify-center gap-4">
                {/* 2nd place */}
                <div className="text-center flex-1">
                  <div className="text-3xl mb-1">🥈</div>
                  <div className="font-body text-xs font-bold text-gray-300 truncate">{entries[1]?.nickname}</div>
                  <div className="font-pixel text-gray-300 text-sm mt-1">{entries[1]?.total_score}</div>
                  <div className="mt-2 h-16 bg-gray-500/20 rounded-t-xl border border-gray-500/30" />
                </div>
                {/* 1st place */}
                <div className="text-center flex-1">
                  <div className="text-4xl mb-1">🥇</div>
                  <div className="font-body text-xs font-bold text-quest-gold truncate">{entries[0]?.nickname}</div>
                  <div className="font-pixel text-quest-gold text-sm mt-1">{entries[0]?.total_score}</div>
                  <div className="mt-2 h-24 bg-quest-gold/20 rounded-t-xl border border-quest-gold/40" />
                </div>
                {/* 3rd place */}
                <div className="text-center flex-1">
                  <div className="text-3xl mb-1">🥉</div>
                  <div className="font-body text-xs font-bold text-amber-600 truncate">{entries[2]?.nickname}</div>
                  <div className="font-pixel text-amber-600 text-sm mt-1">{entries[2]?.total_score}</div>
                  <div className="mt-2 h-10 bg-amber-800/20 rounded-t-xl border border-amber-800/30" />
                </div>
              </div>
            </motion.div>
          )}

          {/* Full ranking */}
          <div className="space-y-2 mb-8">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="glass-card p-4 animate-pulse">
                  <div className="h-4 bg-white/10 rounded w-3/4" />
                </div>
              ))
            ) : entries.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <div className="text-4xl mb-3">📭</div>
                <p className="font-body text-white/50">Belum ada skor untuk topik ini.</p>
                <p className="font-body text-white/30 text-sm mt-1">Jadilah yang pertama!</p>
              </div>
            ) : (
              entries.map((entry, rank) => {
                const medal = medalConfig[rank]
                const isYou = entry.nickname === currentNickname
                return (
                  <motion.div
                    key={entry.id || rank}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: rank * 0.05 }}
                    className={`leaderboard-row ${isYou ? 'border border-quest-gold/50 bg-quest-gold/10' : ''}`}
                  >
                    {/* Rank */}
                    <div className={`w-8 text-center font-pixel text-sm flex-shrink-0 ${rank < 3 ? 'text-xl' : 'text-white/40'}`}>
                      {medal ? medal.icon : rank + 1}
                    </div>

                    {/* Nickname */}
                    <div className="flex-1 min-w-0">
                      <div className={`font-body font-bold text-sm truncate ${isYou ? 'text-quest-gold' : 'text-white'}`}>
                        {entry.nickname}
                        {isYou && <span className="ml-2 text-xs opacity-70">(Kamu)</span>}
                      </div>
                      <div className="font-body text-white/40 text-xs">
                        {getSubjectName(entry.subject_id)}
                      </div>
                    </div>

                    {/* Scores */}
                    <div className="text-right flex-shrink-0">
                      <div className={`font-pixel text-sm ${rank === 0 ? 'text-quest-gold' : rank === 1 ? 'text-gray-300' : rank === 2 ? 'text-amber-600' : 'text-white'}`}>
                        {entry.total_score}
                      </div>
                      <div className="text-xs font-body text-white/30">
                        Q:{entry.quiz_score} G:{entry.game_score}
                      </div>
                    </div>
                  </motion.div>
                )
              })
            )}
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button variant="secondary" onClick={() => navigate('/topic')} className="w-full" icon={<RotateCcw size={16} />}>
              Topik Lain
            </Button>
            <Button variant="ghost" onClick={() => navigate('/')} className="w-full" icon={<Home size={16} />}>
              Kembali ke Home
            </Button>
          </div>
        </div>
      </div>
    </GameLayout>
  )
}
