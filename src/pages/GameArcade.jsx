import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, Gamepad2, Zap, Star, Trophy } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import { useGame } from '../store/GameContext'
import { getGrades, getSubjectsByGrade, getPublishedTopics, getMiniGameContent } from '../lib/dataStore'
import { getArcadeScores } from '../lib/progressStore'

const GAME_TYPES = [
  { type: 'wordCatch', label: 'Word Catch', icon: '🎯', color: '#FF6B35', desc: 'Tangkap kata yang benar!' },
  { type: 'memoryMatch', label: 'Memory Match', icon: '🧠', color: '#6C3FE0', desc: 'Cocokkan pasangan kartu!' },
  { type: 'trivia', label: 'Trivia Arcade', icon: '⚡', color: '#FFD700', desc: 'Jawab pertanyaan dengan cepat!' },
]

export default function GameArcade() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()
  const grades = getGrades()
  const [step, setStep] = useState('grade') // 'grade' | 'subject' | 'game'
  const [selGrade, setSelGrade] = useState(null)
  const [selSubject, setSelSubject] = useState(null)
  const arcadeScores = getArcadeScores()

  const subjects = selGrade ? getSubjectsByGrade(selGrade.id) : []
  const topics = selSubject ? getPublishedTopics(selSubject.id) : []

  const handleGrade = (g) => { setSelGrade(g); setStep('subject') }
  const handleSubject = (s) => { setSelSubject(s); setStep('game') }
  
  const handlePlayGame = (topic, gameType) => {
    dispatch({ type: 'SET_MODE', payload: 'arcade' })
    dispatch({ type: 'SET_GRADE', payload: selGrade })
    dispatch({ type: 'SET_SUBJECT', payload: selSubject })
    dispatch({ type: 'SET_TOPIC', payload: topic })
    dispatch({ type: 'SET_ARCADE_GRADE', payload: selGrade })
    dispatch({ type: 'SET_ARCADE_SUBJECT', payload: selSubject })
    navigate('/minigame', { state: { arcadeGameType: gameType } })
  }

  const back = () => {
    if (step === 'subject') { setStep('grade'); setSelGrade(null) }
    else if (step === 'game') { setStep('subject'); setSelSubject(null) }
    else navigate('/')
  }

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <button onClick={back} className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 font-body text-sm mb-4 transition-colors">
            <ChevronLeft size={16} />
            {step === 'grade' ? 'Home' : step === 'subject' ? selGrade?.name : selSubject?.name}
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-quest-gold/20 flex items-center justify-center">
              <Gamepad2 size={22} className="text-quest-gold" />
            </div>
            <div>
              <h1 className="font-pixel text-quest-gold text-sm text-pixel-shadow">🎮 Game Arcade</h1>
              <p className="font-body text-white/50 text-xs">Main game tanpa perlu quiz dulu!</p>
            </div>
          </div>
        </motion.div>

        {/* STEP: Grade */}
        {step === 'grade' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="font-body text-white/60 text-sm mb-4">Pilih Kelas:</p>
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-8">
              {grades.map((g, i) => (
                <motion.button
                  key={g.id}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
                  whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}
                  onClick={() => handleGrade(g)}
                  className="glass-card border border-white/10 hover:border-white/30 p-4 text-center transition-all hover:shadow-glow"
                >
                  <div className="text-3xl mb-2">{g.emoji}</div>
                  <div className="font-pixel text-white text-xs">{g.level}</div>
                  <div className="font-body text-white/40 text-xs mt-1">SMA</div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP: Subject */}
        {step === 'subject' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="font-body text-white/60 text-sm mb-4">Pilih Mata Pelajaran — {selGrade?.name}:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
              {subjects.map((s, i) => (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 200 }}
                  whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}
                  onClick={() => handleSubject(s)}
                  className="glass-card border border-white/10 hover:border-white/30 p-4 text-center transition-all hover:shadow-glow"
                >
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="font-pixel text-xs mb-1" style={{ color: s.color }}>{s.name}</div>
                  <div className="font-body text-white/40 text-xs">{getPublishedTopics(s.id).length} topik</div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP: Pick game by topic */}
        {step === 'game' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="font-body text-white/60 text-sm mb-4">
              Pilih Topik & Game — {selSubject?.name}:
            </p>

            {topics.length === 0 ? (
              <div className="glass-card p-8 text-center max-w-md mx-auto">
                <div className="text-4xl mb-3">📭</div>
                <p className="font-body text-white/50">Belum ada topik untuk mata pelajaran ini.</p>
              </div>
            ) : (
              <div className="space-y-4 max-w-2xl mx-auto">
                {topics.map((topic, ti) => {
                  const gameContent = getMiniGameContent(topic.id)
                  if (!gameContent) return null
                  return (
                    <motion.div
                      key={topic.id}
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: ti * 0.08 }}
                      className="glass-card border border-white/10 p-4"
                    >
                      <h3 className="font-pixel text-white text-xs mb-3">Level {ti + 1}: {topic.title}</h3>
                      <div className="grid grid-cols-3 gap-2">
                        {GAME_TYPES.filter(gt => !!gameContent[gt.type]).map((gt) => (
                          <motion.button
                            key={gt.type}
                            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                            onClick={() => handlePlayGame(topic, gt.type)}
                            className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all"
                            style={{ background: `${gt.color}15`, borderColor: `${gt.color}40` }}
                          >
                            <span className="text-xl">{gt.icon}</span>
                            <span className="font-body text-xs text-white/70">{gt.label}</span>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </GameLayout>
  )
}
