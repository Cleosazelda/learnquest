import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ShieldCheck, Lock, KeyRound, FileSearch, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react'
import Button from '../../components/ui/Button'
import { getAuditLogs, verifyAuditChain, clearAuditLogs } from '../../lib/security/auditTrail'
import { ROLE_PERMISSIONS, authorize } from '../../lib/security/rbacAbac'

const STRIDE_MATRIX = [
  {
    threat: 'Spoofing (Pemalsuan Identitas)',
    actor: 'Penyerang / Pengguna Tidak Sah pada Login Guru',
    target: 'Halaman Login Guru (/admin)',
    mitigation: 'Salted SHA-256 credential hashing, 2FA/OTP 6 digit, dan OAuth 2.0 PKCE + OIDC ID Token (verifikasi nonce & state).',
  },
  {
    threat: 'Tampering (Manipulasi Data)',
    actor: 'Siswa / Pihak Eksternal',
    target: 'LocalStorage Konten, Kunci Jawaban, & Audit Log',
    mitigation: 'Kunci jawaban disaring di client (getQuestionsByTopic), sesi terenkripsi AES-256-GCM, dan Audit Log menggunakan SHA-256 hash chain.',
  },
  {
    threat: 'Repudiation (Penyangkalan Aksi)',
    actor: 'Guru / Admin',
    target: 'Operasi CRUD Level, Soal, Materi, & Reset Progres',
    mitigation: 'Setiap login, kegagalan login, penolakan akses, dan CRUD dicatat dengan timestamp, actorId, role, dan entryHash di Audit Trail.',
  },
  {
    threat: 'Information Disclosure (Kebocoran Data)',
    actor: 'Siswa / Eksternal',
    target: 'Token Sesi Guru, Password, Kunci Jawaban Kuis',
    mitigation: 'Token sesi dienkripsi AES-256-GCM di sessionStorage, password tidak pernah disimpan plaintext, dan CSP header membatasi skrip eksternal.',
  },
  {
    threat: 'Denial of Service (DoS / Brute Force)',
    actor: 'Bot / Penyerang Login',
    target: 'Endpoint / Form Login Guru',
    mitigation: 'Rate limiting (maks. 5 percobaan gagal), CAPTCHA progresif setelah 2 gagal, dan Account Lockout otomatis selama 5 menit.',
  },
  {
    threat: 'Elevation of Privilege (Eskalasi Hak Akses)',
    actor: 'Siswa atau Guru Mapel Lain',
    target: 'Rute /admin/*, Security Center, atau Mapel Lain',
    mitigation: 'Proteksi RBAC (role student/teacher/admin) + ABAC (atribut assignedSubjects & assignedGrades) pada setiap aksi CRUD.',
  },
]

