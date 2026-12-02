import { useState } from 'react'
import AdminCRUD from './AdminCRUD'
import { getSubjects, saveSubjects, getGrades } from '../../lib/dataStore'

export default function AdminSubjects() {
  const [items, setItems] = useState(() => getSubjects())
  const grades = getGrades()

  const columns = [
    { key: 'icon', label: 'Icon' },
    { key: 'name', label: 'Nama' },
    { key: 'grade_id', label: 'Kelas', render: (v) => grades.find(g => Number(g.id) === Number(v))?.name || v },
    { key: 'description', label: 'Deskripsi' },
  ]

  const formFields = [
    { key: 'grade_id', label: 'Kelas', type: 'select', required: true,
      options: grades.map(g => ({ value: g.id, label: g.name })) },
    { key: 'icon', label: 'Icon (emoji)', type: 'text', placeholder: '📚', required: true },
    { key: 'name', label: 'Nama Mata Pelajaran', type: 'text', placeholder: 'Mathematics', required: true },
    { key: 'color', label: 'Warna (hex)', type: 'text', placeholder: '#6C3FE0' },
    { key: 'description', label: 'Deskripsi', type: 'textarea', placeholder: 'Deskripsi singkat...' },
  ]

  const handleAdd = async (form) => {
    const next = [...items, { ...form, id: Date.now(), grade_id: Number(form.grade_id), topic_count: 0 }]
    setItems(saveSubjects(next))
  }
  const handleEdit = async (form) => {
    const next = items.map(i => i.id === form.id ? { ...form, grade_id: Number(form.grade_id) } : i)
    setItems(saveSubjects(next))
  }
  const handleDelete = async (item) => {
    const next = items.filter(i => i.id !== item.id)
    setItems(saveSubjects(next))
  }

  return (
    <AdminCRUD
      title="Mata Pelajaran"
      icon="📚"
      items={items}
      columns={columns}
      formFields={formFields}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
      emptyMessage="Belum ada mata pelajaran."
    />
  )
}
