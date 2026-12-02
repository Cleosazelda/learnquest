import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, AlertCircle } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import Button from '../components/ui/Button'
import { useGame } from '../store/GameContext'
import { submitScore } from '../lib/supabase'
import { addLeaderboardEntry } from '../lib/dataStore'

export default function Nickname() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()
  const [nickname, setNickname] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const total = (state.quizScore || 0) + (state.gameScore || 0)

  const validate = (val) => {
    if (val.length < 3) return 'Nickname minimal 3 karakter'
    if (val.length > 20) return 'Nickname maksimal 20 karakter'
    if (!/^[a-zA-Z0-9_\- ]+$/.test(val)) return 'Hanya huruf, angka, spasi, _ dan - yang diizinkan'
    return ''
  }

  const handleChange = (e) => {
    setNickname(e.target.value)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmed = nickname.trim()
    const err = validate(trimmed)
    if (err) { setError(err); return }

    setLoading(true)
    dispatch({ type: 'SET_NICKNAME', payload: trimmed })

    const payload = {
      nickname: trimmed,
      grade_id: state.selectedGrade?.id,
      subject_id: state.selectedSubject?.id,
      topic_id: state.selectedTopic?.id,
      quiz_score: Math.min(100, Math.max(0, Math.round(state.quizScore))),
      game_score: Math.min(100, Math.max(0, Math.round(state.gameScore))),
    }

    const { data, error: submitErr } = await submitScore(payload)

    if (submitErr) {
      console.warn('Submit error (using local):', submitErr)
    }

    // Store in persistent local leaderboard for display
    const savedEntry = addLeaderboardEntry({ ...payload, total_score: total, id: data?.id || Date.now() })
    dispatch({
      type: 'SET_LEADERBOARD_ENTRY',
      payload: savedEntry,
    })

    setLoading(false)
    navigate('/leaderboard')
  }

  return (
    <GameLayout>
      <div className="min-h-screen flex items-center justify-center px-4 py-8">
        <div className="max-w-md w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 150 }}
          >
            {/* Score preview */}
            <div className="glass-card p-6 text-center mb-6 border border-quest-gold/30">
              <div className="text-4xl mb-3">🏆</div>
              <h2 className="font-pixel text-quest-gold text-sm mb-2">Skor Kamu</h2>
              <div className="font-pixel text-5xl text-quest-gold mb-1">{total}</div>
              <div className="font-body text-white/50 text-xs">/ 200 poin</div>
              <div className="flex justify-center gap-6 mt-4 text-xs font-body text-white/50">
                <span>Quiz: {state.quizScore}</span>
                <span>Game: {state.gameScore}</span>
              </div>
            </div>

            {/* Nickname form */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <User size={18} className="text-quest-gold" />
                <h3 className="font-pixel text-quest-gold text-xs">Masukkan Nickname</h3>
              </div>
              <p className="font-body text-white/50 text-sm mb-6">
                Nama kamu akan muncul di Leaderboard. Pilih nama yang keren!
              </p>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    id="nickname-input"
                    type="text"
                    value={nickname}
                    onChange={handleChange}
                    placeholder="contoh: BintangSenja99"
                    maxLength={20}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border-2 border-white/20
                               font-body text-white placeholder-white/30 text-sm
                               focus:outline-none focus:border-quest-gold transition-colors"
                    autoFocus
                    disabled={loading}
                  />
                  <div className="flex justify-between mt-1">
                    {error ? (
                      <div className="flex items-center gap-1 text-red-400 text-xs">
                        <AlertCircle size={12} />
                        {error}
                      </div>
                    ) : <div />}
                    <div className="text-xs text-white/30">{nickname.length}/20</div>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading || nickname.trim().length < 3}
                  className="w-full"
                >
                  {loading ? '⏳ Menyimpan...' : '🏅 Submit ke Leaderboard!'}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </GameLayout>
  )
}
