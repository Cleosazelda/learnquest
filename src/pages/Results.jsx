import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trophy, RotateCcw, ChevronRight } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import ScoreDisplay from '../components/game/ScoreDisplay'
import StarRating from '../components/game/StarRating'
import Button from '../components/ui/Button'
import { useGame } from '../store/GameContext'

const achievements = [
  { min: 180, icon: '👑', title: 'Perfect Scholar!', desc: 'Luar biasa! Kamu menguasai topik ini sepenuhnya!', color: '#FFD700' },
  { min: 150, icon: '🏆', title: 'Top Performer!', desc: 'Kerja bagus! Kamu hampir sempurna!', color: '#4CAF50' },
  { min: 120, icon: '🌟', title: 'Rising Star!', desc: 'Bagus! Terus tingkatkan kemampuanmu!', color: '#00E5FF' },
  { min: 90, icon: '📚', title: 'Knowledge Seeker', desc: 'Sudah bagus! Coba lagi untuk nilai lebih tinggi.', color: '#FF6B35' },
  { min: 0, icon: '💪', title: 'Keep Learning!', desc: 'Jangan menyerah! Baca materi lagi dan coba lagi.', color: '#FF4757' },
]

export default function Results() {
  const navigate = useNavigate()
  const { state } = useGame()

  const quizScore = state.quizScore || 0
  const gameScore = state.gameScore || 0
  const total = quizScore + gameScore

  const achievement = achievements.find(a => total >= a.min) || achievements[achievements.length - 1]

  return (
    <GameLayout>
      <div className="min-h-screen flex items-center justify-center px-4 py-8">
        <div className="max-w-lg w-full">
          {/* Confetti-like background animation */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  backgroundColor: ['#FFD700', '#6C3FE0', '#00E5FF', '#FF4FA3', '#4CAF50'][i % 5],
                }}
                initial={{ top: '-10%', opacity: 1 }}
                animate={{ top: '110%', opacity: [1, 1, 0] }}
                transition={{ duration: 2 + Math.random() * 2, delay: Math.random() * 2, repeat: Infinity, ease: 'linear' }}
              />
            ))}
          </div>

          <div className="relative z-10">
            {/* Achievement banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="glass-card p-6 text-center mb-6 border border-opacity-40"
              style={{ borderColor: achievement.color + '66' }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-3"
              >
                {achievement.icon}
              </motion.div>
              <h1 className="font-pixel mb-2 text-sm sm:text-base" style={{ color: achievement.color }}>
                {achievement.title}
              </h1>
              <p className="font-body text-white/60 text-sm">{achievement.desc}</p>
            </motion.div>

            {/* Score display */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-6"
            >
              <ScoreDisplay quizScore={quizScore} gameScore={gameScore} />
            </motion.div>

            {/* Stars */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center mb-6"
            >
              <div className="font-body text-white/50 text-xs mb-2">Rating</div>
              <div className="flex justify-center">
                <StarRating score={total} maxScore={200} />
              </div>
            </motion.div>

            {/* Topic info */}
            <div className="glass-card p-4 mb-6 text-center">
              <div className="font-body text-white/40 text-xs mb-1">Topik yang diselesaikan</div>
              <div className="font-pixel text-white text-xs">{state.selectedTopic?.title}</div>
              <div className="font-body text-white/40 text-xs mt-1">
                {state.selectedSubject?.name} · {state.selectedGrade?.name}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                variant="primary"
                onClick={() => navigate('/nickname')}
                className="w-full"
                size="lg"
                icon={<Trophy size={18} />}
              >
                Submit ke Leaderboard!
              </Button>
              <Button
                variant="ghost"
                onClick={() => navigate('/topic')}
                className="w-full"
                icon={<RotateCcw size={16} />}
              >
                Coba Topik Lain
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="w-full"
                icon={<ChevronRight size={16} />}
              >
                Kembali ke Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    </GameLayout>
  )
}
