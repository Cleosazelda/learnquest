import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, Volume2 } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import ProgressBar from '../components/ui/ProgressBar'
import Button from '../components/ui/Button'
import { useGame } from '../store/GameContext'
import { getQuestionsByTopic, validateAnswers } from '../lib/seedData'

// ---- Multiple Choice ----
function MultipleChoice({ question, onAnswer, answered }) {
  const [selected, setSelected] = useState(null)

  const handleSelect = (idx) => {
    if (answered) return
    setSelected(idx)
    onAnswer(idx)
  }

  return (
    <div className="space-y-3">
      {question.options.map((opt, idx) => {
        let cls = 'quiz-option'
        if (answered && selected === idx) cls += answered.isCorrect ? ' correct' : ' incorrect'
        else if (answered && idx === answered.correctAnswer) cls += ' correct'
        else if (selected === idx && !answered) cls += ' selected'
        return (
          <motion.button
            key={idx}
            id={`option-${idx}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08 }}
            onClick={() => handleSelect(idx)}
            className={cls}
            disabled={!!answered}
          >
            <span className="font-pixel text-xs mr-3 opacity-60">
              {String.fromCharCode(65 + idx)}.
            </span>
            <span className="font-body">{opt}</span>
            {answered && selected === idx && (
              answered.isCorrect
                ? <CheckCircle size={16} className="ml-auto text-green-400 flex-shrink-0" />
                : <XCircle size={16} className="ml-auto text-red-400 flex-shrink-0" />
            )}
            {answered && idx === answered.correctAnswer && selected !== idx && (
              <CheckCircle size={16} className="ml-auto text-green-400 flex-shrink-0" />
            )}
          </motion.button>
        )
      })}
    </div>
  )
}

// ---- Drag & Drop ----
function DragDrop({ question, onAnswer, answered }) {
  const [pairs, setPairs] = useState({}) // { item_index: target_index }
  const [dragging, setDragging] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const handleDrop = (targetIdx) => {
    if (dragging === null || submitted) return
    const newPairs = { ...pairs, [dragging]: targetIdx }
    setPairs(newPairs)
    setDragging(null)
  }

  const handleSubmit = () => {
    if (Object.keys(pairs).length < question.items.length) return
    setSubmitted(true)
    onAnswer(pairs)
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
        {/* Items to drag */}
        <div>
          <div className="text-xs font-pixel text-white/50 mb-3">DRAG ITEMS:</div>
          <div className="space-y-2">
            {question.items.map((item, idx) => {
              const isPlaced = idx in pairs
              return (
                <motion.div
                  key={idx}
                  id={`drag-item-${idx}`}
                  draggable={!submitted}
                  onDragStart={() => setDragging(idx)}
                  onDragEnd={() => setDragging(null)}
                  whileHover={!submitted && !isPlaced ? { scale: 1.03 } : {}}
                  className={`drag-item p-3 rounded-xl border-2 font-body text-sm transition-all duration-200
                    ${isPlaced ? 'opacity-40 border-white/10 bg-white/5' :
                      dragging === idx ? 'border-quest-cyan bg-quest-cyan/20 scale-105' :
                      'border-quest-purple/40 bg-quest-purple/10 hover:border-quest-purple cursor-grab'}`}
                >
                  {item}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Drop targets */}
        <div>
          <div className="text-xs font-pixel text-white/50 mb-3">DROP TARGETS:</div>
          <div className="space-y-2">
            {question.targets.map((target, targetIdx) => {
              const placedItemIdx = Object.entries(pairs).find(([, v]) => v === targetIdx)?.[0]
              const isCorrectTarget = answered && placedItemIdx !== undefined &&
                String(answered.correctAnswer[placedItemIdx]) === String(targetIdx)
              return (
                <div
                  key={targetIdx}
                  id={`drop-target-${targetIdx}`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDrop(targetIdx)}
                  className={`drop-zone min-h-14 transition-all duration-200
                    ${placedItemIdx !== undefined ? (
                      answered
                        ? isCorrectTarget ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'
                        : 'border-quest-gold/60 bg-quest-gold/10'
                    ) : ''}`}
                >
                  {placedItemIdx !== undefined && (
                    <div className="text-sm font-body text-white/90 font-semibold">
                      {question.items[Number(placedItemIdx)]}
                    </div>
                  )}
                  <div className="text-xs font-body text-white/40 mt-1">{target}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {!submitted && !answered && (
        <Button
          variant="secondary"
          onClick={handleSubmit}
          disabled={Object.keys(pairs).length < question.items.length}
          className="w-full mt-2"
        >
          Konfirmasi Jawaban ✓
        </Button>
      )}
    </div>
  )
}

// ---- Listen & Choose ----
function ListenAndChoose({ question, onAnswer, answered }) {
  const [spoken, setSpoken] = useState(false)

  const speak = () => {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(question.question)
      utter.lang = 'id-ID'
      utter.rate = 0.9
      window.speechSynthesis.speak(utter)
      setSpoken(true)
    }
  }

  return (
    <div>
      <div className="glass-card p-6 text-center mb-6 border border-quest-cyan/30">
        <div className="text-4xl mb-4">🎧</div>
        <p className="font-body text-white/60 text-sm mb-4">Tekan tombol untuk mendengarkan pertanyaan</p>
        <button
          onClick={speak}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-quest-cyan/20 border border-quest-cyan/40
                     text-quest-cyan font-body font-bold hover:bg-quest-cyan/30 transition-colors"
        >
          <Volume2 size={18} />
          {spoken ? 'Putar Ulang' : '▶ Dengarkan'}
        </button>
      </div>
      <MultipleChoice question={question} onAnswer={onAnswer} answered={answered} />
    </div>
  )
}

// ---- Main Quiz Page ----
export default function Quiz() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()
  const [currentIdx, setCurrentIdx] = useState(0)
  const [userAnswers, setUserAnswers] = useState({})
  const [currentResult, setCurrentResult] = useState(null)
  const [finalResult, setFinalResult] = useState(null)
  const [showExplanation, setShowExplanation] = useState(false)

  if (!state.selectedTopic) {
    navigate('/topic')
    return null
  }

  const questions = getQuestionsByTopic(state.selectedTopic.id)
  const currentQ = questions[currentIdx]
  const isLast = currentIdx === questions.length - 1
  const answered = currentResult

  const handleAnswer = useCallback((userAnswer) => {
    // Validate via local simulation (in prod: call API)
    const allAnswers = { ...userAnswers, [currentIdx]: userAnswer }
    setUserAnswers(allAnswers)

    // Validate just this question
    const result = validateAnswers(state.selectedTopic.id, allAnswers)
    const qResult = result.results[currentIdx]
    setCurrentResult({ ...qResult, correctAnswer: qResult.correctAnswer })
    setShowExplanation(true)
  }, [currentIdx, userAnswers, state.selectedTopic.id])

  const goNext = () => {
    if (isLast) {
      // Calculate final score
      const result = validateAnswers(state.selectedTopic.id, userAnswers)
      setFinalResult(result)
      dispatch({ type: 'SET_QUIZ_RESULT', payload: { score: result.score, results: result.results } })
    } else {
      setCurrentIdx(prev => prev + 1)
      setCurrentResult(null)
      setShowExplanation(false)
    }
  }

  if (finalResult) {
    return (
      <GameLayout>
        <div className="min-h-screen flex items-center justify-center px-4 py-8">
          <div className="max-w-lg w-full text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="font-pixel text-quest-gold text-lg mb-2">Quiz Selesai!</h2>
              <div className="glass-card p-6 my-6">
                <div className="font-pixel text-5xl text-quest-gold mb-2">{finalResult.score}</div>
                <div className="font-body text-white/50 text-sm">/ 100 poin</div>
                <div className="mt-4 text-sm font-body text-white/70">
                  {finalResult.correct} dari {finalResult.total} jawaban benar
                </div>
              </div>
              <div className="space-y-3 text-left mb-6">
                {finalResult.results.map((r, i) => (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${r.isCorrect ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                    {r.isCorrect ? <CheckCircle size={18} className="text-green-400 flex-shrink-0" /> : <XCircle size={18} className="text-red-400 flex-shrink-0" />}
                    <div className="text-xs font-body text-white/70">
                      <span className="font-semibold">Soal {i + 1}</span>
                      {!r.isCorrect && <span className="text-red-300/70 ml-2">— {r.explanation?.slice(0, 60)}...</span>}
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="primary" onClick={() => navigate('/minigame')} size="lg" className="w-full">
                🎮 Lanjut ke Mini Game!
              </Button>
            </motion.div>
          </div>
        </div>
      </GameLayout>
    )
  }

  if (!currentQ) return null

  const qType = currentQ.type === 'listen_choose' ? 'listen' : currentQ.type

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="glass-card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-pixel text-xs text-quest-gold">Quiz · {state.selectedTopic.title}</span>
                <span className="font-pixel text-xs text-white/50">{currentIdx + 1}/{questions.length}</span>
              </div>
              <ProgressBar value={currentIdx + 1} max={questions.length} />
              <div className="flex gap-2 mt-3">
                {questions.map((_, i) => (
                  <div key={i} className={`flex-1 h-1.5 rounded-full transition-all duration-300
                    ${i < currentIdx ? 'bg-green-500' : i === currentIdx ? 'bg-quest-gold' : 'bg-white/10'}`} />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Question */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <div className="glass-card p-6 mb-4">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 rounded-lg bg-quest-purple/30 font-pixel text-xs text-quest-purple-light">
                    {currentQ.type === 'drag_drop' ? '🔗 Drag & Drop' : currentQ.type === 'listen_choose' ? '🎧 Listen' : '📝 Pilihan Ganda'}
                  </span>
                </div>
                <h2 className="font-body font-bold text-white text-base sm:text-lg mb-6 leading-relaxed">
                  {currentQ.question}
                </h2>

                {currentQ.type === 'drag_drop' ? (
                  <DragDrop question={currentQ} onAnswer={handleAnswer} answered={answered} />
                ) : currentQ.type === 'listen_choose' ? (
                  <ListenAndChoose question={currentQ} onAnswer={handleAnswer} answered={answered} />
                ) : (
                  <MultipleChoice question={currentQ} onAnswer={handleAnswer} answered={answered} />
                )}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showExplanation && answered && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`glass-card p-4 mb-4 border ${answered.isCorrect ? 'border-green-500/40 bg-green-500/10' : 'border-red-500/40 bg-red-500/10'}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-xl">{answered.isCorrect ? '✅' : '❌'}</span>
                      <div>
                        <p className="font-body font-bold text-sm text-white mb-1">
                          {answered.isCorrect ? 'Jawaban Benar!' : 'Jawaban Salah'}
                        </p>
                        <p className="font-body text-sm text-white/70 leading-relaxed">
                          💡 {answered.explanation}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next button */}
              {answered && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Button variant="primary" onClick={goNext} className="w-full" size="lg">
                    {isLast ? '🏁 Lihat Hasil Quiz' : 'Lanjut →'}
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </GameLayout>
  )
}
