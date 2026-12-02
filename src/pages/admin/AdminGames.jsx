import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus, Edit2, Trash2 } from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { getGames, saveGames, getTopics, getSubjects, getGrades } from '../../lib/dataStore'

export default function AdminGames() {
  const [searchParams] = useSearchParams()
  const initialTopic = searchParams.get('topicId') || 'all'

  const [items, setItems] = useState(() => getGames())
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

  const filtered = items.filter(g => filterTopic === 'all' || Number(g.topic_id) === Number(filterTopic))

  const openAdd = () => {
    setEditItem(null)
    setForm({
      topic_id: filterTopic !== 'all' ? Number(filterTopic) : (topics[0]?.id || 1),
      game_type: 'wordCatch',
      name: '',
      correctWordsText: 'Aljabar, Variabel, Koefisien',
      incorrectWordsText: 'Fotosintesis, Osmosis, Ekosistem',
      pairs: [{ front: '', back: '' }, { front: '', back: '' }],
      triviaList: [{ question: '', optA: '', optB: '', optC: '', optD: '', correct: 0 }],
      published: 'true',
    })
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditItem(item)
    let correctWordsText = ''
    let incorrectWordsText = ''
    let pairs = [{ front: '', back: '' }]
    let triviaList = [{ question: '', optA: '', optB: '', optC: '', optD: '', correct: 0 }]

    if (item.content) {
      try {
        const p = JSON.parse(item.content)
        if (item.game_type === 'wordCatch') {
          correctWordsText = (p.correctWords || []).join(', ')
          incorrectWordsText = (p.incorrectWords || []).join(', ')
        } else if (item.game_type === 'memoryMatch' && Array.isArray(p.pairs)) {
          pairs = p.pairs.length > 0 ? p.pairs : pairs
        } else if (item.game_type === 'trivia' && Array.isArray(p)) {
          triviaList = p.map(t => ({
            question: t.question || '',
            optA: t.options?.[0] || '',
            optB: t.options?.[1] || '',
            optC: t.options?.[2] || '',
            optD: t.options?.[3] || '',
            correct: Number(t.correct ?? 0),
          }))
        }
      } catch {
        // ignore parse errors
      }
    }

    setForm({
      ...item,
      correctWordsText,
      incorrectWordsText,
      pairs,
      triviaList,
      published: item.published !== false ? 'true' : 'false',
    })
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    let finalContent = ''
    let itemsCount = 0

    if (form.game_type === 'wordCatch') {
      const correctWords = (form.correctWordsText || '').split(',').map(s => s.trim()).filter(Boolean)
      const incorrectWords = (form.incorrectWordsText || '').split(',').map(s => s.trim()).filter(Boolean)
      finalContent = JSON.stringify({ correctWords, incorrectWords })
      itemsCount = correctWords.length + incorrectWords.length
    } else if (form.game_type === 'memoryMatch') {
      const validPairs = (form.pairs || []).filter(p => p.front?.trim() && p.back?.trim())
      if (validPairs.length === 0) {
        alert('Minimal isi 1 pasangan kartu.')
        return
      }
      finalContent = JSON.stringify({ pairs: validPairs })
      itemsCount = validPairs.length
    } else if (form.game_type === 'trivia') {
      const validTrivia = (form.triviaList || [])
        .filter(t => t.question?.trim() && t.optA?.trim() && t.optB?.trim())
        .map(t => ({
          question: t.question.trim(),
          options: [t.optA, t.optB, t.optC, t.optD].map(o => (o || '').trim()).filter(Boolean),
          correct: Number(t.correct ?? 0),
        }))
      if (validTrivia.length === 0) {
        alert('Minimal isi 1 pertanyaan trivia.')
        return
      }
      finalContent = JSON.stringify(validTrivia)
      itemsCount = validTrivia.length
    }

    const record = {
      id: editItem ? editItem.id : Date.now(),
      topic_id: Number(form.topic_id),
      game_type: form.game_type,
      name: form.name,
      content: finalContent,
      items_count: itemsCount,
      published: form.published === 'true' || form.published === true,
    }

    if (editItem) {
      setItems(saveGames(items.map(i => (i.id === editItem.id ? record : i))))
    } else {
      setItems(saveGames([...items, record]))
    }
    setModalOpen(false)
  }

  const handleDelete = (item) => {
    if (confirm(`Hapus game "${item.name}"?`)) {
      setItems(saveGames(items.filter(i => i.id !== item.id)))
    }
  }

  const updatePair = (idx, field, val) => {
    setForm(f => ({
      ...f,
      pairs: f.pairs.map((p, i) => (i === idx ? { ...p, [field]: val } : p)),
    }))
  }

  const updateTrivia = (idx, field, val) => {
    setForm(f => ({
      ...f,
      triviaList: f.triviaList.map((t, i) => (i === idx ? { ...t, [field]: val } : t)),
    }))
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-pixel text-quest-gold text-base">🎮 Game Ice Breaking</h1>
          <p className="font-body text-white/50 text-xs mt-1">
            Opsional — game bersifat hiburan / ice breaking untuk siswa (tanpa nilai/skor).
          </p>
        </div>
        <Button variant="primary" onClick={openAdd} icon={<Plus size={16} />} size="sm">
          Tambah Game
        </Button>
      </div>

      {/* Filter */}
      <div className="mb-5">
        <label className="font-body text-white/60 text-xs mb-1.5 block">Filter Berdasarkan Level</label>
        <select
          value={filterTopic}
          onChange={e => setFilterTopic(e.target.value)}
          className="w-full sm:w-96 px-3 py-2.5 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
        >
          <option value="all">Semua Level ({items.length} game)</option>
          {topics.map(t => (
            <option key={t.id} value={t.id}>{getTopicLabel(t.id)}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <div className="text-4xl mb-3">🎮</div>
          <p className="font-body text-white/60 text-sm mb-4">Belum ada game untuk level ini.</p>
          <Button variant="primary" size="sm" onClick={openAdd} icon={<Plus size={14} />}>
            Tambah Game Ice Breaking
          </Button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map(item => (
            <div key={item.id} className="glass-card p-4 border border-white/10 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-body font-bold text-white text-sm">{item.name}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-body ${item.published !== false ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                    {item.published !== false ? '● Tampil' : '○ Disembunyikan'}
                  </span>
                </div>
                <div className="font-body text-white/50 text-xs">
                  {getTopicLabel(item.topic_id)} · {item.game_type} · {item.items_count || 0} item
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(item)} className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white/70" title="Edit">
                  <Edit2 size={14} />
                </button>
                <button onClick={() => handleDelete(item)} className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400" title="Hapus">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Edit Game' : 'Tambah Game Ice Breaking'} maxW="max-w-xl">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Pilih Level *</label>
            <select
              value={form.topic_id || ''}
              onChange={e => setForm(f => ({ ...f, topic_id: e.target.value }))}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-sm focus:outline-none"
            >
              {topics.map(t => (
                <option key={t.id} value={t.id}>{getTopicLabel(t.id)}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-body text-white/60 text-xs mb-1 block">Jenis Game *</label>
              <select
                value={form.game_type || 'wordCatch'}
                onChange={e => setForm(f => ({ ...f, game_type: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-sm focus:outline-none"
              >
                <option value="wordCatch">🎯 Tangkap Kata (Word Catch)</option>
                <option value="memoryMatch">🃏 Cocokkan Kartu (Memory Match)</option>
                <option value="trivia">⚡ Kuis Cepat (Trivia)</option>
              </select>
            </div>
            <div>
              <label className="font-body text-white/60 text-xs mb-1 block">Status</label>
              <select
                value={form.published ?? 'true'}
                onChange={e => setForm(f => ({ ...f, published: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-sm focus:outline-none"
              >
                <option value="true">✅ Tampil di Siswa</option>
                <option value="false">📝 Disembunyikan</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Nama Game *</label>
            <input
              type="text"
              required
              value={form.name || ''}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="Contoh: Tangkap Kata - Aljabar"
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/20 font-body text-white text-sm focus:outline-none"
            />
          </div>

          {form.game_type === 'wordCatch' && (
            <div className="space-y-3">
              <div>
                <label className="font-body text-white/60 text-xs mb-1 block">Kata Benar (pisahkan dengan koma) *</label>
                <textarea
                  rows={2}
                  required
                  value={form.correctWordsText || ''}
                  onChange={e => setForm(f => ({ ...f, correctWordsText: e.target.value }))}
                  placeholder="Variabel, Koefisien, Konstanta, Linear"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/20 font-body text-white text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="font-body text-white/60 text-xs mb-1 block">Kata Pengecoh/Salah (pisahkan dengan koma) *</label>
                <textarea
                  rows={2}
                  required
                  value={form.incorrectWordsText || ''}
                  onChange={e => setForm(f => ({ ...f, incorrectWordsText: e.target.value }))}
                  placeholder="Fotosintesis, Osmosis, Mitokondria"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/20 font-body text-white text-sm focus:outline-none"
                />
              </div>
            </div>
          )}

          {form.game_type === 'memoryMatch' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-body text-white/60 text-xs">Pasangan Kartu *</label>
                <button
                  type="button"
                  onClick={() => setForm(f => ({ ...f, pairs: [...(f.pairs || []), { front: '', back: '' }] }))}
                  className="text-xs font-body text-quest-gold hover:underline"
                >
                  + Tambah Pasangan
                </button>
              </div>
              {(form.pairs || []).map((pair, idx) => (
                <div key={idx} className="grid grid-cols-11 gap-2 items-center">
                  <input
                    type="text"
                    value={pair.front}
                    onChange={e => updatePair(idx, 'front', e.target.value)}
                    placeholder="Kartu 1 (mis: 2x = 6)"
                    className="col-span-5 px-2.5 py-2 rounded-lg bg-white/5 border border-white/20 font-body text-white text-xs"
                  />
                  <input
                    type="text"
                    value={pair.back}
                    onChange={e => updatePair(idx, 'back', e.target.value)}
                    placeholder="Pasangan (mis: x = 3)"
                    className="col-span-5 px-2.5 py-2 rounded-lg bg-white/5 border border-white/20 font-body text-white text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setForm(f => ({ ...f, pairs: f.pairs.filter((_, i) => i !== idx) }))}
                    className="col-span-1 text-red-400 text-xs text-center"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          {form.game_type === 'trivia' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-body text-white/60 text-xs">Daftar Pertanyaan Kuis Cepat *</label>
                <button
                  type="button"
                  onClick={() => setForm(f => ({
                    ...f,
                    triviaList: [...(f.triviaList || []), { question: '', optA: '', optB: '', optC: '', optD: '', correct: 0 }],
                  }))}
                  className="text-xs font-body text-quest-gold hover:underline"
                >
                  + Tambah Pertanyaan
                </button>
              </div>
              {(form.triviaList || []).map((tr, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-body text-quest-gold font-bold">Pertanyaan #{idx + 1}</span>
                    {form.triviaList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setForm(f => ({ ...f, triviaList: f.triviaList.filter((_, i) => i !== idx) }))}
                        className="text-xs text-red-400"
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={tr.question}
                    onChange={e => updateTrivia(idx, 'question', e.target.value)}
                    placeholder="Tulis pertanyaan..."
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/20 font-body text-white text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" value={tr.optA} onChange={e => updateTrivia(idx, 'optA', e.target.value)} placeholder="Opsi A" className="px-2 py-1.5 rounded-lg bg-white/5 border border-white/20 text-white text-xs" />
                    <input type="text" value={tr.optB} onChange={e => updateTrivia(idx, 'optB', e.target.value)} placeholder="Opsi B" className="px-2 py-1.5 rounded-lg bg-white/5 border border-white/20 text-white text-xs" />
                    <input type="text" value={tr.optC} onChange={e => updateTrivia(idx, 'optC', e.target.value)} placeholder="Opsi C" className="px-2 py-1.5 rounded-lg bg-white/5 border border-white/20 text-white text-xs" />
                    <input type="text" value={tr.optD} onChange={e => updateTrivia(idx, 'optD', e.target.value)} placeholder="Opsi D" className="px-2 py-1.5 rounded-lg bg-white/5 border border-white/20 text-white text-xs" />
                  </div>
                  <select
                    value={tr.correct}
                    onChange={e => updateTrivia(idx, 'correct', Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#161032] border border-white/20 text-white text-xs"
                  >
                    <option value={0}>Jawaban Benar: A</option>
                    <option value={1}>Jawaban Benar: B</option>
                    <option value={2}>Jawaban Benar: C</option>
                    <option value={3}>Jawaban Benar: D</option>
                  </select>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)} className="flex-1">Batal</Button>
            <Button type="submit" variant="primary" className="flex-1">Simpan Game</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
