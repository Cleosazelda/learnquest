import { useState } from 'react'
import AdminCRUD from './AdminCRUD'
import Badge from '../../components/ui/Badge'
import { topics } from '../../lib/seedData'

export default function AdminQuestions() {
  const [items, setItems] = useState([
    { id: 1, topic_id: 1, type: 'multiple_choice', question_text: 'Sederhanakan: 4x + 3y - x + 2y', order: 1 },
    { id: 2, topic_id: 1, type: 'drag_drop', question_text: 'Pasangkan istilah dengan definisinya', order: 4 },
    { id: 3, topic_id: 5, type: 'multiple_choice', question_text: 'Organel yang berfungsi sebagai pembangkit energi...', order: 1 },
    { id: 4, topic_id: 8, type: 'multiple_choice', question_text: 'Hasil dari ∫x³ dx adalah...', order: 1 },
    { id: 5, topic_id: 9, type: 'multiple_choice', question_text: 'Proklamasi Kemerdekaan dibacakan pada tanggal...', order: 1 },
  ])

  const columns = [
    { key: 'topic_id', label: 'Topik', render: (v) => topics.find(t => t.id === v)?.title || v },
    { key: 'type', label: 'Tipe', render: (v) => <Badge variant={v === 'multiple_choice' ? 'purple' : 'gold'}>{v}</Badge> },
    { key: 'question_text', label: 'Pertanyaan', render: (v) => v?.slice(0, 60) + '...' },
    { key: 'order', label: 'Urutan' },
  ]

  const formFields = [
    { key: 'topic_id', label: 'Topik', type: 'select', required: true,
      options: topics.map(t => ({ value: t.id, label: t.title })) },
    { key: 'type', label: 'Tipe Soal', type: 'select', required: true,
      options: [
        { value: 'multiple_choice', label: 'Pilihan Ganda' },
        { value: 'drag_drop', label: 'Drag & Drop' },
        { value: 'listen_choose', label: 'Listen & Choose' },
      ] },
    { key: 'question_text', label: 'Teks Pertanyaan', type: 'textarea', placeholder: 'Tulis pertanyaan...', required: true },
    { key: 'options', label: 'Pilihan (JSON array)', type: 'textarea', placeholder: '["Opsi A", "Opsi B", "Opsi C", "Opsi D"]' },
    { key: 'correct_answer', label: 'Jawaban Benar (index 0-3)', type: 'number', placeholder: '0' },
    { key: 'explanation', label: 'Penjelasan', type: 'textarea', placeholder: 'Penjelasan jawaban...' },
    { key: 'order', label: 'Urutan', type: 'number', defaultValue: '1' },
  ]

  const handleAdd = async (form) => setItems(prev => [...prev, { ...form, id: Date.now(), topic_id: Number(form.topic_id), order: Number(form.order) }])
  const handleEdit = async (form) => setItems(prev => prev.map(i => i.id === form.id ? { ...form, topic_id: Number(form.topic_id) } : i))
  const handleDelete = async (item) => setItems(prev => prev.filter(i => i.id !== item.id))

  return (
    <AdminCRUD
      title="Bank Soal"
      icon="❓"
      items={items}
      columns={columns}
      formFields={formFields}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
      emptyMessage="Belum ada soal. Tambahkan soal baru."
    />
  )
}
