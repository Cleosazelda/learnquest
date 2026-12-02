import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus, Edit2, Trash2 } from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import { getQuestions, saveQuestions, getTopics, getSubjects, getGrades } from '../../lib/dataStore'

export default function AdminQuestions() {
  const [searchParams] = useSearchParams()
  const initialTopic = searchParams.get('topicId') || 'all'

  const [items, setItems] = useState(() => getQuestions())
  const [filterTopic, setFilterTopic] = useState(initialTopic)
  const [modalOpen, setModalOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState({})

  const topics = getTopics()
  const subjects = getSubjects()
  const grades = getGrades()

  const getTopicLabel = (topicId) => {
    const t = topics.find(tp => Number(tp.id) === Number(topicId))
    if (!t) return `Level ${topicId}`
    const s = subjects.find(sb => Number(sb.id) === Number(t.subject_id))
    const g = grades.find(gr => Number(gr.id) === Number(s?.grade_id))
    return `${s?.icon || ''} ${t.title} (${s?.name || ''} - ${g?.name || ''})`
  }

  const filtered = items
    .filter(q => filterTopic === 'all' || Number(q.topic_id) === Number(filterTopic))
    .sort((a, b) => (a.topic_id - b.topic_id) || ((a.order || 0) - (b.order || 0)))

  const openAdd = () => {
    setEditItem(null)
    setForm({
      topic_id: filterTopic !== 'all' ? Number(filterTopic) : (topics[0]?.id || 1),
      type: 'multiple_choice',
      question_text: '',
      optA: '',
      optB: '',
      optC: '',
      optD: '',
      correct_index: 0,
      explanation: '',
      order: filtered.length + 1,
    })
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditItem(item)
    let opts = item.options
    if (!Array.isArray(opts)) {
      try { opts = JSON.parse(item.options_json || '[]') } catch { opts = [] }
    }
    setForm({
      ...item,
      optA: opts[0] || '',
      optB: opts[1] || '',
      optC: opts[2] || '',
      optD: opts[3] || '',
      correct_index: item.correct_index !== undefined ? Number(item.correct_index) : Number(item.correct_answer ?? 0),
    })
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    const options = [form.optA, form.optB, form.optC, form.optD].map(o => (o || '').trim()).filter(Boolean)
    const record = {
      ...(editItem || {}),
      id: editItem ? editItem.id : `${form.topic_id}_q_${Date.now()}`,
      topic_id: Number(form.topic_id),
      type: form.type || 'multiple_choice',
      question: form.question_text,
      question_text: form.question_text,
      options: form.type === 'drag_drop' ? (editItem?.options || []) : options,
      options_json: form.type === 'drag_drop' ? (editItem?.options_json || '[]') : JSON.stringify(options),
      correct_index: Number(form.correct_index ?? 0),
      correct_answer: form.type === 'drag_drop' ? (editItem?.correct_answer || '{}') : String(form.correct_index ?? 0),
      explanation: form.explanation || '',
      order: Number(form.order || 1),
    }

    if (editItem) {
      setItems(saveQuestions(items.map(i => (i.id === editItem.id ? record : i))))
    } else {
      setItems(saveQuestions([...items, record]))
    }
    setModalOpen(false)
  }

  const handleDelete = (item) => {
    if (confirm('Hapus soal ini?')) {
      setItems(saveQuestions(items.filter(i => i.id !== item.id)))
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-pixel text-quest-gold text-base">❓ Bank Soal (Kuis)</h1>
          <p className="font-body text-white/50 text-xs mt-1">
            Tambahkan soal pilihan ganda untuk tiap level. Level dengan soal saja (tanpa materi/game) sudah bisa dimainkan siswa!
          </p>
        </div>
        <Button variant="primary" onClick={openAdd} icon={<Plus size={16} />} size="sm">
          Tambah Soal
        </Button>
      </div>

      {/* Filter */}
      <div className="mb-5">
        <select
          value={filterTopic}
          onChange={e => setFilterTopic(e.target.value)}
          className="w-full sm:w-96 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
        >
          <option value="all" className="bg-quest-navy">Semua Level ({items.length} soal)</option>
          {topics.map(t => (
            <option key={t.id} value={t.id} className="bg-quest-navy">{getTopicLabel(t.id)}</option>
          ))}
        </select>
      </div>

      {/* Questions list */}
      {filtered.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <div className="text-4xl mb-3">📭</div>
          <p className="font-body text-white/60 text-sm mb-4">Belum ada soal untuk level ini.</p>
          <Button variant="primary" size="sm" onClick={openAdd} icon={<Plus size={14} />}>
            Tambah Soal Pertama
          </Button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((item, idx) => (
            <div key={item.id} className="glass-card p-4 border border-white/10 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-pixel text-quest-gold text-xs">#{idx + 1}</span>
                  <Badge variant={item.type === 'multiple_choice' ? 'Easy' : 'Medium'}>
                    {item.type === 'multiple_choice' ? '🔘 Pilihan Ganda' : item.type === 'drag_drop' ? '🔀 Pasangkan' : '🔊 Audio'}
                  </Badge>
                  <span className="font-body text-white/40 text-xs">{getTopicLabel(item.topic_id)}</span>
                </div>
                <div className="font-body font-semibold text-white text-sm">{item.question_text || item.question}</div>
                {item.type !== 'drag_drop' && Array.isArray(item.options) && item.options.length > 0 && (
                  <div className="font-body text-xs text-green-400 mt-1">
                    ✓ Jawaban: {String.fromCharCode(65 + Number(item.correct_index ?? item.correct_answer ?? 0))}. {item.options[Number(item.correct_index ?? item.correct_answer ?? 0)]}
                  </div>
                )}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => openEdit(item)} className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white/70">
                  <Edit2 size={14} />
                </button>
                <button onClick={() => handleDelete(item)} className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Edit Soal' : 'Tambah Soal Baru'} maxW="max-w-xl">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Pilih Level *</label>
            <select
              value={form.topic_id || ''}
              onChange={e => setForm(f => ({ ...f, topic_id: e.target.value }))}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
            >
              {topics.map(t => (
                <option key={t.id} value={t.id} className="bg-quest-navy">{getTopicLabel(t.id)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Pertanyaan *</label>
            <textarea
              rows={2}
              required
              value={form.question_text || ''}
              onChange={e => setForm(f => ({ ...f, question_text: e.target.value }))}
              placeholder="Tulis pertanyaan di sini..."
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white placeholder-white/25 text-sm focus:outline-none focus:border-quest-purple"
            />
          </div>

          {form.type !== 'drag_drop' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { key: 'optA', label: 'Pilihan A *', req: true },
                  { key: 'optB', label: 'Pilihan B *', req: true },
                  { key: 'optC', label: 'Pilihan C', req: false },
                  { key: 'optD', label: 'Pilihan D', req: false },
                ].map(opt => (
                  <div key={opt.key}>
                    <label className="font-body text-white/60 text-xs mb-1 block">{opt.label}</label>
                    <input
                      type="text"
                      required={opt.req}
                      value={form[opt.key] || ''}
                      onChange={e => setForm(f => ({ ...f, [opt.key]: e.target.value }))}
                      placeholder={`Isi ${opt.label.replace(' *', '')}`}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 font-body text-white placeholder-white/25 text-sm focus:outline-none focus:border-quest-purple"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-body text-white/60 text-xs mb-1 block">Jawaban Benar *</label>
                  <select
                    value={form.correct_index ?? 0}
                    onChange={e => setForm(f => ({ ...f, correct_index: Number(e.target.value) }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none"
                  >
                    <option value={0} className="bg-quest-navy">A</option>
                    <option value={1} className="bg-quest-navy">B</option>
                    <option value={2} className="bg-quest-navy">C</option>
                    <option value={3} className="bg-quest-navy">D</option>
                  </select>
                </div>
                <div>
                  <label className="font-body text-white/60 text-xs mb-1 block">Urutan Soal</label>
                  <input
                    type="number"
                    min={1}
                    value={form.order ?? 1}
                    onChange={e => setForm(f => ({ ...f, order: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 font-body text-white text-sm focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Penjelasan Jawaban (Opsional)</label>
            <textarea
              rows={2}
              value={form.explanation || ''}
              onChange={e => setForm(f => ({ ...f, explanation: e.target.value }))}
              placeholder="Penjelasan singkat mengapa jawaban ini benar..."
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 font-body text-white placeholder-white/25 text-sm focus:outline-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)} className="flex-1">Batal</Button>
            <Button type="submit" variant="primary" className="flex-1">Simpan Soal</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
