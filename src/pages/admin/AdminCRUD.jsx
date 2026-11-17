import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Pencil, Trash2, Search, X, Save } from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'

export default function AdminCRUD({
  title,
  icon = '📋',
  items = [],
  columns = [], // { key, label, render? }
  formFields = [], // { key, label, type, placeholder, options?, required }
  onAdd,
  onEdit,
  onDelete,
  emptyMessage = 'Belum ada data.',
}) {
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null) // { type: 'add'|'edit'|'delete', item? }
  const [form, setForm] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const filtered = items.filter(item =>
    columns.some(col => {
      const val = item[col.key]
      return val && String(val).toLowerCase().includes(search.toLowerCase())
    })
  )

  const openAdd = () => {
    const defaults = {}
    formFields.forEach(f => { defaults[f.key] = f.defaultValue ?? '' })
    setForm(defaults)
    setError('')
    setModal({ type: 'add' })
  }

  const openEdit = (item) => {
    setForm({ ...item })
    setError('')
    setModal({ type: 'edit', item })
  }

  const openDelete = (item) => setModal({ type: 'delete', item })

  const handleSave = async () => {
    setLoading(true)
    setError('')
    try {
      if (modal.type === 'add') await onAdd?.(form)
      else await onEdit?.(form)
      setModal(null)
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan.')
    }
    setLoading(false)
  }

  const handleDelete = async () => {
    setLoading(true)
    try {
      await onDelete?.(modal.item)
      setModal(null)
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan.')
    }
    setLoading(false)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-pixel text-quest-gold text-base">{icon} {title}</h1>
          <p className="font-body text-white/40 text-xs mt-1">{filtered.length} item ditemukan</p>
        </div>
        <Button variant="primary" onClick={openAdd} icon={<Plus size={16} />} size="sm">
          Tambah
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Cari..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10
                     font-body text-white placeholder-white/30 text-sm
                     focus:outline-none focus:border-quest-purple transition-colors"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center">
            <div className="text-4xl mb-3">📭</div>
            <p className="font-body text-white/50">{emptyMessage}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="border-b border-white/10">
                  {columns.map(col => (
                    <th key={col.key} className="px-4 py-3 text-left text-white/40 text-xs font-semibold">{col.label}</th>
                  ))}
                  <th className="px-4 py-3 text-right text-white/40 text-xs font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filtered.map(item => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      {columns.map(col => (
                        <td key={col.key} className="px-4 py-3 text-white/80">
                          {col.render ? col.render(item[col.key], item) : item[col.key]}
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(item)}
                            className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-colors"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => openDelete(item)}
                            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modal?.type === 'add' || modal?.type === 'edit'}
        onClose={() => setModal(null)}
        title={modal?.type === 'add' ? `Tambah ${title}` : `Edit ${title}`}
        maxW="max-w-xl"
      >
        <div className="space-y-4">
          {formFields.map(field => (
            <div key={field.key}>
              <label className="font-body text-white/60 text-xs mb-1 block">
                {field.label} {field.required && <span className="text-red-400">*</span>}
              </label>
              {field.type === 'select' ? (
                <select
                  id={`field-${field.key}`}
                  value={form[field.key] || ''}
                  onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10
                             font-body text-white text-sm focus:outline-none focus:border-quest-purple"
                >
                  <option value="">Pilih...</option>
                  {field.options?.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              ) : field.type === 'textarea' ? (
                <textarea
                  id={`field-${field.key}`}
                  value={form[field.key] || ''}
                  onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                  placeholder={field.placeholder}
                  rows={4}
                  className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10
                             font-body text-white placeholder-white/20 text-sm resize-none
                             focus:outline-none focus:border-quest-purple"
                />
              ) : (
                <input
                  id={`field-${field.key}`}
                  type={field.type || 'text'}
                  value={form[field.key] || ''}
                  onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                  placeholder={field.placeholder}
                  className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10
                             font-body text-white placeholder-white/20 text-sm
                             focus:outline-none focus:border-quest-purple"
                />
              )}
            </div>
          ))}
          {error && <p className="text-red-400 text-xs font-body">{error}</p>}
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setModal(null)}>Batal</Button>
            <Button variant="primary" onClick={handleSave} disabled={loading} icon={<Save size={14} />}>
              {loading ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal isOpen={modal?.type === 'delete'} onClose={() => setModal(null)} title="Konfirmasi Hapus">
        <p className="font-body text-white/70 text-sm mb-6">
          Yakin ingin menghapus item ini? Tindakan ini tidak dapat dibatalkan.
        </p>
        {error && <p className="text-red-400 text-xs font-body mb-4">{error}</p>}
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setModal(null)}>Batal</Button>
          <Button variant="danger" onClick={handleDelete} disabled={loading}>
            {loading ? 'Menghapus...' : '🗑️ Hapus'}
          </Button>
        </div>
      </Modal>
    </div>
  )
}
