import { createContext, useContext, useReducer } from 'react'

const GameContext = createContext(null)

const initialState = {
  selectedGrade: null,   // { id, name, level }
  selectedSubject: null, // { id, name, icon, color }
  selectedTopic: null,   // { id, title, difficulty }
  quizScore: 0,
  gameScore: 0,
  quizResults: [],       // per-question results after validation
  nickname: '',
  currentLeaderboardEntry: null,
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'SET_GRADE':
      return { ...initialState, selectedGrade: action.payload }
    case 'SET_SUBJECT':
      return { ...state, selectedSubject: action.payload }
    case 'SET_TOPIC':
      return { ...state, selectedTopic: action.payload }
    case 'SET_QUIZ_RESULT':
      return { ...state, quizScore: action.payload.score, quizResults: action.payload.results }
    case 'SET_GAME_SCORE':
      return { ...state, gameScore: action.payload }
    case 'SET_NICKNAME':
      return { ...state, nickname: action.payload }
    case 'SET_LEADERBOARD_ENTRY':
      return { ...state, currentLeaderboardEntry: action.payload }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}
