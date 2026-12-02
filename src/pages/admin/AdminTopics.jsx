import { useState } from 'react'
import AdminCRUD from './AdminCRUD'
import Badge from '../../components/ui/Badge'
import { getTopics, saveTopics, getSubjects, getGrades } from '../../lib/dataStore'

export default function AdminTopics() {
  const [items, setItems] = useState(() => getTopics())
  const subjects = getSubjects()
  const grades = getGrades()
  const getGradeName = (gradeId) => grades.find(g => Number(g.id) === Number(gradeId))?.name || ''

  const columns = [
    { key: 'title', label: 'Judul' },
    { key: 'subject_id', label: 'Mapel', render: (v) => subjects.find(s => Number(s.id) === Number(v))?.name || v },
    { key: 'difficulty', label: 'Kesulitan', render: (v) => <Badge variant={v}>{v}</Badge> },
    { key: 'duration_minutes', label: 'Durasi', render: (v) => `${v} mnt` },
    { key: 'order', label: 'Urutan' },
    { key: 'min_score', label: 'Min. Score', render: (v) => `${v ?? 60}` },
    {
      key: 'published', label: 'Status',
      render: (v) => (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-body ${v !== false ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
          {v !== false ? '● Published' : '○ Draft'}
        </span>
      )
    },
  ]

  const formFields = [
    { key: 'subject_id', label: 'Mata Pelajaran', type: 'select', required: true,
      options: subjects.map(s => ({ value: s.id, label: `${s.icon} ${s.name} (${getGradeName(s.grade_id)})` })) },
    { key: 'title', label: 'Judul Topik', type: 'text', placeholder: 'Aljabar Dasar', required: true },
    { key: 'description', label: 'Deskripsi', type: 'textarea', placeholder: 'Deskripsi singkat topik...' },
    { key: 'difficulty', label: 'Tingkat Kesulitan', type: 'select', required: true,
      options: [{ value: 'Easy', label: '🟢 Easy' }, { value: 'Medium', label: '🟡 Medium' }, { value: 'Hard', label: '🔴 Hard' }] },
    { key: 'duration_minutes', label: 'Durasi (menit)', type: 'number', placeholder: '20', defaultValue: '20' },
    { key: 'order', label: 'Urutan', type: 'number', placeholder: '1', defaultValue: '1' },
    { key: 'min_score', label: 'Min. Score (unlock next level, 0-100)', type: 'number', placeholder: '60', defaultValue: '60' },
    { key: 'published', label: 'Status (Published / Draft)', type: 'select', defaultValue: 'true',
      options: [{ value: 'true', label: '✅ Published' }, { value: 'false', label: '📝 Draft' }] },
  ]

  const handleAdd = async (form) => {
    const newItem = {
      ...form,
      id: Date.now(),
      subject_id: Number(form.subject_id),
      duration_minutes: Number(form.duration_minutes || 20),
      order: Number(form.order || 1),
      min_score: Number(form.min_score ?? 60),
      published: form.published === 'true' || form.published === true,
    }
    setItems(saveTopics([...items, newItem]))
  }

  const handleEdit = async (form) => {
    const next = items.map(i => i.id === form.id ? {
      ...form,
      subject_id: Number(form.subject_id),
      duration_minutes: Number(form.duration_minutes || 20),
      order: Number(form.order || 1),
      min_score: Number(form.min_score ?? 60),
      published: form.published === 'true' || form.published === true,
    } : i)
    setItems(saveTopics(next))
  }

  const handleDelete = async (item) => {
    setItems(saveTopics(items.filter(i => i.id !== item.id)))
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
