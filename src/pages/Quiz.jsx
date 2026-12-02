import { useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, Volume2, ChevronLeft, Flame, ArrowRight } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import Button from '../components/ui/Button'
import { useGame } from '../store/GameContext'
import { getQuestionsByTopic, validateAnswers, hasGamesForTopic } from '../lib/dataStore'
import { setLevelProgress, getLevelStars } from '../lib/progressStore'

// Quizizz-inspired tactile color tiles
const TILE_COLORS = [
  { bg: 'bg-[#2D70AE]', border: 'border-[#1E4F7D]', hover: 'hover:bg-[#347EC2]' },
  { bg: 'bg-[#2D9DA6]', border: 'border-[#1E6E75]', hover: 'hover:bg-[#33B0BA]' },
  { bg: 'bg-[#EFA929]', border: 'border-[#B87D14]', hover: 'hover:bg-[#F5B53D]' },
  { bg: 'bg-[#D5546D]', border: 'border-[#9B3348]', hover: 'hover:bg-[#E0627B]' },
]

// ---- Multiple Choice (Quizizz-style 2x2 tiles) ----
function MultipleChoice({ question, onAnswer, answered }) {
  const [selected, setSelected] = useState(null)

  const handleSelect = (idx) => {
    if (answered) return
    setSelected(idx)
    onAnswer(idx)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      {question.options.map((opt, idx) => {
        const tile = TILE_COLORS[idx % TILE_COLORS.length]
        const isCorrectOpt = answered && idx === answered.correctAnswer
        const isWrongSelected = answered && selected === idx && !answered.isCorrect

        let stateClasses = `${tile.bg} ${tile.border} ${tile.hover} text-white`
        if (answered) {
          if (isCorrectOpt) {
            stateClasses = 'bg-[#22C55E] border-[#15803D] text-white ring-2 ring-green-300'
          } else if (isWrongSelected) {
            stateClasses = 'bg-[#EF4444] border-[#B91C1C] text-white ring-2 ring-red-300'
          } else {
            stateClasses = 'bg-[#261D45] border-[#1A1332] text-white/35 opacity-60'
          }
        }

        return (
          <button
            key={idx}
            id={`option-${idx}`}
            onClick={() => handleSelect(idx)}
            disabled={!!answered}
            className={`w-full min-h-[76px] p-4 rounded-2xl border-b-4 text-left font-body font-bold text-base
              flex items-center gap-3 transition-all duration-150 select-none
              ${!answered ? 'active:translate-y-1 active:border-b-0 cursor-pointer' : 'cursor-default'}
              ${stateClasses}`}
          >
            <span className="w-8 h-8 rounded-lg bg-black/25 flex items-center justify-center text-sm font-extrabold flex-shrink-0">
              {String.fromCharCode(65 + idx)}
            </span>
            <span className="flex-1 leading-snug">{opt}</span>
            {isCorrectOpt && <CheckCircle2 size={22} className="flex-shrink-0 text-white" />}
            {isWrongSelected && <XCircle size={22} className="flex-shrink-0 text-white" />}
          </button>
        )
      })}
    </div>
  )
}