export default function AdminSecurity() {
  const { currentUser, session } = useOutletContext() || {}
  const [activeTab, setActiveTab] = useState('stride')
  const [logs, setLogs] = useState(() => getAuditLogs())
  const [chainStatus, setChainStatus] = useState({ valid: true, total: 0, brokenAt: null })
  const [testAction, setTestAction] = useState('level:delete')
  const [testSubject, setTestSubject] = useState('Bahasa Indonesia')

  const refreshAudit = async () => {
    setLogs(getAuditLogs())
    const res = await verifyAuditChain()
    setChainStatus(res)
  }

  useEffect(() => {
    refreshAudit()
  }, [])

  const policyDecision = authorize(currentUser, testAction, { subjectName: testSubject, gradeLevel: 10 })

  const tabs = [
    { id: 'stride', label: '1. Threat Modeling (STRIDE)', icon: AlertTriangle },
    { id: 'rbac', label: '2. RBAC & ABAC', icon: Lock },
    { id: 'oauth', label: '3. OAuth 2.0 & OIDC', icon: KeyRound },
    { id: 'audit', label: '4. Encryption & Audit Trail', icon: FileSearch },
  ]

  return (
    <div className="max-w-5xl">
      <div className="mb-6">
        <h1 className="font-pixel text-quest-gold text-base sm:text-lg flex items-center gap-2">
          <ShieldCheck size={22} /> Pusat Keamanan & Audit Trail
        </h1>
        <p className="font-body text-white/55 text-xs sm:text-sm mt-1">
          Implementasi 4 pilar keamanan LearnQuest: STRIDE, RBAC/ABAC, OAuth 2.0 + OIDC, dan Enkripsi AES-256-GCM + Audit Trail.
        </p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6">
        {tabs.map(t => {
          const Icon = t.icon
          const active = activeTab === t.id
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`p-3 rounded-xl border-2 font-body font-bold text-xs flex items-center gap-2 transition-all text-left ${
                active
                  ? 'bg-quest-purple/30 border-quest-gold text-white'
                  : 'bg-[#1F173D] border-white/10 text-white/60 hover:border-white/30'
              }`}
            >
              <Icon size={16} className={active ? 'text-quest-gold' : 'text-white/50'} />
              <span>{t.label}</span>
            </button>
          )
        })}
      </div>

      {/* TAB 1: STRIDE */}
      {activeTab === 'stride' && (
        <div className="rounded-2xl bg-[#1F173D] border border-white/10 overflow-hidden">
          <div className="p-4 border-b border-white/10 font-body font-bold text-white text-sm">
            Matriks Threat Modeling (STRIDE) — Seluruh Aktor LearnQuest
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm font-body">
              <thead>
                <tr className="border-b border-white/10 bg-black/20">
                  <th className="px-4 py-3 text-left text-white/50">Kategori STRIDE</th>
                  <th className="px-4 py-3 text-left text-white/50">Aktor Terlibat</th>
                  <th className="px-4 py-3 text-left text-white/50">Aset / Target</th>
                  <th className="px-4 py-3 text-left text-white/50">Mitigasi Diterapkan</th>
                </tr>
              </thead>
              <tbody>
                {STRIDE_MATRIX.map(row => (
                  <tr key={row.threat} className="border-b border-white/5">
                    <td className="px-4 py-3 font-bold text-quest-gold align-top">{row.threat}</td>
                    <td className="px-4 py-3 text-white/80 align-top">{row.actor}</td>
                    <td className="px-4 py-3 text-white/70 align-top">{row.target}</td>
                    <td className="px-4 py-3 text-green-300/90 align-top">{row.mitigation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: RBAC & ABAC */}
      {activeTab === 'rbac' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#1F173D] border border-white/10 p-5">
            <div className="font-body font-bold text-white text-sm mb-3">Atribut Sesi Anda Saat Ini (Subject Attributes)</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-body">
              <div className="p-3 rounded-xl bg-[#161032] border border-white/10">
                <div className="text-white/45 mb-1">Role (RBAC)</div>
                <div className="font-bold text-quest-gold uppercase">{currentUser?.role || '-'}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#161032] border border-white/10">
                <div className="text-white/45 mb-1">Atribut Mapel (ABAC)</div>
                <div className="font-bold text-white">{currentUser?.assignedSubjects?.join(', ') || '*'}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#161032] border border-white/10">
                <div className="text-white/45 mb-1">Atribut Kelas (ABAC)</div>
                <div className="font-bold text-white">{currentUser?.assignedGrades?.join(', ') || '*'}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#161032] border border-white/10">
                <div className="text-white/45 mb-1">Status MFA</div>
                <div className="font-bold text-green-400">{currentUser?.mfaVerified ? 'Terverifikasi' : 'Belum'}</div>
              </div>
            </div>
          </div>

          {/* Live Policy Tester */}
          <div className="rounded-2xl bg-[#1F173D] border border-white/10 p-5">
            <div className="font-body font-bold text-white text-sm mb-3">Simulasi Evaluasi Kebijakan RBAC + ABAC</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <select
                value={testAction}
                onChange={e => setTestAction(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#161032] border border-white/20 text-white text-xs font-body"
              >
                <option value="level:create">level:create (Tambah Level)</option>
                <option value="level:delete">level:delete (Hapus Level)</option>
                <option value="question:crud">question:crud (Kelola Soal)</option>
                <option value="security:manage">security:manage (Kelola Keamanan)</option>
              </select>
              <select
                value={testSubject}
                onChange={e => setTestSubject(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#161032] border border-white/20 text-white text-xs font-body"
              >
                <option value="Matematika">Resource: Matematika</option>
                <option value="Bahasa Indonesia">Resource: Bahasa Indonesia</option>
                <option value="Bahasa Inggris">Resource: Bahasa Inggris</option>
              </select>
            </div>
            <div className={`p-3 rounded-xl border text-xs font-body ${policyDecision.allowed ? 'bg-green-500/15 border-green-500/40 text-green-300' : 'bg-red-500/15 border-red-500/40 text-red-300'}`}>
              <strong>Keputusan ({policyDecision.layer}):</strong> {policyDecision.allowed ? 'ALLOW' : 'DENY'} — {policyDecision.reason}
            </div>
          </div>

          {/* Role Permission Matrix */}
          <div className="rounded-2xl bg-[#1F173D] border border-white/10 p-5">
            <div className="font-body font-bold text-white text-sm mb-3">Matriks Izin RBAC</div>
            <div className="space-y-2 text-xs font-body">
              {Object.entries(ROLE_PERMISSIONS).map(([role, perms]) => (
                <div key={role} className="p-3 rounded-xl bg-[#161032] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-bold text-quest-gold uppercase">{role}</span>
                  <span className="text-white/75">{perms.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: OAuth 2.0 & OIDC */}
      {activeTab === 'oauth' && (
        <div className="rounded-2xl bg-[#1F173D] border border-white/10 p-5 space-y-4">
          <div className="font-body font-bold text-white text-sm">
            Status Autentikasi OAuth 2.0 (PKCE S256) & OpenID Connect (OIDC)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-body">
            <div className="p-3 rounded-xl bg-[#161032] border border-white/10">
              <div className="text-white/45 mb-1">Metode Autentikasi Aktif</div>
              <div className="font-bold text-quest-gold">{currentUser?.authMethod || 'password+2fa'}</div>
            </div>
            <div className="p-3 rounded-xl bg-[#161032] border border-white/10">
              <div className="text-white/45 mb-1">PKCE & State/Nonce Verification</div>
              <div className="font-bold text-green-400">
                {session?.oidcTokens ? 'PKCE (S256) + State + Nonce Terverifikasi' : 'Login Password + SHA-256 + 2FA OTP'}
              </div>
            </div>
          </div>

          {session?.oidcClaims ? (
            <div className="p-4 rounded-xl bg-[#161032] border border-white/10">
              <div className="font-body font-bold text-purple-300 text-xs mb-2">Decoded OIDC ID Token Claims (JWT):</div>
              <pre className="text-xs text-green-300 overflow-x-auto font-mono">
                {JSON.stringify(session.oidcClaims, null, 2)}
              </pre>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-400/30 text-xs font-body text-blue-200">
              Anda masuk menggunakan Password + 2FA. Untuk melihat klaim JWT ID Token secara langsung, silakan Sign Out lalu klik tombol <strong>SSO Admin (OIDC)</strong> atau <strong>SSO Guru MTK (OIDC)</strong> pada halaman login.
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Encryption & Audit Trail */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#1F173D] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {chainStatus.valid
                ? <CheckCircle2 size={22} className="text-green-400" />
                : <AlertTriangle size={22} className="text-red-400" />}
              <div className="font-body text-xs">
                <div className="font-bold text-white">
                  Enkripsi Sesi: AES-256-GCM · Integritas Rantai Audit SHA-256: {chainStatus.valid ? 'VALID' : 'TERDETEKSI MODIFIKASI'}
                </div>
                <div className="text-white/50">{chainStatus.total} catatan log terverifikasi</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={refreshAudit} icon={<RefreshCw size={13} />}>
                Verifikasi Ulang
              </Button>
              {currentUser?.role === 'admin' && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => { clearAuditLogs(); refreshAudit() }}
                >
                  Bersihkan Log
                </Button>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-[#1F173D] border border-white/10 overflow-hidden">
            <div className="overflow-x-auto max-h-[420px]">
              <table className="w-full text-xs font-body">
                <thead className="sticky top-0 bg-[#161032] border-b border-white/10">
                  <tr>
                    <th className="px-3 py-2.5 text-left text-white/50">Waktu</th>
                    <th className="px-3 py-2.5 text-left text-white/50">Aktor & Role</th>
                    <th className="px-3 py-2.5 text-left text-white/50">Aksi</th>
                    <th className="px-3 py-2.5 text-left text-white/50">Status</th>
                    <th className="px-3 py-2.5 text-left text-white/50">Detail & Hash</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-white/40">Belum ada aktivitas tercatat.</td>
                    </tr>
                  ) : logs.map(log => (
                    <tr key={log.id} className="border-b border-white/5">
                      <td className="px-3 py-2.5 text-white/60 whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleString('id-ID')}
                      </td>
                      <td className="px-3 py-2.5 text-white">
                        <div className="font-semibold">{log.actorEmail}</div>
                        <div className="text-[10px] text-white/45 uppercase">{log.actorRole}</div>
                      </td>
                      <td className="px-3 py-2.5 font-bold text-quest-gold">{log.action}</td>
                      <td className="px-3 py-2.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${log.status === 'ALLOW' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-white/75">
                        <div>{log.details || log.resource}</div>
                        <div className="text-[10px] text-white/30 font-mono">sha256: {log.entryHash?.slice(0, 16)}...</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
