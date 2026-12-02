import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { RefreshCw, Heart } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import Timer from '../components/game/Timer'
import Button from '../components/ui/Button'
import { useGame } from '../store/GameContext'
import { getMiniGameContent } from '../lib/dataStore'
import { saveArcadeScore } from '../lib/progressStore'

// ============================================================
// GAME 1: WORD CATCH
// ============================================================
function WordCatch({ content, onComplete }) {
  const [score, setScore] = useState(0)
  const [missed, setMissed] = useState(0)
  const [fallingWords, setFallingWords] = useState([])
  const [gameOver, setGameOver] = useState(false)
  const [started, setStarted] = useState(false)
  const nextId = useRef(0)
  const intervalRef = useRef(null)
  const MAX_MISSED = 5

  const allWords = [
    ...content.correctWords.map(w => ({ word: w, correct: true })),
    ...content.incorrectWords.map(w => ({ word: w, correct: false })),
  ]

  const spawnWord = useCallback(() => {
    const wordData = allWords[Math.floor(Math.random() * allWords.length)]
    const id = nextId.current++
    const left = 5 + Math.random() * 85
    const duration = 3000 + Math.random() * 2000
    setFallingWords(prev => [...prev, { id, ...wordData, left, duration, startTime: Date.now() }])
    setTimeout(() => {
      setFallingWords(prev => {
        const word = prev.find(w => w.id === id)
        if (word && word.correct) {
          setMissed(m => {
            const newMissed = m + 1
            if (newMissed >= MAX_MISSED) setGameOver(true)
            return newMissed
          })
        }
        return prev.filter(w => w.id !== id)
      })
    }, duration)
  }, [allWords])

  useEffect(() => {
    if (!started || gameOver) {
      clearInterval(intervalRef.current)
      return
    }
    intervalRef.current = setInterval(spawnWord, 1200)
    return () => clearInterval(intervalRef.current)
  }, [started, gameOver, spawnWord])

  const catchWord = (word) => {
    setFallingWords(prev => prev.filter(w => w.id !== word.id))
    if (word.correct) {
      setScore(s => s + 10)
    } else {
      setMissed(m => {
        const newMissed = m + 1
        if (newMissed >= MAX_MISSED) setGameOver(true)
        return newMissed
      })
    }
  }

  const handleTimeUp = () => {
    setGameOver(true)
  }

  const finalScore = Math.min(100, score)

  if (gameOver) {
    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🎯</div>
        <div className="font-pixel text-quest-gold text-3xl mb-2">{finalScore}</div>
        <div className="font-body text-white/50 mb-6">poin</div>
        <Button variant="primary" onClick={() => onComplete(finalScore)} size="lg">Lanjut →</Button>
      </div>
    )
  }

  if (!started) {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">🎮</div>
        <h3 className="font-pixel text-quest-gold text-sm mb-3">Word Catch!</h3>
        <p className="font-body text-white/60 text-sm mb-6 max-w-xs mx-auto">{content.instruction}</p>
        <p className="font-body text-white/40 text-xs mb-6">Tangkap {MAX_MISSED} kata salah = game over</p>
        <Button variant="primary" onClick={() => setStarted(true)} size="lg">▶ MULAI!</Button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4 gap-4">
        <div className="font-pixel text-quest-gold text-sm">⭐ {score}</div>
        <div className="flex-1">
          <Timer duration={60} onTimeUp={handleTimeUp} running={started && !gameOver} />
        </div>
        <div className="flex gap-1">
          {Array.from({ length: MAX_MISSED }).map((_, i) => (
            <Heart key={i} size={16} className={i < MAX_MISSED - missed ? 'text-red-400 fill-red-400' : 'text-white/20'} />
          ))}
        </div>
      </div>
      <div
        className="relative bg-quest-navy-light rounded-2xl border border-white/10 overflow-hidden"
        style={{ height: '320px' }}
      >
        <div className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(108,63,224,0.4) 0%, transparent 70%)' }} />
        {fallingWords.map(word => (
          <motion.button
            key={word.id}
            initial={{ top: '-60px', opacity: 1 }}
            animate={{ top: '110%' }}
            transition={{ duration: word.duration / 1000, ease: 'linear' }}
            onClick={() => catchWord(word)}
            className={`absolute transform -translate-x-1/2 px-3 py-1 rounded-xl font-pixel text-xs cursor-pointer
              border-2 transition-all hover:scale-110 active:scale-95
              ${word.correct
                ? 'bg-quest-purple/80 border-quest-purple text-white hover:bg-quest-purple'
                : 'bg-red-900/60 border-red-700/60 text-red-300 hover:bg-red-800/80'}`}
            style={{ left: `${word.left}%` }}
          >
            {word.word}
          </motion.button>
        ))}
        {fallingWords.length === 0 && started && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-body text-white/20 text-sm animate-pulse">Kata akan muncul...</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================================
// GAME 2: MEMORY MATCHING
// ============================================================
function MemoryMatch({ content, onComplete }) {
  const [cards, setCards] = useState(() => {
    const pairs = content.pairs.flatMap((pair, i) => [
      { id: i * 2, pairId: i, text: pair.front, face: 'front' },
      { id: i * 2 + 1, pairId: i, text: pair.back, face: 'back' },
    ])
    return pairs.sort(() => Math.random() - 0.5)
  })
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState(new Set())
  const [moves, setMoves] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [started, setStarted] = useState(false)
  const timeRef = useRef(0)

  const handleFlip = (card) => {
    if (flipped.length === 2 || matched.has(card.pairId) || flipped.some(f => f.id === card.id)) return
    const newFlipped = [...flipped, card]
    setFlipped(newFlipped)
    if (newFlipped.length === 2) {
      setMoves(m => m + 1)
      if (newFlipped[0].pairId === newFlipped[1].pairId) {
        const newMatched = new Set([...matched, card.pairId])
        setMatched(newMatched)
        setFlipped([])
        if (newMatched.size === content.pairs.length) {
          setGameOver(true)
        }
      } else {
        setTimeout(() => setFlipped([]), 1000)
      }
    }
  }

  const scoreCalc = () => {
    const maxMoves = content.pairs.length * 2
    const efficiency = Math.max(0, 1 - (moves - content.pairs.length) / maxMoves)
    return Math.round(60 + efficiency * 40)
  }

  if (!started) {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">🃏</div>
        <h3 className="font-pixel text-quest-gold text-sm mb-3">Memory Match!</h3>
        <p className="font-body text-white/60 text-sm mb-6">Balik kartu dan temukan pasangannya!</p>
        <Button variant="primary" onClick={() => setStarted(true)} size="lg">▶ MULAI!</Button>
      </div>
    )
  }

  if (gameOver) {
    const finalScore = scoreCalc()
    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🎊</div>
        <div className="font-pixel text-quest-gold text-3xl mb-2">{finalScore}</div>
        <div className="font-body text-white/50 mb-2">poin · {moves} gerakan</div>
        <Button variant="primary" onClick={() => onComplete(finalScore)} size="lg" className="mt-4">Lanjut →</Button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4 text-xs font-body text-white/50">
        <span>🃏 {matched.size}/{content.pairs.length} pasang</span>
        <span>🔄 {moves} gerakan</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {cards.map(card => {
          const isFlipped = flipped.some(f => f.id === card.id) || matched.has(card.pairId)
          const isMatched = matched.has(card.pairId)
          return (
            <div
              key={card.id}
              id={`memory-card-${card.id}`}
              onClick={() => handleFlip(card)}
              className="memory-card"
              style={{ height: '80px' }}
            >
              <div className={`memory-card-inner ${isFlipped ? 'flipped' : ''}`}
                style={{ transformStyle: 'preserve-3d', transition: 'transform 0.5s', transform: isFlipped ? 'rotateY(180deg)' : 'none' }}>
                {/* Front (hidden) */}
                <div className="memory-card-front absolute inset-0 backface-hidden rounded-xl flex items-center justify-center
                               bg-quest-purple/40 border-2 border-quest-purple/60 cursor-pointer hover:bg-quest-purple/60">
                  <span className="text-2xl">❓</span>
                </div>
                {/* Back (content) */}
                <div className={`memory-card-back absolute inset-0 backface-hidden rounded-xl flex items-center justify-center p-2 text-center
                               ${isMatched ? 'bg-green-500/30 border-2 border-green-500/60' : 'bg-quest-gold/20 border-2 border-quest-gold/40'}`}
                  style={{ transform: 'rotateY(180deg)' }}>
                  <span className="font-body text-xs text-white leading-tight">{card.text}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ============================================================
// GAME 3: TRIVIA ARCADE
// ============================================================
function TriviaArcade({ content, onComplete }) {
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [answered, setAnswered] = useState(null) // { isCorrect: bool, selectedIdx: number }
  const [gameOver, setGameOver] = useState(false)
  const [started, setStarted] = useState(false)
  const trivia = Array.isArray(content) ? content : (content?.trivia || [])
  const q = trivia[idx]

  if (!q) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-3">📭</div>
        <p className="font-body text-white/60 text-sm mb-4">Belum ada soal trivia untuk topik ini.</p>
        <Button variant="primary" onClick={() => onComplete(0)}>Lanjut →</Button>
      </div>
    )
  }

  const handleAnswer = (optIdx) => {
    if (answered !== null) return
    const isCorrect = optIdx === q.correct
    setAnswered({ isCorrect, selectedIdx: optIdx })
    if (isCorrect) {
      setScore(s => s + 20)
    } else {
      const newLives = lives - 1
      setLives(newLives)
      if (newLives <= 0) {
        setTimeout(() => setGameOver(true), 1200)
        return
      }
    }
    setTimeout(() => {
      if (idx < trivia.length - 1) {
        setIdx(i => i + 1)
        setAnswered(null)
      } else {
        setGameOver(true)
      }
    }, 1200)
  }

  const finalScore = Math.min(100, score)

  if (!started) {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">⚡</div>
        <h3 className="font-pixel text-quest-gold text-sm mb-3">Trivia Arcade!</h3>
        <p className="font-body text-white/60 text-sm mb-6">Jawab cepat sebelum waktu habis! 3 nyawa.</p>
        <Button variant="primary" onClick={() => setStarted(true)} size="lg">▶ MULAI!</Button>
      </div>
    )
  }

  if (gameOver) {
    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">{lives > 0 ? '🏆' : '💔'}</div>
        <div className="font-pixel text-quest-gold text-3xl mb-2">{finalScore}</div>
        <div className="font-body text-white/50 mb-6">{lives > 0 ? 'Selesai!' : 'Game Over!'}</div>
        <Button variant="primary" onClick={() => onComplete(finalScore)} size="lg">Lanjut →</Button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div className="font-pixel text-quest-gold text-sm">⭐ {score}</div>
        <div className="flex gap-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <Heart key={i} size={18} className={i < lives ? 'text-red-400 fill-red-400' : 'text-white/20'} />
          ))}
        </div>
        <div className="font-pixel text-xs text-white/40">{idx + 1}/{trivia.length}</div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={idx}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <div className="glass-card p-5 mb-4 text-center border border-quest-cyan/20">
            <p className="font-body font-bold text-white text-base sm:text-lg leading-relaxed">{q.question}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {q.options.map((opt, i) => {
              let cls = 'w-full p-4 rounded-xl border-2 font-body text-sm text-left transition-all duration-200 cursor-pointer'
              if (answered !== null) {
                if (i === q.correct) cls += ' border-green-500 bg-green-500/20 text-green-300'
                else if (i === answered.selectedIdx) cls += ' border-red-500 bg-red-500/20 text-red-300'
                else cls += ' border-white/10 bg-white/5 text-white/40'
              } else {
                cls += ' border-white/10 bg-white/5 text-white hover:border-quest-purple hover:bg-quest-purple/20'
              }
              return (
                <motion.button key={i} id={`trivia-opt-${i}`}
                  whileHover={{ scale: answered === null ? 1.02 : 1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleAnswer(i)}
                  className={cls}
                  disabled={answered !== null}
                >
                  <span className="font-pixel text-xs mr-2 opacity-50">{String.fromCharCode(65 + i)}.</span>
                  {opt}
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// ============================================================
// MAIN MINIGAME PAGE
// ============================================================
const GAMES = [
  { id: 'wordcatch', name: 'Word Catch', emoji: '🎯', desc: 'Tangkap kata yang benar!' },
  { id: 'memory', name: 'Memory Match', emoji: '🃏', desc: 'Temukan pasangan kartu!' },
  { id: 'trivia', name: 'Trivia Arcade', emoji: '⚡', desc: 'Jawab cepat, raih poin!' },
]

// Normalize game type key (GameArcade sends camelCase, local uses lowercase)
const normalizeGameType = (gt) => {
  if (!gt) return null
  const map = { 'wordCatch': 'wordcatch', 'memoryMatch': 'memory', 'trivia': 'trivia' }
  return map[gt] || gt.toLowerCase().replace('match', '').trim()
}

export default function MiniGame() {
  const navigate = useNavigate()
  const location = useLocation()
  const { state, dispatch } = useGame()
  const arcadeGameType = location.state?.arcadeGameType
  const normalizedArcadeGameType = arcadeGameType ? normalizeGameType(arcadeGameType) : null
  const [selectedGame, setSelectedGame] = useState(normalizedArcadeGameType || null)
  const [gameKey, setGameKey] = useState(0)
  const [arcadeDone, setArcadeDone] = useState(false)
  const [arcadeFinalScore, setArcadeFinalScore] = useState(null)

  const content = getMiniGameContent(state.selectedTopic?.id)

  useEffect(() => {
    if (!state.selectedTopic) {
      navigate('/topic')
    }
  }, [state.selectedTopic, navigate])

  if (!state.selectedTopic) return null

  const handleComplete = (score) => {
    dispatch({ type: 'SET_GAME_SCORE', payload: score })
    if (state.gameMode === 'arcade') {
      saveArcadeScore(state.selectedTopic?.id, selectedGame, score)
      setArcadeFinalScore(score)
      setArcadeDone(true)
    } else {
      navigate('/results')
    }
  }

  const restart = () => {
    setGameKey(k => k + 1)
    setArcadeDone(false)
    setArcadeFinalScore(null)
  }

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <button
              onClick={() => navigate(state.gameMode === 'arcade' ? '/arcade' : '/levelmap')}
              className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 font-body text-sm mb-3 transition-colors"
            >
              ← Kembali
            </button>
            <div className="text-center mb-6">
              {state.gameMode !== 'arcade' && state.quizScore > 0 && (
                <div className="font-pixel text-quest-gold text-xs text-white/50 mb-2">Skor Kuis: {state.quizScore}/100</div>
              )}
              <h1 className="font-pixel text-quest-gold text-lg sm:text-xl text-pixel-shadow">
                {state.gameMode === 'arcade' ? '🕹️ Ice Breaking Arcade' : '🎮 Ice Breaking'}
              </h1>
              <p className="font-body text-white/60 text-sm mt-1">{state.selectedTopic.title}</p>
            </div>

            {/* Arcade done overlay */}
            {arcadeDone && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-8 text-center mb-6"
              >
                <div className="text-6xl mb-4">🎉</div>
                <div className="font-pixel text-quest-gold text-base mb-2">Ice Breaking Selesai!</div>
                <div className="font-body text-white/60 text-sm mb-6">Seru banget! Siap lanjut belajar lagi?</div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="primary" onClick={() => { setArcadeDone(false); restart() }} size="lg">
                    🔄 Main Lagi
                  </Button>
                  <Button variant="outline" onClick={() => navigate('/arcade')} size="lg">
                    ← Kembali ke Arcade
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Game selector */}
            {!selectedGame && !arcadeDone && (
              <motion.div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {GAMES.filter(g => {
                  if (g.id === 'wordcatch') return !!content?.wordCatch
                  if (g.id === 'memory') return !!content?.memoryMatch
                  if (g.id === 'trivia') return !!content?.trivia
                  return false
                }).map((game, idx) => (
                  <motion.div
                    key={game.id}
                    id={`game-select-${game.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.04, y: -4 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedGame(game.id)}
                    className="cursor-pointer glass-card p-6 text-center hover:border-quest-purple/50 hover:shadow-glow transition-all duration-300"
                  >
                    <div className="text-5xl mb-3">{game.emoji}</div>
                    <div className="font-pixel text-white text-xs mb-2">{game.name}</div>
                    <div className="font-body text-white/50 text-xs">{game.desc}</div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </motion.div>

          {/* Active game */}
          {selectedGame && !arcadeDone && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex items-center justify-between mb-4">
                {!normalizedArcadeGameType ? (
                  <button
                    onClick={() => setSelectedGame(null)}
                    className="font-body text-white/50 text-sm hover:text-white/80 transition-colors"
                  >
                    ← Ganti Game
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('/arcade')}
                    className="font-body text-white/50 text-sm hover:text-white/80 transition-colors"
                  >
                    ← Back to Arcade
                  </button>
                )}
                <button
                  onClick={restart}
                  className="inline-flex items-center gap-1 font-body text-white/50 text-sm hover:text-white/80 transition-colors"
                >
                  <RefreshCw size={14} /> Restart
                </button>
              </div>
              <div className="glass-card p-4 sm:p-6">
                <div key={gameKey}>
                  {selectedGame === 'wordcatch' && (
                    <WordCatch content={content.wordCatch} onComplete={handleComplete} />
                  )}
                  {selectedGame === 'memory' && (
                    <MemoryMatch content={content.memoryMatch} onComplete={handleComplete} />
                  )}
                  {selectedGame === 'trivia' && (
                    <TriviaArcade content={content.trivia} onComplete={handleComplete} />
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </GameLayout>
  )
}
