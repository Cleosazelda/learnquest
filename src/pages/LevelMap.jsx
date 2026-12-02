import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Lock, Star, BookOpen, HelpCircle, Gamepad2, Play, X, Clock, Zap } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import { useGame } from '../store/GameContext'
import {
  getPublishedTopics,
  hasMaterialsForTopic,
  hasQuestionsForTopic,
  hasGamesForTopic,
} from '../lib/dataStore'
import { getProgress, isLevelUnlocked, getLevelStars } from '../lib/progressStore'

// Winding path waypoints (percentages): alternates left/right to create snake path
const getWaypoints = (count) => {
  const pts = []
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / 2)
    const isEven = i % 2 === 0
    pts.push({
      x: isEven ? 20 : 75,
      y: 85 - row * 22,
    })
  }
  return pts
}

// SVG curved path through waypoints
function PathSVG({ waypoints, containerH }) {
  if (waypoints.length < 2) return null
  const toCoord = (wp) => ({ x: wp.x, y: (wp.y / 100) * containerH })
  const pts = waypoints.map(toCoord)
  
  let d = `M ${pts[0].x * 6} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1]
    const curr = pts[i]
    const mx = (prev.x * 6 + curr.x * 6) / 2
    d += ` Q ${mx} ${prev.y} ${curr.x * 6} ${curr.y}`
  }
  
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ overflow: 'visible' }}
    >
      {/* Shadow path */}
      <path d={d} fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
      {/* Gold path */}
      <path d={d} fill="none" stroke="#F5A623" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
      {/* Light stripe on top */}
      <path d={d} fill="none" stroke="#FFD700" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 20" />
    </svg>
  )
}

// Hexagon node component (clean visual like reference: green/teal when unlocked, muted brown/gray when locked)
function LevelNode({ topic, index, waypoint, unlocked, stars, hasQuiz, onClick }) {
  const isPlayable = hasQuiz && unlocked
  const bgColor = isPlayable ? '#22C55E' : '#5C4D46'
  const borderColor = isPlayable ? '#15803D' : '#3E332E'
  
  return (
    <motion.div
      className={`absolute flex flex-col items-center ${isPlayable ? 'cursor-pointer' : 'cursor-default'}`}
      style={{
        left: `${waypoint.x}%`,
        top: `${waypoint.y}%`,
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: index * 0.08, type: 'spring', stiffness: 200 }}
      whileHover={isPlayable ? { scale: 1.12, y: -3 } : {}}
      whileTap={isPlayable ? { scale: 0.95 } : {}}
      onClick={() => isPlayable && onClick(topic)}
    >
      {/* Hexagon / Level button */}
      <div className="relative">
        <svg width="64" height="72" viewBox="0 0 64 72">
          <polygon
            points="32,2 62,18 62,54 32,70 2,54 2,18"
            fill={bgColor}
            stroke={borderColor}
            strokeWidth="3"
          />
          <polygon
            points="32,8 56,22 56,50 32,64 8,50 8,22"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`font-pixel text-sm ${isPlayable ? 'text-white' : 'text-white/60'}`}
            style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
          >
            {index + 1}
          </span>
        </div>
      </div>

      {/* Stars below (only if earned) */}
      {isPlayable && stars > 0 && (
        <div className="flex gap-0.5 mt-1">
          {[0, 1, 2].map(i => (
            <Star
              key={i}
              size={12}
              className={i < stars ? 'text-yellow-400 fill-yellow-400' : 'text-white/25'}
            />
          ))}
        </div>
      )}

      {/* Title below for playable levels */}
      {isPlayable && (
        <div className="mt-1 max-w-28 text-center">
          <span className="font-body text-white/90 text-xs leading-tight line-clamp-2 block">
            {topic.title}
          </span>
        </div>
      )}
    </motion.div>
  )
}

// Level detail popup
function LevelPopup({ topic, stars, onClose, onLearn, onQuiz, onGame, hasMaterial, hasQuiz, hasGame }) {
  const diffColor = { Easy: '#4CAF50', Medium: '#FFD700', Hard: '#FF6B35' }
  
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        <motion.div
          className="relative z-10 w-full max-w-sm glass-card border border-white/20 p-5 rounded-2xl"
          initial={{ y: 80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={e => e.stopPropagation()}
        >
          {/* Close button */}
          <button onClick={onClose} className="absolute top-3 right-3 text-white/40 hover:text-white">
            <X size={18} />
          </button>

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-3">
            {[0,1,2].map(i => (
              <motion.div key={i} animate={i < stars ? { scale: [1, 1.3, 1] } : {}} transition={{ delay: i * 0.1 }}>
                <Star size={22} className={i < stars ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'} />
              </motion.div>
            ))}
          </div>

          {/* Title */}
          <h3 className="font-pixel text-quest-gold text-xs text-center mb-1">{topic.title}</h3>
          <p className="font-body text-white/50 text-xs text-center mb-4">{topic.description}</p>

          {/* Info row */}
          <div className="flex justify-center gap-4 mb-5 text-xs font-body">
            <span style={{ color: diffColor[topic.difficulty] }}>● {topic.difficulty}</span>
            <span className="text-white/40 flex items-center gap-1"><Clock size={10} /> {topic.duration_minutes} min</span>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-3 gap-2">
            <motion.button
              whileHover={hasMaterial ? { scale: 1.05 } : {}} whileTap={hasMaterial ? { scale: 0.95 } : {}}
              onClick={onLearn}
              disabled={!hasMaterial}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-colors ${
                hasMaterial
                  ? 'bg-blue-500/20 border border-blue-500/40 hover:bg-blue-500/30 cursor-pointer'
                  : 'bg-white/5 border border-white/10 opacity-40 cursor-not-allowed'
              }`}
            >
              <BookOpen size={18} className={hasMaterial ? 'text-blue-400' : 'text-white/40'} />
              <span className="font-pixel text-xs" style={{ fontSize: '8px', color: hasMaterial ? '#93C5FD' : 'rgba(255,255,255,0.3)' }}>BELAJAR</span>
            </motion.button>
            <motion.button
              whileHover={hasQuiz ? { scale: 1.05 } : {}} whileTap={hasQuiz ? { scale: 0.95 } : {}}
              onClick={onQuiz}
              disabled={!hasQuiz}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-colors ${
                hasQuiz
                  ? 'bg-quest-purple/30 border border-quest-purple/50 hover:bg-quest-purple/40 cursor-pointer'
                  : 'bg-white/5 border border-white/10 opacity-40 cursor-not-allowed'
              }`}
            >
              <HelpCircle size={18} className={hasQuiz ? 'text-purple-300' : 'text-white/40'} />
              <span className="font-pixel text-xs" style={{ fontSize: '8px', color: hasQuiz ? '#D8B4FE' : 'rgba(255,255,255,0.3)' }}>QUIZ</span>
              {!hasQuiz && <span className="font-body text-[10px] text-amber-300/80 leading-none">Belum ada</span>}
            </motion.button>
            <motion.button
              whileHover={hasGame ? { scale: 1.05 } : {}} whileTap={hasGame ? { scale: 0.95 } : {}}
              onClick={onGame}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-colors ${
                hasGame
                  ? 'bg-quest-gold/20 border border-quest-gold/40 hover:bg-quest-gold/30 cursor-pointer'
                  : 'bg-white/5 border border-white/10 opacity-40 cursor-not-allowed'
              }`}
              disabled={!hasGame}
            >
              <Gamepad2 size={18} className={hasGame ? 'text-quest-gold' : 'text-white/40'} />
              <span className="font-pixel text-xs" style={{ fontSize: '8px', color: hasGame ? '#FFD700' : 'rgba(255,255,255,0.3)' }}>GAME</span>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function LevelMap() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [containerH, setContainerH] = useState(600)

  useEffect(() => {
    if (!state.selectedSubject) {
      navigate('/subject')
    }
  }, [state.selectedSubject, navigate])

  if (!state.selectedSubject) return null

  const subjectId = state.selectedSubject.id
  const topics = getPublishedTopics(subjectId)
  const progress = getProgress(subjectId)
  const waypoints = getWaypoints(topics.length)

  const handleSelectLevel = (topic) => setSelectedTopic(topic)
  const closePopup = () => setSelectedTopic(null)

  const goLearn = () => {
    dispatch({ type: 'SET_TOPIC', payload: selectedTopic })
    setSelectedTopic(null)
    navigate('/learn')
  }

  const goQuiz = () => {
    dispatch({ type: 'SET_TOPIC', payload: selectedTopic })
    setSelectedTopic(null)
    navigate('/quiz')
  }

  const goGame = () => {
    dispatch({ type: 'SET_TOPIC', payload: selectedTopic })
    setSelectedTopic(null)
    navigate('/minigame')
  }

  const minHeight = Math.max(600, topics.length * 150)

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center gap-3">
          <button
            onClick={() => navigate('/subject')}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ChevronLeft size={18} className="text-white" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{state.selectedSubject.icon}</span>
              <h1 className="font-pixel text-quest-gold text-sm text-pixel-shadow">
                {state.selectedSubject.name}
              </h1>
            </div>
            <p className="font-body text-white/50 text-xs mt-0.5">
              {topics.length} Level • Pilih level untuk mulai!
            </p>
          </div>
        </motion.div>

        {/* Map container */}
        <div
          className="relative w-full max-w-lg mx-auto rounded-3xl overflow-hidden border border-white/10"
          style={{ minHeight: `${minHeight}px`, background: 'linear-gradient(180deg, #1a1040 0%, #0d0a2e 60%, #12083a 100%)' }}
        >
          {/* Decorative background elements */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-10"
              style={{
                left: `${10 + (i * 15) % 80}%`,
                top: `${5 + (i * 13) % 85}%`,
                width: `${30 + (i % 3) * 20}px`,
                height: `${30 + (i % 3) * 20}px`,
                background: i % 2 === 0 ? '#6C3FE0' : '#3DD6C5',
              }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}

          {/* Stars / sparkles */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-yellow-300 pointer-events-none"
              style={{ left: `${5 + (i * 9) % 90}%`, top: `${3 + (i * 8) % 90}%`, fontSize: '10px' }}
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2 + (i % 3) * 0.5, repeat: Infinity, delay: i * 0.25 }}
            >
              ✦
            </motion.div>
          ))}

          {/* Path SVG */}
          <PathSVG waypoints={waypoints} containerH={minHeight} />

          {/* Level nodes */}
          {topics.map((topic, idx) => {
            const wp = waypoints[idx] || { x: 50, y: 50 }
            const topicProgress = progress[topic.id]
            const unlocked = isLevelUnlocked(subjectId, topic.id, topic.order || idx + 1, topics)
            const stars = getLevelStars(topicProgress?.quizScore || 0)
            const hasQuiz = hasQuestionsForTopic(topic.id)
            
            return (
              <LevelNode
                key={topic.id}
                topic={topic}
                index={idx}
                waypoint={wp}
                unlocked={unlocked}
                stars={unlocked && topicProgress?.completed ? stars : 0}
                hasQuiz={hasQuiz}
                onClick={handleSelectLevel}
              />
            )
          })}
        </div>
      </div>

      {/* Level popup */}
      {selectedTopic && (
        <LevelPopup
          topic={selectedTopic}
          stars={getLevelStars(progress[selectedTopic.id]?.quizScore || 0)}
          onClose={closePopup}
          onLearn={goLearn}
          onQuiz={goQuiz}
          onGame={goGame}
          hasMaterial={hasMaterialsForTopic(selectedTopic.id)}
          hasQuiz={hasQuestionsForTopic(selectedTopic.id)}
          hasGame={hasGamesForTopic(selectedTopic.id)}
        />
      )}
    </GameLayout>
  )
}
