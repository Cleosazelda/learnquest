import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, BookOpen } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import { useGame } from '../store/GameContext'
import { getSubjectsByGrade, getPublishedTopics } from '../lib/dataStore'

export default function SubjectSelect() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()

  useEffect(() => {
    if (!state.selectedGrade) {
      navigate('/grade')
    }
  }, [state.selectedGrade, navigate])

  if (!state.selectedGrade) return null

  const subjects = getSubjectsByGrade(state.selectedGrade.id)

  const handleSelect = (subject) => {
    dispatch({ type: 'SET_SUBJECT', payload: subject })
    navigate('/levelmap')
  }

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => navigate('/grade')}
              className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 font-body text-sm mb-4 transition-colors"
            >
              <ChevronLeft size={16} /> {state.selectedGrade.name}
            </button>
            <h1 className="font-pixel text-quest-gold text-lg sm:text-xl mb-2 text-pixel-shadow">
              Choose Subject
            </h1>
            <p className="font-body text-white/60 text-sm">
              Pilih mata pelajaran untuk {state.selectedGrade.name}
            </p>
          </motion.div>

          {/* Subject grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {subjects.map((subject, idx) => (
              <motion.div
                key={subject.id}
                id={`subject-card-${subject.id}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.08, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelect(subject)}
                className="cursor-pointer rounded-2xl border border-white/10 hover:border-white/30
                           bg-white/5 backdrop-blur-md p-4 text-center group
                           transition-all duration-300 hover:shadow-glow"
                style={{ '--hover-color': subject.color }}
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                  className="text-4xl mb-3"
                >
                  {subject.icon}
                </motion.div>
                <div
                  className="text-xs font-pixel mb-2 leading-relaxed"
                  style={{ color: subject.color }}
                >
                  {subject.name}
                </div>
                <div className="text-xs font-body text-white/40 mb-3 leading-tight">
                  {subject.description}
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-body text-white/50">
                  <BookOpen size={10} />
                  {getPublishedTopics(subject.id).length} topik
                </div>
              </motion.div>
            ))}
          </div>

          {/* Back button bottom */}
          <div className="mt-10 text-center">
            <button
              onClick={() => navigate('/grade')}
              className="font-body text-white/40 text-sm hover:text-white/70 transition-colors"
            >
              ← Kembali ke Pilih Kelas
            </button>
          </div>
        </div>
      </div>
    </GameLayout>
  )
}
