import { useState } from 'react'
import AdminCRUD from './AdminCRUD'
import { subjects as seedSubjects, grades } from '../../lib/seedData'

export default function AdminSubjects() {
  const [items, setItems] = useState(seedSubjects)

  const columns = [
    { key: 'icon', label: 'Icon' },
    { key: 'name', label: 'Nama' },
    { key: 'grade_id', label: 'Kelas', render: (v) => grades.find(g => g.id === v)?.name || v },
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
    setItems(prev => [...prev, { ...form, id: Date.now(), grade_id: Number(form.grade_id), topic_count: 0 }])
  }
  const handleEdit = async (form) => {
    setItems(prev => prev.map(i => i.id === form.id ? { ...form, grade_id: Number(form.grade_id) } : i))
  }
  const handleDelete = async (item) => {
    setItems(prev => prev.filter(i => i.id !== item.id))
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
