import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { GameProvider } from './store/GameContext'

// Student pages
import Landing from './pages/Landing'
import GradeSelect from './pages/GradeSelect'
import SubjectSelect from './pages/SubjectSelect'
import TopicSelect from './pages/TopicSelect'
import Learning from './pages/Learning'
import Quiz from './pages/Quiz'
import MiniGame from './pages/MiniGame'
import Results from './pages/Results'
import Nickname from './pages/Nickname'
import Leaderboard from './pages/Leaderboard'

// Admin pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminGrades from './pages/admin/AdminGrades'
import AdminSubjects from './pages/admin/AdminSubjects'
import AdminTopics from './pages/admin/AdminTopics'
import AdminMaterials from './pages/admin/AdminMaterials'
import AdminQuestions from './pages/admin/AdminQuestions'
import AdminGames from './pages/admin/AdminGames'
import AdminLeaderboard from './pages/admin/AdminLeaderboard'

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <AnimatePresence mode="wait">
          <Routes>
            {/* Student flow */}
            <Route path="/" element={<Landing />} />
            <Route path="/grade" element={<GradeSelect />} />
            <Route path="/subject" element={<SubjectSelect />} />
            <Route path="/topic" element={<TopicSelect />} />
            <Route path="/learn" element={<Learning />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/minigame" element={<MiniGame />} />
            <Route path="/results" element={<Results />} />
            <Route path="/nickname" element={<Nickname />} />
            <Route path="/leaderboard" element={<Leaderboard />} />

            {/* Admin login standalone */}
            <Route path="/admin" element={<AdminLogin />} />

            {/* Admin dashboard - nested under /admin/* via layout */}
            <Route path="/admin/*" element={<AdminLayout />}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="grades" element={<AdminGrades />} />
              <Route path="subjects" element={<AdminSubjects />} />
              <Route path="topics" element={<AdminTopics />} />
              <Route path="materials" element={<AdminMaterials />} />
              <Route path="questions" element={<AdminQuestions />} />
              <Route path="games" element={<AdminGames />} />
              <Route path="leaderboard" element={<AdminLeaderboard />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </BrowserRouter>
    </GameProvider>
  )
}
