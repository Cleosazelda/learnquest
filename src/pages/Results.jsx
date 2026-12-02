import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RotateCcw, ChevronRight, ChevronLeft, Map, CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import ScoreDisplay from '../components/game/ScoreDisplay'
import StarRating from '../components/game/StarRating'
import Button from '../components/ui/Button'
import { useGame } from '../store/GameContext'

export default function Results() {
  const navigate = useNavigate()
  const { state } = useGame()
  const [showReview, setShowReview] = useState(true)

  const quizScore = state.quizScore || 0
  const quizResults = state.quizResults || []
  const correctCount = quizResults.filter(r => r.isCorrect).length

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-white/60 hover:text-white font-body text-sm mb-5 transition-colors"
          >
            <ChevronLeft size={16} /> Kembali
          </button>

          {/* Header Summary */}
          <div className="rounded-2xl bg-[#1F173D] border border-white/10 p-6 text-center mb-5">
            <div className="font-body text-xs uppercase tracking-wider text-white/50 mb-1">
              {state.selectedSubject?.name} · {state.selectedGrade?.name}
            </div>
            <h1 className="font-body font-extrabold text-white text-xl sm:text-2xl mb-4">
              {state.selectedTopic?.title || 'Hasil Belajar'}
            </h1>

            <ScoreDisplay quizScore={quizScore} />

            <div className="mt-4 flex flex-col items-center gap-2">
              <StarRating score={quizScore} maxScore={100} />
              {quizResults.length > 0 && (
                <p className="font-body text-xs text-white/60">
                  {correctCount} benar dari {quizResults.length} soal
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <Button
              variant="primary"
              onClick={() => navigate('/levelmap')}
              className="w-full"
              size="lg"
              icon={<Map size={18} />}
            >
              Peta Level
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/subject')}
              className="w-full"
              size="lg"
              icon={<RotateCcw size={16} />}
            >
              Ganti Mapel
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="w-full"
              size="lg"
              icon={<ChevronRight size={16} />}
            >
              Beranda
            </Button>
          </div>

          {/* Quizizz-style Question Review */}
          {quizResults.length > 0 && (
            <div>
              <button
                onClick={() => setShowReview(s => !s)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#261D45] border border-white/10 font-body font-bold text-white text-sm mb-3"
              >
                <span>Preview Soal & Jawaban ({quizResults.length} Soal)</span>
                {showReview ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {showReview && (
                <div className="space-y-3">
                  {quizResults.map((r, i) => (
                    <div
                      key={i}
                      className={`rounded-2xl bg-[#1F173D] border border-white/10 border-l-4 p-4 ${
                        r.isCorrect ? 'border-l-green-500' : 'border-l-red-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-body text-xs font-bold text-white/50">Soal {i + 1}</span>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-body font-bold ${
                          r.isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {r.isCorrect ? <><CheckCircle2 size={13} /> Benar</> : <><XCircle size={13} /> Salah</>}
                        </span>
                      </div>

                      <p className="font-body font-bold text-white text-sm mb-3">{r.questionText}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body">
                        <div className={`p-2.5 rounded-xl border ${
                          r.isCorrect
                            ? 'bg-green-500/10 border-green-500/30 text-green-300'
                            : 'bg-red-500/10 border-red-500/30 text-red-300'
                        }`}>
                          <span className="text-white/50 block mb-0.5">Jawaban Kamu:</span>
                          <span className="font-bold">{r.userAnswerText || '-'}</span>
                        </div>
                        {!r.isCorrect && (
                          <div className="p-2.5 rounded-xl bg-green-500/10 border border-green-500/30 text-green-300">
                            <span className="text-white/50 block mb-0.5">Jawaban Benar:</span>
                            <span className="font-bold">{r.correctAnswerText || '-'}</span>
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
              )}
            </div>
          )}
        </div>
      </div>
    </GameLayout>
  )
}
