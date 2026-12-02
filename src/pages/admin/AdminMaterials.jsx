import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus, Edit2, Trash2, Upload, FileText, Presentation } from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { getMaterials, saveMaterials, getTopics, getSubjects, getGrades } from '../../lib/dataStore'
import { saveUploadedFile, deleteUploadedFile } from '../../lib/fileStore'

// Convert stored markdown/text into friendly plain text for teachers
function toPlainText(raw = '') {
  return raw
    .replace(/^#{1,3}\s+/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .trim()
}

export default function AdminMaterials() {
  const [searchParams] = useSearchParams()
  const initialTopic = searchParams.get('topicId') || 'all'

  const [items, setItems] = useState(() => getMaterials())
  const [filterTopic, setFilterTopic] = useState(initialTopic)
  const [modalOpen, setModalOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState({})
  const [selectedFile, setSelectedFile] = useState(null)
  const [saving, setSaving] = useState(false)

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
    .filter(m => filterTopic === 'all' || Number(m.topic_id) === Number(filterTopic))
    .sort((a, b) => (a.topic_id - b.topic_id) || ((a.order || 0) - (b.order || 0)))

  const openAdd = () => {
    setEditItem(null)
    setSelectedFile(null)
    setForm({
      topic_id: filterTopic !== 'all' ? Number(filterTopic) : (topics[0]?.id || 1),
      content_type: 'text',
      type: 'intro',
      title: '',
      plainContent: '',
      bulletPoints: '',
      order: filtered.length + 1,
    })
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditItem(item)
    setSelectedFile(null)
    setForm({
      ...item,
      content_type: item.content_type || 'text',
      plainContent: toPlainText(item.content || ''),
      bulletPoints: '',
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const id = editItem ? editItem.id : Date.now()
      let fileMeta = {}
      let finalContent = (form.plainContent || '').trim()

      if (form.content_type !== 'ppt' && form.bulletPoints?.trim()) {
        const bullets = form.bulletPoints
          .split('\n')
          .map(l => l.trim().replace(/^[-•*]\s*/, ''))
          .filter(Boolean)
          .map(l => `- ${l}`)
          .join('\n')
        if (bullets) {
          finalContent = finalContent ? `${finalContent}\n\n**Poin Penting:**\n${bullets}` : bullets
        }
      }

      if (form.content_type === 'ppt') {
        if (selectedFile) {
          const fileId = `ppt_${id}`
          const saved = await saveUploadedFile(fileId, selectedFile)
          fileMeta = {
            file_id: saved.id,
            file_name: saved.name,
            file_size: saved.size,
          }
        } else if (editItem?.file_id) {
          fileMeta = {
            file_id: editItem.file_id,
            file_name: editItem.file_name,
            file_size: editItem.file_size,
          }
        } else {
          alert('Silakan pilih file PPT / PPTX / PDF terlebih dahulu.')
          setSaving(false)
          return
        }
      }

      const record = {
        id,
        topic_id: Number(form.topic_id),
        content_type: form.content_type || 'text',
        type: form.content_type === 'ppt' ? 'ppt' : (form.type || 'intro'),
        title: form.title,
        content: finalContent,
        order: Number(form.order || 1),
        ...fileMeta,
      }

      if (editItem) {
        setItems(saveMaterials(items.map(i => (i.id === editItem.id ? record : i))))
      } else {
        setItems(saveMaterials([...items, record]))
      }
      setModalOpen(false)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (item) => {
    if (confirm(`Hapus materi "${item.title}"?`)) {
      if (item.file_id) {
        await deleteUploadedFile(item.file_id).catch(() => {})
      }
      setItems(saveMaterials(items.filter(i => i.id !== item.id)))
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-pixel text-quest-gold text-base">📄 Materi Pembelajaran</h1>
          <p className="font-body text-white/50 text-xs mt-1">
            Opsional — guru bisa mengetik materi langsung atau mengunggah file Presentasi (PPT / PPTX / PDF).
          </p>
        </div>
        <Button variant="primary" onClick={openAdd} icon={<Plus size={16} />} size="sm">
          Tambah Materi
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
          <option value="all">Semua Level ({items.length} materi)</option>
          {topics.map(t => (
            <option key={t.id} value={t.id}>{getTopicLabel(t.id)}</option>
          ))}
        </select>
      </div>

      {/* Materials list */}
      {filtered.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <div className="text-4xl mb-3">📭</div>
          <p className="font-body text-white/60 text-sm mb-4">Belum ada materi untuk level ini.</p>
          <Button variant="primary" size="sm" onClick={openAdd} icon={<Plus size={14} />}>
            Tambah Materi
          </Button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map(item => (
            <div key={item.id} className="glass-card p-4 border border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div className={`p-2.5 rounded-xl ${item.content_type === 'ppt' ? 'bg-orange-500/20 text-orange-400' : 'bg-blue-500/20 text-blue-400'}`}>
                  {item.content_type === 'ppt' ? <Presentation size={18} /> : <FileText size={18} />}
                </div>
                <div className="min-w-0">
                  <div className="font-body font-bold text-white text-sm truncate">{item.title}</div>
                  <div className="font-body text-white/50 text-xs">{getTopicLabel(item.topic_id)}</div>
                  <div className="font-body text-xs mt-1">
                    {item.content_type === 'ppt' ? (
                      <span className="text-orange-300">📊 File: {item.file_name} ({Math.round((item.file_size || 0) / 1024)} KB)</span>
                    ) : (
                      <span className="text-green-400">📝 Materi Teks · {item.content?.length || 0} karakter</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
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
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Edit Materi' : 'Tambah Materi'} maxW="max-w-xl">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Pilih Level *</label>
            <select
              value={form.topic_id || ''}
              onChange={e => setForm(f => ({ ...f, topic_id: e.target.value }))}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-sm focus:outline-none focus:border-quest-purple"
            >
              {topics.map(t => (
                <option key={t.id} value={t.id}>{getTopicLabel(t.id)}</option>
              ))}
            </select>
          </div>

          {/* Mode switch: Text vs PPT */}
          <div>
            <label className="font-body text-white/60 text-xs mb-2 block">Pilih Cara Input Materi *</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setForm(f => ({ ...f, content_type: 'text' }))}
                className={`p-3 rounded-xl border text-left font-body text-xs transition-all ${
                  form.content_type !== 'ppt'
                    ? 'bg-blue-500/20 border-blue-400 text-white'
                    : 'bg-white/5 border-white/10 text-white/50'
                }`}
              >
                <div className="font-bold text-sm mb-0.5">📝 Tulis Materi Teks</div>
                Ketik materi seperti biasa
              </button>
              <button
                type="button"
                onClick={() => setForm(f => ({ ...f, content_type: 'ppt' }))}
                className={`p-3 rounded-xl border text-left font-body text-xs transition-all ${
                  form.content_type === 'ppt'
                    ? 'bg-orange-500/20 border-orange-400 text-white'
                    : 'bg-white/5 border-white/10 text-white/50'
                }`}
              >
                <div className="font-bold text-sm mb-0.5">📊 Upload PPT / PDF</div>
                Unggah file slide presentasi
              </button>
            </div>
          </div>

          <div>
            <label className="font-body text-white/60 text-xs mb-1 block">Judul Materi *</label>
            <input
              type="text"
              value={form.title || ''}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="Contoh: Pengenalan Aljabar"
              required
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/20 font-body text-white placeholder-white/25 text-sm focus:outline-none focus:border-quest-purple"
            />
          </div>

          {form.content_type === 'ppt' ? (
            <div className="space-y-3">
              <div>
                <label className="font-body text-white/60 text-xs mb-1 block">
                  Upload File (.ppt, .pptx, .pdf) *
                </label>
                <label className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-orange-400/40 bg-orange-500/5 hover:bg-orange-500/10 cursor-pointer transition-colors">
                  <Upload size={24} className="text-orange-400 mb-2" />
                  <span className="font-body text-sm text-white text-center">
                    {selectedFile ? selectedFile.name : (editItem?.file_name || 'Klik di sini untuk memilih file PPT / PPTX / PDF')}
                  </span>
                  <span className="font-body text-xs text-white/40 mt-1">
                    {selectedFile ? `${Math.round(selectedFile.size / 1024)} KB` : 'Format didukung: .ppt, .pptx, .pdf'}
                  </span>
                  <input
                    type="file"
                    accept=".ppt,.pptx,.pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/pdf"
                    className="hidden"
                    onChange={e => setSelectedFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>
              <div>
                <label className="font-body text-white/60 text-xs mb-1 block">Catatan Singkat untuk Siswa (Opsional)</label>
                <textarea
                  rows={2}
                  value={form.plainContent || ''}
                  onChange={e => setForm(f => ({ ...f, plainContent: e.target.value }))}
                  placeholder="Contoh: Silakan pelajari slide 1 sampai 10 sebelum mengerjakan kuis."
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/20 font-body text-white placeholder-white/25 text-sm focus:outline-none focus:border-quest-purple"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-body text-white/60 text-xs mb-1 block">Bagian Materi</label>
                  <select
                    value={form.type || 'intro'}
                    onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#161032] border border-white/20 font-body text-white text-sm focus:outline-none"
                  >
                    <option value="intro">📖 Pengenalan</option>
                    <option value="concepts">💡 Konsep Penting</option>
                    <option value="examples">🔢 Contoh Soal</option>
                    <option value="summary">📝 Rangkuman</option>
                  </select>
                </div>
                <div>
                  <label className="font-body text-white/60 text-xs mb-1 block">Urutan Tampil</label>
                  <input
                    type="number"
                    min={1}
                    value={form.order ?? 1}
                    onChange={e => setForm(f => ({ ...f, order: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/20 font-body text-white text-sm focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="font-body text-white/60 text-xs mb-1 block">Isi Penjelasan Materi *</label>
                <textarea
                  rows={5}
                  required
                  value={form.plainContent || ''}
                  onChange={e => setForm(f => ({ ...f, plainContent: e.target.value }))}
                  placeholder="Tulis penjelasan materi dengan bahasa biasa di sini..."
                  className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/20 font-body text-white placeholder-white/25 text-sm focus:outline-none focus:border-quest-purple"
                />
              </div>
              {!editItem && (
                <div>
                  <label className="font-body text-white/60 text-xs mb-1 block">Poin-Poin Penting (Opsional — 1 poin per baris)</label>
                  <textarea
                    rows={3}
                    value={form.bulletPoints || ''}
                    onChange={e => setForm(f => ({ ...f, bulletPoints: e.target.value }))}
                    placeholder={'Contoh:\nVariabel adalah huruf pengganti angka\nKoefisien adalah angka di depan variabel'}
                    className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/20 font-body text-white placeholder-white/25 text-sm focus:outline-none focus:border-quest-purple"
                  />
                </div>
              )}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)} className="flex-1">Batal</Button>
            <Button type="submit" variant="primary" className="flex-1" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Materi'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
