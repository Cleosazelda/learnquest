import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { GameProvider } from './store/GameContext'

// Student pages
import Landing from './pages/Landing'
import GradeSelect from './pages/GradeSelect'
import SubjectSelect from './pages/SubjectSelect'
import TopicSelect from './pages/TopicSelect'
import LevelMap from './pages/LevelMap'
import GameArcade from './pages/GameArcade'
import Learning from './pages/Learning'
import Quiz from './pages/Quiz'
import MiniGame from './pages/MiniGame'
import Results from './pages/Results'

// Admin pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminData from './pages/admin/AdminData'
import AdminSecurity from './pages/admin/AdminSecurity'
import AdminGrades from './pages/admin/AdminGrades'
import AdminSubjects from './pages/admin/AdminSubjects'
import AdminMaterials from './pages/admin/AdminMaterials'
import AdminQuestions from './pages/admin/AdminQuestions'
import AdminGames from './pages/admin/AdminGames'

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          {/* Student flow */}
          <Route path="/" element={<Landing />} />
          <Route path="/grade" element={<GradeSelect />} />
          <Route path="/subject" element={<SubjectSelect />} />
          <Route path="/topic" element={<TopicSelect />} />
          <Route path="/levelmap" element={<LevelMap />} />
          <Route path="/arcade" element={<GameArcade />} />
          <Route path="/learn" element={<Learning />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/minigame" element={<MiniGame />} />
          <Route path="/results" element={<Results />} />

          {/* Admin login standalone */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin dashboard - protected routes via AdminLayout */}
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/data" element={<AdminData />} />
            <Route path="/admin/security" element={<AdminSecurity />} />
            <Route path="/admin/levels" element={<AdminData />} />
            <Route path="/admin/topics" element={<AdminData />} />
            <Route path="/admin/grades" element={<AdminGrades />} />
            <Route path="/admin/subjects" element={<AdminSubjects />} />
            <Route path="/admin/materials" element={<AdminMaterials />} />
            <Route path="/admin/questions" element={<AdminQuestions />} />
            <Route path="/admin/games" element={<AdminGames />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  )
}
