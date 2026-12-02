import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import { useGame } from '../store/GameContext'
import { getGrades } from '../lib/dataStore'

const gradeConfig = {
  1: {
    emoji: '🌱',
    color: 'from-green-600/40 to-emerald-800/40',
    border: 'border-green-500/40',
    glow: 'shadow-[0_0_30px_rgba(74,222,128,0.3)]',
    hoverBorder: 'hover:border-green-400/70',
    topics: ['Aljabar', 'Teks Deskripsi', 'Algoritma', 'Grammar'],
    badge: 'Pemula',
    badgeColor: 'bg-green-500/20 text-green-400',
  },
  2: {
    emoji: '🌿',
    color: 'from-purple-600/40 to-indigo-800/40',
    border: 'border-purple-500/40',
    glow: 'shadow-[0_0_30px_rgba(147,51,234,0.3)]',
    hoverBorder: 'hover:border-purple-400/70',
    topics: ['Sel & Jaringan', 'Kinematika', 'Ikatan Kimia', 'Fungsi'],
    badge: 'Menengah',
    badgeColor: 'bg-purple-500/20 text-purple-400',
  },
  3: {
    emoji: '🌟',
    color: 'from-amber-600/40 to-orange-800/40',
    border: 'border-amber-500/40',
    glow: 'shadow-[0_0_30px_rgba(245,158,11,0.3)]',
    hoverBorder: 'hover:border-amber-400/70',
    topics: ['Integral', 'Proklamasi', 'Reading', 'Kimia Organik'],
    badge: 'Mahir',
    badgeColor: 'bg-amber-500/20 text-amber-400',
  },
}

export default function GradeSelect() {
  const navigate = useNavigate()
  const { dispatch } = useGame()
  const grades = getGrades()

  const handleSelect = (grade) => {
    dispatch({ type: 'SET_GRADE', payload: grade })
    navigate('/subject')
  }

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 font-body text-sm mb-6 transition-colors"
            >
              <Home size={16} /> Back to Home
            </button>
            <h1 className="font-pixel text-quest-gold text-lg sm:text-2xl mb-3 text-pixel-shadow">
              Choose Your Grade
            </h1>
            <p className="font-body text-white/60 text-sm">
              Pilih kelas kamu untuk memulai petualangan belajar!
            </p>
          </motion.div>

          {/* Grade cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {grades.map((grade, idx) => {
              const cfg = gradeConfig[grade.id]
              return (
                <motion.div
                  key={grade.id}
                  id={`grade-card-${grade.level}`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15, type: 'spring', stiffness: 150 }}
                  whileHover={{ scale: 1.04, y: -8 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelect(grade)}
                  className={`cursor-pointer rounded-2xl border-2 ${cfg.border} ${cfg.hoverBorder}
                    bg-gradient-to-br ${cfg.color} backdrop-blur-md p-6
                    transition-all duration-300 hover:${cfg.glow} group`}
                >
                  {/* Emoji + badge */}
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: idx * 0.5 }}
                      className="text-5xl"
                    >
                      {cfg.emoji}
                    </motion.div>
                    <span className={`text-xs font-bold font-body px-2 py-1 rounded-full ${cfg.badgeColor}`}>
                      {cfg.badge}
                    </span>
                  </div>

                  {/* Grade name */}
                  <h2 className="font-pixel text-white text-sm mb-1">{grade.name}</h2>
                  <p className="font-body text-white/50 text-xs mb-4">{grade.description}</p>

                  {/* Topic preview */}
                  <div className="space-y-1 mb-5">
                    {cfg.topics.map(t => (
                      <div key={t} className="flex items-center gap-2 text-xs font-body text-white/60">
                        <span className="text-quest-gold">▶</span> {t}
                      </div>
                    ))}
                    <div className="text-xs font-body text-white/40 italic">... dan lainnya</div>
                  </div>

                  {/* CTA */}
                  <div className="mt-auto">
                    <div className="w-full py-2 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors text-center">
                      <span className="font-pixel text-white text-xs">START →</span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Quest path visual */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 text-center"
          >
            <p className="font-body text-white/30 text-xs">
              🗺️ Grade X → XI → XII · Tingkat Kesulitan Meningkat
            </p>
          </motion.div>
        </div>
      </div>
    </GameLayout>
  )
}
