import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, Mail, Eye, EyeOff, GraduationCap, ShieldCheck, KeyRound, AlertTriangle } from 'lucide-react'
import Button from '../../components/ui/Button'
import { signInAdmin, isSupabaseConfigured } from '../../lib/supabase'
import {
  getOrCreateCsrfToken,
  getLoginAttemptStatus,
  verifyDemoCredentials,
  generateMfaOtp,
  createEncryptedTeacherSession,
  loginWithSchoolOidc,
} from '../../lib/security/authSecurity'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [csrfToken, setCsrfToken] = useState('')

  // Progressive CAPTCHA after 2 failed attempts
  const [requiresCaptcha, setRequiresCaptcha] = useState(false)
  const [captchaNums, setCaptchaNums] = useState([3, 4])
  const [captchaAnswer, setCaptchaAnswer] = useState('')

  // 2FA / MFA Step
  const [mfaStep, setMfaStep] = useState(false)
  const [pendingUser, setPendingUser] = useState(null)
  const [expectedOtp, setExpectedOtp] = useState('')
  const [otpInput, setOtpInput] = useState('')

  useEffect(() => {
    setCsrfToken(getOrCreateCsrfToken())
  }, [])

  const refreshCaptcha = () => {
    const a = Math.floor(Math.random() * 9) + 1
    const b = Math.floor(Math.random() * 9) + 1
    setCaptchaNums([a, b])
    setCaptchaAnswer('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const status = getLoginAttemptStatus(email)
    if (status.locked) {
      const mins = Math.ceil(status.remainingMs / 60000)
      setError(`Akun dikunci sementara (brute-force protection). Coba lagi dalam ${mins} menit.`)
      return
    }

    if (requiresCaptcha || status.requiresCaptcha) {
      setRequiresCaptcha(true)
      if (Number(captchaAnswer) !== captchaNums[0] + captchaNums[1]) {
        setError('Verifikasi CAPTCHA salah. Hitung penjumlahan dengan benar.')
        refreshCaptcha()
        return
      }
    }

    setLoading(true)

    if (!isSupabaseConfigured) {
      const res = await verifyDemoCredentials(email, password, csrfToken)
      if (res.error) {
        setError(res.error.message)
        if (res.error.requiresCaptcha) {
          setRequiresCaptcha(true)
          refreshCaptcha()
        }
        setLoading(false)
        return
      }

      // Proceed to 2FA / OTP step
      const code = generateMfaOtp()
      setPendingUser(res.user)
      setExpectedOtp(code)
      setOtpInput('')
      setMfaStep(true)
      setLoading(false)
      return
    }

    const { error: loginError } = await signInAdmin(email, password)
    if (loginError) {
      setError(loginError.message)
    } else {
      navigate('/admin/dashboard')
    }
    setLoading(false)
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    setError('')
    if (otpInput.trim() !== expectedOtp) {
      setError('Kode 2FA/OTP tidak sesuai. Periksa kembali kode 6 digit.')
      return
    }
    setLoading(true)
    await createEncryptedTeacherSession(pendingUser, { authMethod: 'password+sha256+2fa' })
    setLoading(false)
    navigate('/admin/dashboard')
  }

  const handleOidcLogin = async (preset) => {
    setError('')
    setLoading(true)
    const res = await loginWithSchoolOidc('google', preset)
    setLoading(false)
    if (res.error) {
      setError(res.error.message)
      return
    }
    if (res.mode === 'oidc-sso') {
      navigate('/admin/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-quest-gradient flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 150 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-quest-purple/30 border border-quest-purple/50 mb-3">
            <GraduationCap size={28} className="text-quest-gold" />
          </div>
          <h1 className="font-pixel text-quest-gold text-base mb-1">Teacher Login</h1>
          <p className="font-body text-white/55 text-xs">
            Dilindungi SHA-256 · Rate Limit · CSRF · 2FA · OAuth 2.0 PKCE + OIDC
          </p>
        </div>

        <div className="rounded-2xl bg-[#1F173D] p-6 sm:p-7 border border-quest-purple/40 shadow-xl">
          {!mfaStep ? (
            <>
              {!isSupabaseConfigured && (
                <div className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-body text-amber-300 space-y-1">
                  <div className="font-bold">Akun Demo (RBAC & ABAC):</div>
                  <div>• Admin (Semua Mapel): <strong>admin@learnquest.id</strong> / <strong>admin123</strong></div>
                  <div>• Guru Matematika (ABAC): <strong>guru.mtk@learnquest.id</strong> / <strong>guru123</strong></div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="csrf_token" value={csrfToken} />

                <div>
                  <label className="font-body text-white/70 text-xs mb-1 block">Email Guru / Admin</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                    <input
                      id="admin-email"
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="admin@learnquest.id"
                      required
                      autoComplete="username"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#161032] border border-white/20
                                 font-body text-white placeholder-white/25 text-sm
                                 focus:outline-none focus:border-quest-purple transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-body text-white/70 text-xs mb-1 block">Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                    <input
                      id="admin-password"
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      autoComplete="current-password"
                      className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#161032] border border-white/20
                                 font-body text-white placeholder-white/25 text-sm
                                 focus:outline-none focus:border-quest-purple transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(s => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80"
                    >
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {requiresCaptcha && (
                  <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-400/30">
                    <label className="font-body text-orange-300 text-xs font-bold mb-1.5 flex items-center gap-1.5">
                      <AlertTriangle size={14} /> Verifikasi Keamanan (CAPTCHA):
                    </label>
                    <div className="flex items-center gap-3">
                      <span className="font-pixel text-white text-xs bg-[#161032] px-3 py-2 rounded-lg border border-white/15">
                        {captchaNums[0]} + {captchaNums[1]} = ?
                      </span>
                      <input
                        type="number"
                        required
                        value={captchaAnswer}
                        onChange={e => setCaptchaAnswer(e.target.value)}
                        placeholder="Hasil"
                        className="flex-1 px-3 py-2 rounded-lg bg-[#161032] border border-white/20 text-white text-sm"
                      />
                    </div>
                  </div>
                )}

                {error && (
                  <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40">
                    <p className="font-body text-red-300 text-xs">{error}</p>
                  </div>
                )}

                <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
                  {loading ? '⏳ Memverifikasi...' : '🔐 Login & Verifikasi 2FA'}
                </Button>
              </form>

              {/* OAuth 2.0 PKCE + OIDC SSO */}
              <div className="mt-5 pt-5 border-t border-white/10">
                <div className="text-center font-body text-white/50 text-xs mb-3">
                  atau masuk via <strong>OAuth 2.0 (PKCE) + OpenID Connect</strong>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleOidcLogin('admin')}
                    className="px-3 py-2.5 rounded-xl bg-[#261D45] hover:bg-[#322659] border border-white/15 text-white font-body text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ShieldCheck size={14} className="text-quest-gold" /> SSO Admin (OIDC)
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleOidcLogin('teacher')}
                    className="px-3 py-2.5 rounded-xl bg-[#261D45] hover:bg-[#322659] border border-white/15 text-white font-body text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ShieldCheck size={14} className="text-[#00E5FF]" /> SSO Guru MTK (OIDC)
                  </button>
                </div>
              </div>
            </>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-green-500/20 text-green-400 mb-2">
                  <KeyRound size={22} />
                </div>
                <h2 className="font-body font-bold text-white text-base">Verifikasi 2-Faktor (2FA / OTP)</h2>
                <p className="font-body text-white/60 text-xs mt-1">
                  Masukkan kode OTP 6 digit untuk <strong>{pendingUser?.email}</strong>
                </p>
              </div>

              {/* Simulated OTP delivery box for demo */}
              <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-400/30 text-center">
                <div className="font-body text-blue-300 text-xs mb-1">Kode OTP (Simulasi Email/Authenticator):</div>
                <div className="font-pixel text-quest-gold text-lg tracking-widest">{expectedOtp}</div>
              </div>

              <input
                id="admin-otp"
                type="text"
                maxLength={6}
                required
                value={otpInput}
                onChange={e => setOtpInput(e.target.value.replace(/\D/g, ''))}
                placeholder="Masukkan 6 digit OTP"
                className="w-full px-4 py-3 rounded-xl bg-[#161032] border border-white/20 text-center font-pixel text-white text-base tracking-widest focus:outline-none focus:border-quest-gold"
                autoFocus
              />

              {error && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40">
                  <p className="font-body text-red-300 text-xs">{error}</p>
                </div>
              )}

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  className="flex-1"
                  onClick={() => { setMfaStep(false); setPendingUser(null); setError('') }}
                >
                  Batal
                </Button>
                <Button type="submit" variant="primary" className="flex-1" disabled={loading}>
                  Verifikasi & Masuk
                </Button>
              </div>
            </form>
          )}
        </div>

        <div className="text-center mt-5">
          <button onClick={() => navigate('/')} className="font-body text-white/40 text-xs hover:text-white/75">
            ← Kembali ke Mode Siswa
          </button>
        </div>
      </motion.div>
    </div>
  )
}
