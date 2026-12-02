import { useState } from 'react'
import { BookOpen, Layers, HelpCircle, FilePlus2, RotateCcw, MonitorPlay } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getGrades, getSubjects, getTopics, getQuestions, getSubjectsByGrade, getTopicsBySubject } from '../../lib/dataStore'
import { resetSubjectProgress } from '../../lib/progressStore'
import Button from '../../components/ui/Button'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [refreshKey, setRefreshKey] = useState(0)

  const grades = getGrades()
  const subjects = getSubjects()
  const topics = getTopics()
  const questions = getQuestions()

  const stats = [
    { icon: BookOpen, label: 'Mata Pelajaran', value: '3 Mapel', sub: 'Matematika, B. Indonesia, B. Inggris', color: '#00E5FF' },
    { icon: Layers, label: 'Total Level / Topik', value: topics.length, sub: `tersebar di ${grades.length} kelas`, color: '#FFD700' },
    { icon: HelpCircle, label: 'Total Soal Kuis', value: questions.length, sub: 'siap dikerjakan siswa', color: '#4CAF50' },
  ]

  const handleResetAllStudentProgress = () => {
    if (confirm('Reset progres siswa di semua mata pelajaran kembali ke Level 1?')) {
      subjects.forEach(s => resetSubjectProgress(s.id))
      alert('Progres siswa di semua mata pelajaran berhasil di-reset ke Level 1.')
      setRefreshKey(k => k + 1)
    }
  }

  return (
    <div key={refreshKey} className="max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-pixel text-quest-gold text-lg mb-1">Dashboard Guru</h1>
          <p className="font-body text-white/55 text-sm">LearnQuest · SMA Kartika XIX-1</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={() => navigate('/admin/data')} icon={<FilePlus2 size={14} />}>
            Kelola Data & Tambah Kuis
          </Button>
          <Button variant="secondary" size="sm" onClick={handleResetAllStudentProgress} icon={<RotateCcw size={14} />}>
            Reset Progres Siswa (Ke Level 1)
          </Button>
          <Button variant="ghost" size="sm" onClick={() => navigate('/')} icon={<MonitorPlay size={14} />}>
            Mode Siswa
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {stats.map(stat => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="rounded-2xl bg-[#1F173D] border border-white/10 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-body text-white/70 text-sm font-semibold">{stat.label}</span>
                <div className="p-2 rounded-lg" style={{ backgroundColor: stat.color + '25' }}>
                  <Icon size={18} style={{ color: stat.color }} />
                </div>
              </div>
              <div className="font-pixel text-2xl mb-1" style={{ color: stat.color }}>{stat.value}</div>
              <div className="font-body text-white/45 text-xs">{stat.sub}</div>
            </div>
          )
        })}
      </div>

      {/* Ringkasan Per Kelas & Mapel */}
      <div className="rounded-2xl bg-[#1F173D] border border-white/10 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-body font-bold text-white text-base">Ringkasan Konten Per Kelas</h2>
          <button
            onClick={() => navigate('/admin/data')}
            className="font-body text-xs font-bold text-quest-gold hover:underline"
          >
            Kelola Semua Data →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {grades.map(g => {
            const gSubjects = getSubjectsByGrade(g.id)
            return (
              <div key={g.id} className="rounded-xl bg-[#161032] border border-white/10 p-4">
                <div className="font-body font-bold text-white text-sm mb-3 flex items-center gap-2">
                  <span>{g.emoji}</span>
                  <span>{g.name}</span>
                </div>
                <div className="space-y-2">
                  {gSubjects.map(s => {
                    const count = getTopicsBySubject(s.id).length
                    return (
                      <div key={s.id} className="flex items-center justify-between text-xs font-body py-1.5 border-b border-white/5 last:border-0">
                        <span className="text-white/80">{s.icon} {s.name}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white/10 text-quest-gold font-bold">
                          {count} Level
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
