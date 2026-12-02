import { motion } from 'framer-motion'

export default function ScoreDisplay({ quizScore = 0 }) {
  const grade = quizScore >= 90 ? 'S' : quizScore >= 80 ? 'A' : quizScore >= 70 ? 'B' : quizScore >= 50 ? 'C' : 'D'
  const gradeColors = { S: '#FFD700', A: '#4CAF50', B: '#00E5FF', C: '#FF6B35', D: '#FF4757' }

  return (
    <div className="glass-card p-6 text-center">
      <div className="mb-4">
        <div className="text-3xl mb-1">📝</div>
        <div className="font-pixel text-4xl text-quest-gold">{quizScore}</div>
        <div className="text-xs text-white/50 font-body mt-1">/ 100 · Skor Kuis</div>
      </div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.3 }}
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
