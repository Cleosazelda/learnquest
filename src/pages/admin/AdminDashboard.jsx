import { motion } from 'framer-motion'
import { Users, BookOpen, HelpCircle, Trophy, TrendingUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { grades, subjects, topics, leaderboardSample } from '../../lib/seedData'

const stats = [
  { icon: Users, label: 'Total Siswa', value: '—', sub: 'dari Leaderboard', color: '#6C3FE0', path: '/admin/leaderboard' },
  { icon: BookOpen, label: 'Mata Pelajaran', value: subjects.length, sub: `${grades.length} kelas`, color: '#00E5FF', path: '/admin/subjects' },
  { icon: HelpCircle, label: 'Topik', value: topics.length, sub: 'tersedia', color: '#FFD700', path: '/admin/topics' },
  { icon: Trophy, label: 'Entry Leaderboard', value: leaderboardSample.length, sub: 'contoh', color: '#4CAF50', path: '/admin/leaderboard' },
]

export default function AdminDashboard() {
  const navigate = useNavigate()
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-pixel text-quest-gold text-lg mb-2">Dashboard</h1>
        <p className="font-body text-white/50 text-sm">Selamat datang di Admin Panel LearnQuest · SMA Kartika XIX-1</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => navigate(stat.path)}
              className="glass-card p-4 cursor-pointer hover:border-white/20 transition-all duration-200 hover:shadow-glow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: stat.color + '30' }}>
                  <Icon size={20} style={{ color: stat.color }} />
                </div>
                <TrendingUp size={14} className="text-white/20" />
              </div>
              <div className="font-pixel text-2xl mb-1" style={{ color: stat.color }}>{stat.value}</div>
              <div className="font-body text-white font-semibold text-sm">{stat.label}</div>
              <div className="font-body text-white/40 text-xs">{stat.sub}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <h2 className="font-pixel text-white/70 text-xs mb-4">QUICK ACTIONS</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Tambah Topik', icon: '📋', path: '/admin/topics' },
            { label: 'Bank Soal', icon: '❓', path: '/admin/questions' },
            { label: 'Upload Materi', icon: '📄', path: '/admin/materials' },
            { label: 'Mini Games', icon: '🎮', path: '/admin/games' },
          ].map(action => (
            <button
              key={action.label}
              onClick={() => navigate(action.path)}
              className="glass-card p-4 text-center hover:border-quest-purple/40 hover:shadow-glow transition-all duration-200"
            >
              <div className="text-3xl mb-2">{action.icon}</div>
              <div className="font-body text-white text-xs font-semibold">{action.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent leaderboard */}
      <div>
        <h2 className="font-pixel text-white/70 text-xs mb-4">LEADERBOARD TERBARU</h2>
        <div className="glass-card overflow-hidden">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="border-b border-white/10">
                {['Rank', 'Nickname', 'Quiz', 'Game', 'Total'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-white/40 text-xs font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leaderboardSample.slice(0, 5).map((entry, rank) => (
                <tr key={entry.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3">
                    <span className="font-pixel text-xs">
                      {rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : rank + 1}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-white">{entry.nickname}</td>
                  <td className="px-4 py-3 text-white/70">{entry.quiz_score}</td>
                  <td className="px-4 py-3 text-white/70">{entry.game_score}</td>
                  <td className="px-4 py-3 font-pixel text-quest-gold">{entry.total_score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
