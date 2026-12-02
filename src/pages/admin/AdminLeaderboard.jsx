import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trash2, RefreshCw, Search, X } from 'lucide-react'
import Button from '../../components/ui/Button'
import { getLeaderboard, saveLeaderboard, getSubjects, getGrades, getTopics } from '../../lib/dataStore'
import { leaderboardSample } from '../../lib/seedData'

export default function AdminLeaderboard() {
  const [entries, setEntries] = useState(() => getLeaderboard())
  const [search, setSearch] = useState('')
  const [filterGrade, setFilterGrade] = useState('all')

  const grades = getGrades()
  const subjects = getSubjects()
  const topics = getTopics()

  const filtered = entries
    .filter(e => filterGrade === 'all' || Number(e.grade_id) === Number(filterGrade))
    .filter(e => !search || e.nickname?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.total_score - a.total_score)

  const handleDelete = (id) => {
    if (confirm('Hapus entry ini?')) {
      setEntries(saveLeaderboard(entries.filter(e => e.id !== id)))
    }
  }

  const handleReset = () => {
    setEntries(saveLeaderboard(leaderboardSample))
  }

  const getSubjectName = (id) => subjects.find(s => Number(s.id) === Number(id))?.name || '-'
  const getGradeName = (id) => grades.find(g => Number(g.id) === Number(id))?.name || '-'
  const getTopicName = (id) => topics.find(t => Number(t.id) === Number(id))?.title || '-'

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-pixel text-quest-gold text-base">🏆 Leaderboard</h1>
          <p className="font-body text-white/40 text-xs mt-1">{filtered.length} entry</p>
        </div>
        <Button variant="ghost" onClick={handleReset} icon={<RefreshCw size={14} />} size="sm">
          Reset Demo
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text" value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari nickname..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 font-body text-white placeholder-white/30 text-sm focus:outline-none focus:border-quest-purple"
          />
          {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30"><X size={14} /></button>}
        </div>
        <select
          value={filterGrade}
          onChange={e => setFilterGrade(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none"
        >
          <option value="all">Semua Kelas</option>
          {grades.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="border-b border-white/10">
                {['Rank', 'Nickname', 'Kelas', 'Mapel', 'Topik', 'Quiz', 'Game', 'Total', 'Aksi'].map(h => (
                  <th key={h} className="px-3 py-3 text-left text-white/40 text-xs font-semibold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry, rank) => (
                <motion.tr
                  key={entry.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="px-3 py-3 font-pixel text-xs">
                    {rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : rank + 1}
                  </td>
                  <td className="px-3 py-3 font-semibold text-white whitespace-nowrap">{entry.nickname}</td>
                  <td className="px-3 py-3 text-white/60 whitespace-nowrap">{getGradeName(entry.grade_id)}</td>
                  <td className="px-3 py-3 text-white/60 whitespace-nowrap">{getSubjectName(entry.subject_id)}</td>
                  <td className="px-3 py-3 text-white/60 whitespace-nowrap">{getTopicName(entry.topic_id)}</td>
                  <td className="px-3 py-3 text-white/70">{entry.quiz_score}</td>
                  <td className="px-3 py-3 text-white/70">{entry.game_score}</td>
                  <td className="px-3 py-3 font-pixel text-quest-gold">{entry.total_score}</td>
                  <td className="px-3 py-3">
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
