import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, GraduationCap, BookOpen, FileText, HelpCircle, Gamepad2, Trophy, LogOut, Menu, X } from 'lucide-react'
import { isSupabaseConfigured, getAdminSession, signOutAdmin } from '../../lib/supabase'

const navItems = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/grades', icon: GraduationCap, label: 'Kelas' },
  { path: '/admin/subjects', icon: BookOpen, label: 'Mata Pelajaran' },
  { path: '/admin/topics', icon: FileText, label: 'Topik' },
  { path: '/admin/materials', icon: BookOpen, label: 'Materi' },
  { path: '/admin/questions', icon: HelpCircle, label: 'Bank Soal' },
  { path: '/admin/games', icon: Gamepad2, label: 'Mini Games' },
  { path: '/admin/leaderboard', icon: Trophy, label: 'Leaderboard' },
]

function useAdminAuth() {
  const [auth, setAuth] = useState(null) // null=loading, true=ok, false=denied
  useEffect(() => {
    const check = async () => {
      if (!isSupabaseConfigured) {
        const demo = sessionStorage.getItem('admin_authenticated')
        setAuth(demo === 'true')
        return
      }
      const session = await getAdminSession()
      setAuth(!!session)
    }
    check()
  }, [])
  return auth
}

export default function AdminLayout() {
  const auth = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (auth === null) return (
    <div className="min-h-screen bg-quest-gradient flex items-center justify-center">
      <div className="text-quest-gold font-pixel text-xs animate-pulse">Loading...</div>
    </div>
  )

  if (!auth) return <Navigate to="/admin" replace />

  const handleSignOut = async () => {
    if (!isSupabaseConfigured) {
      sessionStorage.removeItem('admin_authenticated')
    } else {
      await signOutAdmin()
    }
    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-quest-gradient flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-quest-navy/90 backdrop-blur-md border-r border-white/10 flex flex-col
        transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0`}>
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-quest-purple/40 flex items-center justify-center">
              <GraduationCap size={18} className="text-quest-gold" />
            </div>
            <div>
              <div className="font-pixel text-quest-gold text-xs">LearnQuest</div>
              <div className="font-body text-white/40 text-xs">Admin Panel</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const Icon = item.icon
            const active = location.pathname === item.path
            return (
              <button
                key={item.path}
                onClick={() => { navigate(item.path); setSidebarOpen(false) }}
                className={`admin-sidebar-link w-full text-left ${
                  active ? 'active' : ''
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Sign out */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-xl font-body text-red-400 hover:bg-red-500/10 transition-colors text-sm"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 glass-card border-b border-white/10 px-4 py-3 flex items-center gap-4 lg:hidden">
          <button onClick={() => setSidebarOpen(s => !s)} className="p-2 rounded-xl bg-white/10 hover:bg-white/20">
            {sidebarOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
          </button>
          <span className="font-pixel text-quest-gold text-xs">Admin Dashboard</span>
        </header>

        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 p-4 sm:p-6 overflow-auto"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  )
}
