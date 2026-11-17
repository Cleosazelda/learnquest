import { useNavigate, useLocation } from 'react-router-dom'
import { ChevronLeft, Trophy } from 'lucide-react'
import { useGame } from '../../store/GameContext'

export default function Navbar({ title, showBack = true, showScore = false }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { state } = useGame()

  const handleBack = () => navigate(-1)

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass-card border-b border-white/10 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={handleBack}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ChevronLeft size={20} className="text-white" />
            </button>
          )}
          <h1 className="font-pixel text-xs text-quest-gold truncate max-w-[200px] sm:max-w-xs">
            {title || 'LearnQuest'}
          </h1>
        </div>
        {showScore && (
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-quest-gold" />
            <span className="font-pixel text-xs text-quest-gold">
              {state.quizScore + state.gameScore}
            </span>
          </div>
        )}
        {state.selectedGrade && (
          <div className="text-xs font-body text-white/50">
            {state.selectedGrade.name}
            {state.selectedSubject && ` › ${state.selectedSubject.name}`}
          </div>
        )}
      </div>
    </nav>
  )
}
