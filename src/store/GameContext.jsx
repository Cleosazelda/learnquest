import { createContext, useContext, useReducer } from 'react'

const GameContext = createContext(null)

const initialState = {
  gameMode: 'adventure',         // 'adventure' | 'arcade'
  selectedGrade: null,
  selectedSubject: null,
  selectedTopic: null,           // the level/topic object
  quizScore: 0,
  gameScore: 0,
  quizResults: [],
  nickname: '',
  currentLeaderboardEntry: null,
  arcadeGrade: null,             // for game arcade flow
  arcadeSubject: null,
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'SET_MODE':
      // Only full reset when switching modes from landing page
      return { ...initialState, gameMode: action.payload }
    case 'SET_GRADE':
      return { ...initialState, gameMode: state.gameMode, selectedGrade: action.payload }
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
    case 'SET_ARCADE_GRADE':
      return { ...state, arcadeGrade: action.payload }
    case 'SET_ARCADE_SUBJECT':
      return { ...state, arcadeSubject: action.payload }
    case 'RESET_SCORES':
      // Reset only quiz/game scores (for replaying same topic)
      return { ...state, quizScore: 0, gameScore: 0, quizResults: [], currentLeaderboardEntry: null }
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
