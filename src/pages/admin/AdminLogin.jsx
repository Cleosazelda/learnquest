import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, Mail, Eye, EyeOff, GraduationCap } from 'lucide-react'
import Button from '../../components/ui/Button'
import { signInAdmin } from '../../lib/supabase'
import { isSupabaseConfigured } from '../../lib/supabase'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!isSupabaseConfigured) {
      // Dev mode: accept demo credentials
      if (email === 'admin@learnquest.id' && password === 'admin123') {
        sessionStorage.setItem('admin_authenticated', 'true')
        navigate('/admin/dashboard')
      } else {
        setError('Supabase belum dikonfigurasi. Gunakan: admin@learnquest.id / admin123')
      }
      setLoading(false)
      return
    }

    const { data, error: loginError } = await signInAdmin(email, password)
    if (loginError) {
      setError(loginError.message)
    } else {
      navigate('/admin/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-quest-gradient flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 150 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-quest-purple/30 border border-quest-purple/50 mb-4">
            <GraduationCap size={32} className="text-quest-gold" />
          </div>
          <h1 className="font-pixel text-quest-gold text-lg mb-2">Teacher Login</h1>
          <p className="font-body text-white/50 text-sm">LearnQuest Admin Dashboard</p>
        </div>

        <div className="glass-card p-8 border border-quest-purple/30">
          {!isSupabaseConfigured && (
            <div className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <p className="font-body text-amber-400 text-xs">
                ⚠️ Mode Demo · Gunakan: <strong>admin@learnquest.id</strong> / <strong>admin123</strong>
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="font-body text-white/60 text-xs mb-1 block">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@learnquest.id"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border-2 border-white/10
                             font-body text-white placeholder-white/20 text-sm
                             focus:outline-none focus:border-quest-purple transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="font-body text-white/60 text-xs mb-1 block">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  id="admin-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-white/5 border-2 border-white/10
                             font-body text-white placeholder-white/20 text-sm
                             focus:outline-none focus:border-quest-purple transition-colors"
                />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30">
                <p className="font-body text-red-400 text-xs">{error}</p>
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
              {loading ? '⏳ Masuk...' : '🔐 Login'}
            </Button>
          </form>
        </div>

        <div className="text-center mt-6">
          <button onClick={() => navigate('/')} className="font-body text-white/30 text-xs hover:text-white/60">
            ← Kembali ke Landing
          </button>
        </div>
      </motion.div>
    </div>
  )
}