// ---- Drag & Drop (Touch-friendly tap or drag) ----
function DragDrop({ question, onAnswer, answered }) {
  const [pairs, setPairs] = useState({})
  const [dragging, setDragging] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const handleDrop = (targetIdx) => {
    if (dragging === null || submitted) return
    setPairs(prev => ({ ...prev, [dragging]: targetIdx }))
    setDragging(null)
  }

  const handleTapItem = (idx) => {
    if (submitted) return
    setDragging(prev => (prev === idx ? null : idx))
  }

  const handleTapTarget = (targetIdx) => {
    if (submitted || dragging === null) return
    handleDrop(targetIdx)
  }

  const handleSubmit = () => {
    if (Object.keys(pairs).length < question.items.length) return
    setSubmitted(true)
    onAnswer(pairs)
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
        <div>
          <div className="text-xs font-body font-bold uppercase tracking-wider text-white/60 mb-2.5">
            1. Pilih / Geser Item
          </div>
          <div className="space-y-2.5">
            {question.items.map((item, idx) => {
              const isPlaced = idx in pairs
              return (
                <div
                  key={idx}
                  id={`drag-item-${idx}`}
                  draggable={!submitted}
                  onDragStart={() => setDragging(idx)}
                  onDragEnd={() => setDragging(null)}
                  onClick={() => handleTapItem(idx)}
                  className={`p-3.5 rounded-xl border-2 font-body font-semibold text-sm transition-all cursor-pointer select-none
                    ${dragging === idx
                      ? 'border-[#00E5FF] bg-[#00E5FF]/20 text-white'
                      : isPlaced
                      ? 'opacity-50 border-white/10 bg-[#1B1435] text-white/60'
                      : 'border-white/20 bg-[#2A204E] text-white hover:border-[#9B72FF]'}`}
                >
                  {item}
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <div className="text-xs font-body font-bold uppercase tracking-wider text-white/60 mb-2.5">
            2. Pasangkan ke Target
          </div>
          <div className="space-y-2.5">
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
                  onClick={() => handleTapTarget(targetIdx)}
                  className={`p-3.5 rounded-xl border-2 min-h-[60px] transition-all ${dragging !== null ? 'cursor-pointer hover:border-[#00E5FF]' : ''}
                    ${placedItemIdx !== undefined ? (
                      answered
                        ? isCorrectTarget ? 'border-green-500 bg-green-500/15' : 'border-red-500 bg-red-500/15'
                        : 'border-amber-400 bg-amber-400/15'
                    ) : 'border-dashed border-white/20 bg-[#1B1435]'}`}
                >
                  {placedItemIdx !== undefined && (
                    <div className="text-sm font-body text-white font-bold">
                      {question.items[Number(placedItemIdx)]}
                    </div>
                  )}
                  <div className="text-xs font-body text-white/60 mt-0.5">{target}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {!submitted && !answered && (
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={Object.keys(pairs).length < question.items.length}
          className="w-full mt-2"
          size="lg"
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
      <div className="rounded-2xl bg-[#261D45] p-5 text-center mb-5 border border-white/10">
        <p className="font-body text-white/70 text-sm mb-3">Tekan tombol untuk mendengarkan pertanyaan</p>
        <button
          onClick={speak}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00E5FF]/20 border border-[#00E5FF]/40
                     text-[#00E5FF] font-body font-bold hover:bg-[#00E5FF]/30 transition-colors"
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
  const [streak, setStreak] = useState(0)

  useEffect(() => {
    if (!state.selectedTopic) {
      navigate('/levelmap')
    }
  }, [state.selectedTopic, navigate])

  if (!state.selectedTopic) return null

  const questions = getQuestionsByTopic(state.selectedTopic.id)
  const currentQ = questions[currentIdx]
  const isLast = currentIdx === questions.length - 1
  const answered = currentResult

  const handleAnswer = useCallback((userAnswer) => {
    const allAnswers = { ...userAnswers, [currentIdx]: userAnswer }
    setUserAnswers(allAnswers)

    const result = validateAnswers(state.selectedTopic.id, allAnswers)
    const qResult = result.results[currentIdx]
    setCurrentResult(qResult)
    setStreak(prev => (qResult.isCorrect ? prev + 1 : 0))
  }, [currentIdx, userAnswers, state.selectedTopic.id])

  const goNext = () => {
    if (isLast) {
      const result = validateAnswers(state.selectedTopic.id, userAnswers)
      setFinalResult(result)
      dispatch({ type: 'SET_QUIZ_RESULT', payload: { score: result.score, results: result.results } })

      if (state.gameMode === 'adventure' && state.selectedTopic) {
        const stars = getLevelStars(result.score)
        setLevelProgress(state.selectedSubject?.id, state.selectedTopic.id, {
          quizScore: result.score,
          completed: true,
          stars,
          completedAt: new Date().toISOString(),
        })
      }
    } else {
      setCurrentIdx(prev => prev + 1)
      setCurrentResult(null)
    }
  }

  // ---- Quizizz-style Post-Quiz Summary & Question Review ----
  if (finalResult) {
    const topicHasGame = hasGamesForTopic(state.selectedTopic?.id)
    const goGame = state.gameMode !== 'arcade' && topicHasGame
    const wrongCount = finalResult.total - finalResult.correct

    return (
      <GameLayout>
        <div className="min-h-screen px-4 py-6">
          <div className="max-w-2xl mx-auto">
            <button
              onClick={() => navigate('/levelmap')}
              className="inline-flex items-center gap-2 text-white/60 hover:text-white font-body text-sm mb-4 transition-colors"
            >
              <ChevronLeft size={16} /> Kembali ke Peta Level
            </button>

            {/* Score Summary Card */}
            <div className="rounded-2xl bg-[#1F173D] border border-white/10 p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <div className="font-body text-xs uppercase tracking-wider text-white/50 mb-1">
                    Ringkasan Kuis · {state.selectedTopic.title}
                  </div>
                  <h2 className="font-body font-extrabold text-2xl text-white">
                    Skor Akhir: <span className="text-[#FFD700]">{finalResult.score}</span> <span className="text-base text-white/50 font-normal">/ 100</span>
                  </h2>
                </div>
                <div className="flex gap-3">
                  <div className="px-4 py-2 rounded-xl bg-green-500/15 border border-green-500/30 text-center">
                    <div className="font-body font-extrabold text-lg text-green-400">{finalResult.correct}</div>
                    <div className="font-body text-xs text-green-300/80">Benar</div>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-red-500/15 border border-red-500/30 text-center">
                    <div className="font-body font-extrabold text-lg text-red-400">{wrongCount}</div>
                    <div className="font-body text-xs text-red-300/80">Salah</div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  onClick={() => navigate(goGame ? '/minigame' : '/results')}
                  size="lg"
                  className="flex-1"
                >
                  {goGame ? '🎮 Lanjut ke Ice Breaking' : '🏆 Lihat Hasil Akhir'}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate('/levelmap')}
                  size="lg"
                >
                  Kembali ke Peta Level
                </Button>
              </div>
            </div>

            {/* Question Review List (Quizizz style) */}
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-body font-bold text-white text-base">
                Preview & Pembahasan Soal ({finalResult.total})
              </h3>
            </div>

            <div className="space-y-3">
              {finalResult.results.map((r, i) => (
                <div
                  key={i}
                  className={`rounded-2xl bg-[#1F173D] border-l-4 p-4 sm:p-5 border border-white/10 ${
                    r.isCorrect ? 'border-l-green-500' : 'border-l-red-500'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="font-body text-xs font-bold text-white/50">Soal {i + 1}</span>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-body font-bold ${
                      r.isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {r.isCorrect ? <><CheckCircle2 size={13} /> Benar</> : <><XCircle size={13} /> Salah</>}
                    </span>
                  </div>

                  <p className="font-body font-bold text-white text-sm sm:text-base mb-3">
                    {r.questionText}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body mb-2">
                    <div className={`p-2.5 rounded-xl border ${
                      r.isCorrect
                        ? 'bg-green-500/10 border-green-500/30 text-green-300'
                        : 'bg-red-500/10 border-red-500/30 text-red-300'
                    }`}>
                      <span className="text-white/50 block mb-0.5">Jawaban Kamu:</span>
                      <span className="font-bold">{r.userAnswerText}</span>
                    </div>
                    {!r.isCorrect && (
                      <div className="p-2.5 rounded-xl bg-green-500/10 border border-green-500/30 text-green-300">
                        <span className="text-white/50 block mb-0.5">Jawaban Benar:</span>
                        <span className="font-bold">{r.correctAnswerText}</span>
                      </div>
                    )}
                  </div>

                  {r.explanation && (
                    <div className="mt-2 pt-2 border-t border-white/10 font-body text-xs text-white/70">
                      <span className="font-bold text-white/90">Pembahasan:</span> {r.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </GameLayout>
    )
  }

  if (!currentQ) return null

  const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100)

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-5 flex flex-col">
        <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col">
          {/* Top Quizizz-style bar */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <button
              onClick={() => navigate('/levelmap')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#261D45] hover:bg-[#322659] border border-white/10 text-white/80 font-body text-xs font-semibold transition-colors"
            >
              <ChevronLeft size={16} /> Kembali
            </button>

            <div className="flex items-center gap-2">
              {streak >= 2 && (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-300 font-body font-bold text-xs">
                  <Flame size={14} /> {streak} Streak
                </span>
              )}
              <span className="px-3.5 py-1.5 rounded-xl bg-[#261D45] border border-white/10 font-body font-bold text-white text-xs">
                {currentIdx + 1} / {questions.length}
              </span>
            </div>
          </div>

          {/* Clean progress bar */}
          <div className="w-full h-2.5 bg-[#1B1435] rounded-full overflow-hidden mb-5 border border-white/5">
            <div
              className="h-full bg-[#FFD700] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col"
            >
              <div className="rounded-2xl bg-[#1F173D] border-2 border-white/10 p-6 sm:p-8 mb-5 text-center shadow-lg">
                <div className="text-xs font-body font-bold uppercase tracking-wider text-white/40 mb-2">
                  {state.selectedTopic.title}
                </div>
                <h2 className="font-body font-extrabold text-white text-lg sm:text-2xl leading-relaxed">
                  {currentQ.question}
                </h2>
              </div>

              {/* Answer Options */}
              {currentQ.type === 'drag_drop' ? (
                <DragDrop question={currentQ} onAnswer={handleAnswer} answered={answered} />
              ) : currentQ.type === 'listen_choose' ? (
                <ListenAndChoose question={currentQ} onAnswer={handleAnswer} answered={answered} />
              ) : (
                <MultipleChoice question={currentQ} onAnswer={handleAnswer} answered={answered} />
              )}

              {/* Immediate Feedback Banner */}
              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-5 rounded-2xl p-4 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    answered.isCorrect
                      ? 'bg-green-500/15 border-green-500/50'
                      : 'bg-red-500/15 border-red-500/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {answered.isCorrect
                      ? <CheckCircle2 size={24} className="text-green-400 flex-shrink-0 mt-0.5" />
                      : <XCircle size={24} className="text-red-400 flex-shrink-0 mt-0.5" />}
                    <div>
                      <div className={`font-body font-extrabold text-sm ${answered.isCorrect ? 'text-green-300' : 'text-red-300'}`}>
                        {answered.isCorrect ? 'Jawaban Benar!' : 'Kurang Tepat'}
                      </div>
                      {answered.explanation && (
                        <p className="font-body text-xs sm:text-sm text-white/80 mt-0.5">
                          {answered.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                  <Button variant="primary" onClick={goNext} size="lg" className="sm:w-auto w-full flex-shrink-0">
                    <span className="inline-flex items-center gap-2">
                      {isLast ? 'Lihat Hasil' : 'Soal Berikutnya'} <ArrowRight size={16} />
                    </span>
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
