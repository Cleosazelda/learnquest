import { useState } from 'react'
import AdminCRUD from './AdminCRUD'
import Badge from '../../components/ui/Badge'
import { topics as seedTopics, subjects } from '../../lib/seedData'

export default function AdminTopics() {
  const [items, setItems] = useState(seedTopics)

  const columns = [
    { key: 'title', label: 'Judul' },
    { key: 'subject_id', label: 'Mapel', render: (v) => subjects.find(s => s.id === v)?.name || v },
    { key: 'difficulty', label: 'Kesulitan', render: (v) => <Badge variant={v}>{v}</Badge> },
    { key: 'duration_minutes', label: 'Durasi', render: (v) => `${v} mnt` },
    { key: 'order', label: 'Urutan' },
  ]

  const formFields = [
    { key: 'subject_id', label: 'Mata Pelajaran', type: 'select', required: true,
      options: subjects.map(s => ({ value: s.id, label: `${s.icon} ${s.name}` })) },
    { key: 'title', label: 'Judul Topik', type: 'text', placeholder: 'Aljabar Dasar', required: true },
    { key: 'description', label: 'Deskripsi', type: 'textarea', placeholder: 'Deskripsi singkat topik...' },
    { key: 'difficulty', label: 'Tingkat Kesulitan', type: 'select', required: true,
      options: [{ value: 'Easy', label: '🟢 Easy' }, { value: 'Medium', label: '🟡 Medium' }, { value: 'Hard', label: '🔴 Hard' }] },
    { key: 'duration_minutes', label: 'Durasi (menit)', type: 'number', placeholder: '20', defaultValue: '20' },
    { key: 'order', label: 'Urutan', type: 'number', placeholder: '1', defaultValue: '1' },
  ]

  const handleAdd = async (form) => {
    const newItem = { ...form, id: Date.now(), subject_id: Number(form.subject_id), duration_minutes: Number(form.duration_minutes), order: Number(form.order) }
    setItems(prev => [...prev, newItem])
  }

  const handleEdit = async (form) => {
    setItems(prev => prev.map(i => i.id === form.id ? { ...form, subject_id: Number(form.subject_id) } : i))
  }

  const handleDelete = async (item) => {
    setItems(prev => prev.filter(i => i.id !== item.id))
  }

  return (
    <AdminCRUD
      title="Topik"
      icon="📋"
      items={items}
      columns={columns}
      formFields={formFields}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
      emptyMessage="Belum ada topik. Tambahkan topik baru."
    />
  )
}
