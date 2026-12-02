import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, Clock, Star, Zap } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import Badge from '../components/ui/Badge'
import { useGame } from '../store/GameContext'
import { getTopicsBySubject } from '../lib/dataStore'

const difficultyIcon = { Easy: '🟢', Medium: '🟡', Hard: '🔴' }

export default function TopicSelect() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()

  useEffect(() => {
    if (!state.selectedSubject) {
      navigate('/subject')
    }
  }, [state.selectedSubject, navigate])

  if (!state.selectedSubject) return null

  const topics = getTopicsBySubject(state.selectedSubject.id)

  const handleSelect = (topic) => {
    dispatch({ type: 'SET_TOPIC', payload: topic })
    navigate('/learn')
  }

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => navigate('/subject')}
              className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 font-body text-sm mb-4 transition-colors"
            >
              <ChevronLeft size={16} /> {state.selectedSubject.name}
            </button>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{state.selectedSubject.icon}</span>
              <div>
                <h1 className="font-pixel text-quest-gold text-lg text-pixel-shadow">
                  Choose Topic
                </h1>
                <p className="font-body text-white/60 text-sm">{state.selectedSubject.description}</p>
              </div>
            </div>
          </motion.div>

          {/* Quest path */}
          {topics.length === 0 && (
            <div className="glass-card p-8 text-center">
              <div className="text-4xl mb-3">📭</div>
              <p className="font-body text-white/50">Belum ada topik tersedia untuk mata pelajaran ini.</p>
              <p className="font-body text-white/30 text-sm mt-2">Admin dapat menambahkan topik melalui dashboard.</p>
            </div>
          )}

          <div className="space-y-4">
            {topics.map((topic, idx) => (
              <motion.div
                key={topic.id}
                id={`topic-card-${topic.id}`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1, type: 'spring', stiffness: 150 }}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(topic)}
                className="cursor-pointer glass-card border border-white/10 hover:border-quest-purple/40 p-5
                           hover:shadow-glow transition-all duration-300 group"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Quest node number */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-pixel text-sm
                                  bg-quest-purple/30 border-2 border-quest-purple/50 group-hover:bg-quest-purple/50 transition-colors">
                    {idx + 1}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="font-pixel text-white text-xs sm:text-sm">{topic.title}</h3>
                      <Badge variant={topic.difficulty}>
                        {difficultyIcon[topic.difficulty]} {topic.difficulty}
                      </Badge>
                    </div>
                    <p className="font-body text-white/50 text-sm mb-3 leading-relaxed">
                      {topic.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-body text-white/40">
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        {topic.duration_minutes} menit
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap size={12} />
                        Quiz + Mini Game
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < (topic.stars || 0) ? 'text-quest-gold fill-quest-gold' : 'text-white/20'}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0 text-quest-gold group-hover:translate-x-1 transition-transform text-lg">
                    →
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate('/subject')}
              className="font-body text-white/40 text-sm hover:text-white/70 transition-colors"
            >
              ← Kembali ke Pilih Mapel
            </button>
          </div>
        </div>
      </div>
    </GameLayout>
  )
}
