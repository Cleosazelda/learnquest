import { useState } from 'react'
import AdminCRUD from './AdminCRUD'
import { grades as seedGrades } from '../../lib/seedData'

export default function AdminGrades() {
  const [items, setItems] = useState(seedGrades)

  const columns = [
    { key: 'emoji', label: '' },
    { key: 'name', label: 'Nama' },
    { key: 'level', label: 'Level' },
    { key: 'description', label: 'Deskripsi' },
  ]

  const formFields = [
    { key: 'emoji', label: 'Emoji', type: 'text', placeholder: '🌱' },
    { key: 'name', label: 'Nama Kelas', type: 'text', placeholder: 'Grade X', required: true },
    { key: 'level', label: 'Level (10/11/12)', type: 'number', placeholder: '10', required: true },
    { key: 'description', label: 'Deskripsi', type: 'textarea', placeholder: 'Deskripsi kelas...' },
    { key: 'color', label: 'Warna', type: 'text', placeholder: '#4CAF50' },
  ]

  const handleAdd = async (form) => setItems(prev => [...prev, { ...form, id: Date.now(), level: Number(form.level) }])
  const handleEdit = async (form) => setItems(prev => prev.map(i => i.id === form.id ? { ...form, level: Number(form.level) } : i))
  const handleDelete = async (item) => setItems(prev => prev.filter(i => i.id !== item.id))

  return (
    <AdminCRUD
      title="Kelas"
      icon="🎓"
      items={items}
      columns={columns}
      formFields={formFields}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  )
}
