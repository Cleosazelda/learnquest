import { useState } from 'react'
import AdminCRUD from './AdminCRUD'
import { topics } from '../../lib/seedData'

export default function AdminMaterials() {
  const [items, setItems] = useState([
    { id: 1, topic_id: 1, type: 'intro', title: 'Pengenalan Aljabar', order: 1 },
    { id: 2, topic_id: 1, type: 'concepts', title: 'Operasi Aljabar', order: 2 },
    { id: 3, topic_id: 5, type: 'intro', title: 'Pengenalan Sel', order: 1 },
    { id: 4, topic_id: 8, type: 'intro', title: 'Konsep Integral', order: 1 },
    { id: 5, topic_id: 9, type: 'intro', title: 'Latar Belakang Proklamasi', order: 1 },
  ])

  const columns = [
    { key: 'topic_id', label: 'Topik', render: (v) => topics.find(t => t.id === v)?.title || v },
    { key: 'type', label: 'Tipe' },
    { key: 'title', label: 'Judul' },
    { key: 'order', label: 'Urutan' },
  ]

  const formFields = [
    { key: 'topic_id', label: 'Topik', type: 'select', required: true,
      options: topics.map(t => ({ value: t.id, label: t.title })) },
    { key: 'type', label: 'Tipe', type: 'select', required: true,
      options: [
        { value: 'intro', label: 'Introduction' },
        { value: 'concepts', label: 'Key Concepts' },
        { value: 'examples', label: 'Examples' },
        { value: 'summary', label: 'Summary' },
      ] },
    { key: 'title', label: 'Judul', type: 'text', placeholder: 'Judul materi', required: true },
    { key: 'content', label: 'Konten (Markdown)', type: 'textarea', placeholder: 'Tulis konten materi...' },
    { key: 'order', label: 'Urutan', type: 'number', defaultValue: '1' },
  ]

  const handleAdd = async (form) => setItems(prev => [...prev, { ...form, id: Date.now(), topic_id: Number(form.topic_id), order: Number(form.order) }])
  const handleEdit = async (form) => setItems(prev => prev.map(i => i.id === form.id ? { ...form, topic_id: Number(form.topic_id) } : i))
  const handleDelete = async (item) => setItems(prev => prev.filter(i => i.id !== item.id))

  return (
    <AdminCRUD
      title="Materi"
      icon="📄"
      items={items}
      columns={columns}
      formFields={formFields}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  )
}
