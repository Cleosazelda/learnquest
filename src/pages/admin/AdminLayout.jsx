import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, FilePlus2, GraduationCap, ShieldCheck, LogOut, Menu, X, MonitorPlay, ArrowLeft } from 'lucide-react'
import { isSupabaseConfigured, getAdminSession, signOutAdmin } from '../../lib/supabase'
import { getEncryptedTeacherSession, touchTeacherSession, clearTeacherSession } from '../../lib/security/authSecurity'

const navItems = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/data', icon: FilePlus2, label: 'Kelola Data & Kuis' },
  { path: '/admin/security', icon: ShieldCheck, label: 'Keamanan & Audit' },
]

function useAdminAuth() {
  const [state, setState] = useState({ status: 'loading', session: null })
  useEffect(() => {
    const check = async () => {
      if (!isSupabaseConfigured) {
        const encSession = await getEncryptedTeacherSession()
        if (encSession?.user) {
          setState({ status: 'ok', session: encSession })
          return
        }
        setState({ status: 'denied', session: null })
        return
      }
      const supaSession = await getAdminSession()
      if (supaSession) {
        setState({
          status: 'ok',
          session: {
            user: {
              sub: supaSession.user.id,
              email: supaSession.user.email,
              name: supaSession.user.email,
              role: 'admin',
              assignedSubjects: ['*'],
              assignedGrades: ['*'],
              mfaVerified: true,
              authMethod: 'supabase-jwt',
            },
          },
        })
      } else {
        setState({ status: 'denied', session: null })
      }
    }
    check()
  }, [])
  return state
}

export default function AdminLayout() {
  const { status, session } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Rolling idle timeout refresh on user interaction
  useEffect(() => {
    if (status !== 'ok' || isSupabaseConfigured) return
    const onActivity = () => {
      touchTeacherSession()
    }
    window.addEventListener('click', onActivity)
    window.addEventListener('keydown', onActivity)
    return () => {
      window.removeEventListener('click', onActivity)
      window.removeEventListener('keydown', onActivity)
    }
  }, [status])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-quest-gradient flex items-center justify-center">
        <div className="text-quest-gold font-pixel text-xs animate-pulse">Memverifikasi Sesi Terenkripsi...</div>
      </div>
    )
  }

  if (status === 'denied') return <Navigate to="/admin" replace />

  const handleSignOut = async () => {
    if (!isSupabaseConfigured) {
      await clearTeacherSession('LOGOUT')
    } else {
      await signOutAdmin()
    }
    navigate('/admin')
  }

  const currentUser = session?.user

  return (
    <div className="min-h-screen bg-quest-gradient flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-quest-navy/95 backdrop-blur-md border-r border-white/10 flex flex-col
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
              <div className="font-body text-white/40 text-xs">Panel Guru</div>
            </div>
          </div>
          {currentUser && (
            <div className="mt-3 p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-body">
              <div className="font-bold text-white truncate">{currentUser.name}</div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="px-1.5 py-0.5 rounded bg-quest-purple/40 text-purple-200 text-[10px] font-bold uppercase">
                  {currentUser.role}
                </span>
                <span className="text-white/50 text-[10px] truncate">
                  {currentUser.assignedSubjects?.includes('*') ? 'Semua Mapel' : currentUser.assignedSubjects?.join(', ')}
                </span>
              </div>
            </div>
          )}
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
                className={`admin-sidebar-link w-full text-left ${active ? 'active' : ''}`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Student preview & Sign out */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-xl font-body text-quest-gold hover:bg-quest-gold/10 transition-colors text-sm"
          >
            <MonitorPlay size={16} /> Mode Siswa (Layar)
          </button>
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
        <header className="sticky top-0 z-30 glass-card border-b border-white/10 px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(s => !s)} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 lg:hidden">
              {sidebarOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
            </button>
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 font-body text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Kembali
            </button>
            <span className="font-pixel text-quest-gold text-xs hidden sm:inline">Panel Guru · LearnQuest</span>
          </div>
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-quest-gold/15 hover:bg-quest-gold/25 border border-quest-gold/30 text-quest-gold font-body text-xs transition-colors"
          >
            <MonitorPlay size={14} /> Mode Siswa
          </button>
        </header>

        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 p-4 sm:p-6 overflow-auto"
        >
          <Outlet context={{ currentUser, session }} />
        </motion.main>
      </div>
    </div>
  )
}
