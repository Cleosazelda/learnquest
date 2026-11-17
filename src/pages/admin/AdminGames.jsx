import { useState } from 'react'
import AdminCRUD from './AdminCRUD'
import { topics } from '../../lib/seedData'

export default function AdminGames() {
  const [items, setItems] = useState([
    { id: 1, topic_id: 1, game_type: 'wordCatch', name: 'Word Catch - Aljabar', items_count: 12 },
    { id: 2, topic_id: 1, game_type: 'memoryMatch', name: 'Memory Match - Aljabar', items_count: 6 },
    { id: 3, topic_id: 1, game_type: 'trivia', name: 'Trivia - Aljabar', items_count: 5 },
    { id: 4, topic_id: 5, game_type: 'memoryMatch', name: 'Memory Match - Sel', items_count: 6 },
    { id: 5, topic_id: 9, game_type: 'wordCatch', name: 'Word Catch - Proklamasi', items_count: 12 },
  ])

  const columns = [
    { key: 'topic_id', label: 'Topik', render: (v) => topics.find(t => t.id === v)?.title || v },
    { key: 'game_type', label: 'Tipe Game' },
    { key: 'name', label: 'Nama' },
    { key: 'items_count', label: 'Jumlah Item' },
  ]

  const formFields = [
    { key: 'topic_id', label: 'Topik', type: 'select', required: true,
      options: topics.map(t => ({ value: t.id, label: t.title })) },
    { key: 'game_type', label: 'Tipe Game', type: 'select', required: true,
      options: [
        { value: 'wordCatch', label: '🎯 Word Catch' },
        { value: 'memoryMatch', label: '🃏 Memory Match' },
        { value: 'trivia', label: '⚡ Trivia Arcade' },
      ] },
    { key: 'name', label: 'Nama Game', type: 'text', placeholder: 'Word Catch - Topik X', required: true },
    { key: 'content', label: 'Konten (JSON)', type: 'textarea',
      placeholder: '{"correctWords": ["kata1"], "incorrectWords": ["kata2"]}' },
  ]

  const handleAdd = async (form) => setItems(prev => [...prev, { ...form, id: Date.now(), topic_id: Number(form.topic_id), items_count: 0 }])
  const handleEdit = async (form) => setItems(prev => prev.map(i => i.id === form.id ? { ...form, topic_id: Number(form.topic_id) } : i))
  const handleDelete = async (item) => setItems(prev => prev.filter(i => i.id !== item.id))

  return (
    <AdminCRUD
      title="Mini Games"
      icon="🎮"
      items={items}
      columns={columns}
      formFields={formFields}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  )
}
