import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Edit2, Trash2, Layers, HelpCircle, Gamepad2, Search, RotateCcw } from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import {
  getTopics,
  saveTopics,
  deleteTopicCascade,
  getSubjects,
  getGrades,
  getMaterialsByTopic,
  getQuestions,
  getPublishedGamesByTopic,
} from '../../lib/dataStore'
import {
  getLastCompletedLevelIndex,
  setSubjectProgressUpTo,
  resetSubjectProgress,
} from '../../lib/progressStore'

export default function AdminLevels() {
  const navigate = useNavigate()
  const [items, setItems] = useState(() => getTopics())
  const [filterGrade, setFilterGrade] = useState('all')
  const [filterSubject, setFilterSubject] = useState('all')
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)

  const subjects = getSubjects()
  const grades = getGrades()
  const allQuestions = getQuestions()

  const [progressSubjectId, setProgressSubjectId] = useState(() => subjects[0]?.id || 1)
  const [progressTick, setProgressTick] = useState(0)

  const progressTopics = items
    .filter(t => Number(t.subject_id) === Number(progressSubjectId) && t.published !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0))
  const lastCompleted = getLastCompletedLevelIndex(progressSubjectId, progressTopics)
  void progressTick

  const getSubject = (id) => subjects.find(s => Number(s.id) === Number(id))
  const getGradeName = (gradeId) => grades.find(g => Number(g.id) === Number(gradeId))?.name || ''

  const filtered = items
    .filter(t => {
      const subj = getSubject(t.subject_id)
      if (filterGrade !== 'all' && Number(subj?.grade_id) !== Number(filterGrade)) return false
      if (filterSubject !== 'all' && Number(t.subject_id) !== Number(filterSubject)) return false
      if (search && !t.title?.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
    .sort((a, b) => (a.subject_id - b.subject_id) || ((a.order || 0) - (b.order || 0)))

  const openAdd = () => {
    setEditItem(null)
    setForm({
      subject_id: filterSubject !== 'all' ? Number(filterSubject) : (subjects[0]?.id || 1),
      title: '',
      description: '',
      difficulty: 'Easy',
      duration_minutes: 20,
      order: filtered.length + 1,
      min_score: 60,
      published: 'true',
    })
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditItem(item)
    setForm({
      ...item,
      published: item.published !== false ? 'true' : 'false',
    })
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    setSaving(true)
    const payload = {
      ...form,
      subject_id: Number(form.subject_id),
      duration_minutes: Number(form.duration_minutes || 20),
      order: Number(form.order || 1),
      min_score: Number(form.min_score ?? 60),
      published: form.published === 'true' || form.published === true,
    }
    if (editItem) {
      setItems(saveTopics(items.map(i => (i.id === editItem.id ? { ...i, ...payload } : i))))
    } else {
      setItems(saveTopics([...items, { ...payload, id: Date.now() }]))
    }
    setSaving(false)
    setModalOpen(false)
  }

  const handleDelete = (item) => {
    if (confirm(`Hapus level "${item.title}"? Materi, soal, dan game di level ini juga akan terhapus dari halaman siswa.`)) {
      setItems(deleteTopicCascade(item.id))
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-pixel text-quest-gold text-base">🗺️ Kelola Level</h1>
          <p className="font-body text-white/50 text-xs mt-1">
            Tambah atau hapus level. Setiap level wajib memiliki minimal 1 fitur (Materi, Soal Kuis, atau Game — opsional).
          </p>
        </div>
        <Button variant="primary" onClick={openAdd} icon={<Plus size={16} />} size="sm">
          Tambah Level Baru
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari nama level..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white placeholder-white/30 text-sm focus:outline-none focus:border-quest-purple"
          />
        </div>
        <select
          value={filterGrade}
          onChange={e => { setFilterGrade(e.target.value); setFilterSubject('all') }}
          className="px-3 py-2.5 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
        >
          <option value="all">Semua Kelas</option>
          {grades.map(g => (
            <option key={g.id} value={g.id}>{g.emoji} {g.name}</option>
          ))}
        </select>
        <select
          value={filterSubject}
          onChange={e => {
            setFilterSubject(e.target.value)
            if (e.target.value !== 'all') setProgressSubjectId(Number(e.target.value))
          }}
          className="px-3 py-2.5 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
        >
          <option value="all">Semua Mata Pelajaran</option>
          {subjects
            .filter(s => filterGrade === 'all' || Number(s.grade_id) === Number(filterGrade))
            .map(s => (
              <option key={s.id} value={s.id}>
                {s.icon} {s.name} ({getGradeName(s.grade_id)})
              </option>
            ))}
        </select>
      </div>

      {/* Progress control / reset panel for classroom touchscreen */}
      <div className="glass-card p-4 mb-5 border border-quest-purple/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="font-body font-bold text-white text-sm">
              🎯 Atur / Reset Progres Kuis Siswa
            </div>
            <p className="font-body text-white/55 text-xs mt-0.5">
              {lastCompleted === 0
                ? 'Status saat ini: Belum ada kuis selesai (hanya Level 1 terbuka).'
                : `Status saat ini: Terakhir mengerjakan sampai Level ${lastCompleted} (Level ${lastCompleted + 1} terbuka).`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={progressSubjectId}
              onChange={e => setProgressSubjectId(Number(e.target.value))}
              className="px-3 py-2 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-xs focus:outline-none"
            >
              {subjects.map(s => (
                <option key={s.id} value={s.id}>
                  {s.icon} {s.name} ({getGradeName(s.grade_id)})
                </option>
              ))}
            </select>
            <select
              value={lastCompleted}
              onChange={e => {
                setSubjectProgressUpTo(progressSubjectId, progressTopics, Number(e.target.value))
                setProgressTick(t => t + 1)
              }}
              className="px-3 py-2 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-xs focus:outline-none"
            >
              <option value={0}>Belum ada selesai (Reset ke Level 1)</option>
              {progressTopics.map((t, idx) => (
                <option key={t.id} value={idx + 1}>
                  Terakhir selesai: Level {idx + 1} ({t.title})
                </option>
              ))}
            </select>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                resetSubjectProgress(progressSubjectId)
                setProgressTick(t => t + 1)
              }}
              icon={<RotateCcw size={13} />}
            >
              Reset ke Level 1
            </Button>
          </div>
        </div>
      </div>

      {/* Levels list */}
      {filtered.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <div className="text-4xl mb-3">📭</div>
          <p className="font-body text-white/60 text-sm mb-4">Belum ada level untuk filter ini.</p>
          <Button variant="primary" size="sm" onClick={openAdd} icon={<Plus size={14} />}>
            Tambah Level Pertama
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(item => {
            const subj = getSubject(item.subject_id)
            const matCount = getMaterialsByTopic(item.id).length
            const qCount = allQuestions.filter(q => Number(q.topic_id) === Number(item.id)).length
            const gCount = getPublishedGamesByTopic(item.id).length

            return (
              <div
                key={item.id}
                className="glass-card p-4 border border-white/10 hover:border-white/20 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-md bg-white/10 text-white/70 font-body text-xs">
                      Level {item.order || 1}
                    </span>
                    <span className="font-body font-bold text-white text-sm">{item.title}</span>
                    <Badge variant={item.difficulty}>{item.difficulty}</Badge>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-body ${item.published !== false ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                      {item.published !== false ? '● Tampil' : '○ Draft'}
                    </span>
                  </div>
                  <div className="font-body text-white/50 text-xs mb-2">
                    {subj?.icon} {subj?.name} · {getGradeName(subj?.grade_id)} · {item.duration_minutes || 20} mnt
                  </div>

                  {/* Content status badges */}
                  <div className="flex flex-wrap gap-2 text-xs font-body">
                    <span className={`px-2 py-0.5 rounded-lg border ${matCount > 0 ? 'bg-blue-500/15 border-blue-500/30 text-blue-300' : 'bg-white/5 border-white/10 text-white/35'}`}>
                      📄 Materi: {matCount}
                    </span>
                    <span className={`px-2 py-0.5 rounded-lg border ${qCount > 0 ? 'bg-purple-500/15 border-purple-500/30 text-purple-300' : 'bg-white/5 border-white/10 text-white/35'}`}>
                      ❓ Soal Kuis: {qCount}
                    </span>
                    <span className={`px-2 py-0.5 rounded-lg border ${gCount > 0 ? 'bg-amber-500/15 border-amber-500/30 text-amber-300' : 'bg-white/5 border-white/10 text-white/35'}`}>
                      🎮 Mini Game: {gCount}
                    </span>
                  </div>
                </div>

                {/* Quick content management & CRUD buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => navigate(`/admin/materials?topicId=${item.id}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 text-xs font-body transition-colors"
                  >
                    <Layers size={13} /> Materi
                  </button>
                  <button
                    onClick={() => navigate(`/admin/questions?topicId=${item.id}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 text-xs font-body transition-colors"
                  >
                    <HelpCircle size={13} /> Soal
                  </button>
                  <button
                    onClick={() => navigate(`/admin/games?topicId=${item.id}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 text-xs font-body transition-colors"
                  >
                    <Gamepad2 size={13} /> Game
                  </button>
                  <button
                    onClick={() => openEdit(item)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 transition-colors"
                    title="Edit Level"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(item)}
                    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                    title="Hapus Level"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Edit Level' : 'Tambah Level Baru'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Mata Pelajaran & Kelas *</label>
            <select
              value={form.subject_id || ''}
              onChange={e => setForm(f => ({ ...f, subject_id: e.target.value }))}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
            >
              {subjects.map(s => (
                <option key={s.id} value={s.id} className="bg-quest-navy">
                  {s.icon} {s.name} ({getGradeName(s.grade_id)})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Judul Level *</label>
            <input
              type="text"
              value={form.title || ''}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="Contoh: Trigonometri Dasar"
              required
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white placeholder-white/25 text-sm focus:outline-none focus:border-quest-purple"
            />
          </div>
          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Deskripsi Singkat</label>
            <textarea
              rows={2}
              value={form.description || ''}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Penjelasan singkat materi level ini..."
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white placeholder-white/25 text-sm focus:outline-none focus:border-quest-purple"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-body text-white/60 text-xs mb-1 block">Tingkat Kesulitan</label>
              <select
                value={form.difficulty || 'Easy'}
                onChange={e => setForm(f => ({ ...f, difficulty: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
              >
                <option value="Easy" className="bg-quest-navy">🟢 Easy</option>
                <option value="Medium" className="bg-quest-navy">🟡 Medium</option>
                <option value="Hard" className="bg-quest-navy">🔴 Hard</option>
              </select>
            </div>
            <div>
              <label className="font-body text-white/60 text-xs mb-1 block">Urutan Level</label>
              <input
                type="number"
                min={1}
                value={form.order ?? 1}
                onChange={e => setForm(f => ({ ...f, order: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-body text-white/60 text-xs mb-1 block">Durasi (menit)</label>
              <input
                type="number"
                min={5}
                value={form.duration_minutes ?? 20}
                onChange={e => setForm(f => ({ ...f, duration_minutes: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
              />
            </div>
            <div>
              <label className="font-body text-white/60 text-xs mb-1 block">Status</label>
              <select
                value={form.published ?? 'true'}
                onChange={e => setForm(f => ({ ...f, published: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
              >
                <option value="true" className="bg-quest-navy">✅ Tampil di Siswa</option>
                <option value="false" className="bg-quest-navy">📝 Draft (Tersembunyi)</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)} className="flex-1">Batal</Button>
            <Button type="submit" variant="primary" className="flex-1" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Level'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
