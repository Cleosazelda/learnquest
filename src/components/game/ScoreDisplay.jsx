import { motion } from 'framer-motion'

export default function ScoreDisplay({ quizScore = 0, gameScore = 0 }) {
  const total = quizScore + gameScore
  const grade = total >= 180 ? 'S' : total >= 150 ? 'A' : total >= 120 ? 'B' : total >= 90 ? 'C' : 'D'
  const gradeColors = { S: '#FFD700', A: '#4CAF50', B: '#00E5FF', C: '#FF6B35', D: '#FF4757' }

  return (
    <div className="glass-card p-6 text-center">
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[{ label: 'Quiz', score: quizScore, icon: '📝', max: 100 }, { label: 'Game', score: gameScore, icon: '🎮', max: 100 }, { label: 'Total', score: total, icon: '⭐', max: 200 }].map(item => (
          <motion.div key={item.label} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="text-center">
            <div className="text-2xl mb-1">{item.icon}</div>
            <div className="font-pixel text-2xl text-quest-gold">{item.score}</div>
            <div className="text-xs text-white/50 font-body">/{item.max}</div>
            <div className="text-xs text-white/70 font-body mt-1">{item.label}</div>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.5 }}
        className="text-6xl font-pixel mb-2"
        style={{ color: gradeColors[grade], textShadow: `0 0 20px ${gradeColors[grade]}` }}
      >
        {grade}
      </motion.div>
      <p className="text-white/60 font-body text-sm">
        {grade === 'S' ? '🏆 Perfect! Luar Biasa!' : grade === 'A' ? '🌟 Excellent!' : grade === 'B' ? '👍 Good Job!' : grade === 'C' ? '💪 Keep Going!' : '📖 Belajar Lagi, ya!'}
      </p>
    </div>
  )
}
