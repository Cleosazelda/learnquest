import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Plus, Trash2, Edit2, FileText, HelpCircle, Gamepad2, Upload, ShieldAlert } from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { authorizeAndAudit } from '../../lib/security/rbacAbac'
import { recordAuditEvent } from '../../lib/security/auditTrail'
import { sanitizeInput } from '../../lib/security/crypto'
import {
  getGrades,
  getSubjectsByGrade,
  getTopicsBySubject,
  getTopics,
  saveTopics,
  deleteTopicCascade,
  getMaterials,
  saveMaterials,
  getMaterialsByTopic,
  getQuestions,
  saveQuestions,
  getGames,
  saveGames,
} from '../../lib/dataStore'
import { saveUploadedFile, deleteUploadedFile } from '../../lib/fileStore'

export default function AdminData() {
  const { currentUser } = useOutletContext() || {}
  const [policyError, setPolicyError] = useState('')
  const grades = getGrades()
  const [selectedGradeId, setSelectedGradeId] = useState(() => grades[0]?.id || 1)
  const subjectsForGrade = getSubjectsByGrade(selectedGradeId)
  const [selectedSubjectId, setSelectedSubjectId] = useState(() => subjectsForGrade[0]?.id || 1)

  const [refreshTick, setRefreshTick] = useState(0)
  const reload = () => setRefreshTick(t => t + 1)

  // Ensure selectedSubjectId belongs to selectedGradeId
  const activeSubjectId = subjectsForGrade.some(s => Number(s.id) === Number(selectedSubjectId))
    ? selectedSubjectId
    : (subjectsForGrade[0]?.id || 1)

  const levels = getTopicsBySubject(activeSubjectId)
  const allQuestions = getQuestions()
  const allGames = getGames()

  // ---- Modal 1: Tambah Level + Kuis (Wajib) + Materi/Game (Opsional) ----
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newQuestions, setNewQuestions] = useState([
    { question: '', optA: '', optB: '', optC: '', optD: '', correct: 0, explanation: '' },
  ])
  const [includeMaterial, setIncludeMaterial] = useState(false)
  const [matMode, setMatMode] = useState('text') // 'text' | 'ppt'
  const [matTitle, setMatTitle] = useState('')
  const [matText, setMatText] = useState('')
  const [matFile, setMatFile] = useState(null)

  const [includeGame, setIncludeGame] = useState(false)
  const [gameName, setGameName] = useState('')
  const [gameCorrectWords, setGameCorrectWords] = useState('')
  const [gameWrongWords, setGameWrongWords] = useState('')
  const [saving, setSaving] = useState(false)

  // ---- Modal 2: Edit Kuis per Level ----
  const [quizModalTopic, setQuizModalTopic] = useState(null)
  const [qForm, setQForm] = useState({ question: '', optA: '', optB: '', optC: '', optD: '', correct: 0, explanation: '' })
  const [editingQId, setEditingQId] = useState(null)

  // ---- Modal 3: Edit Materi per Level ----
  const [matModalTopic, setMatModalTopic] = useState(null)
  const [mMode, setMMode] = useState('text')
  const [mTitle, setMTitle] = useState('')
  const [mText, setMText] = useState('')
  const [mFile, setMFile] = useState(null)

  // ---- Modal 4: Edit Game per Level ----
  const [gameModalTopic, setGameModalTopic] = useState(null)
  const [gName, setGName] = useState('')
  const [gCorrect, setGCorrect] = useState('')
  const [gWrong, setGWrong] = useState('')

  void refreshTick

  const checkAccess = async (action) => {
    setPolicyError('')
    const decision = await authorizeAndAudit(currentUser, action, {
      subjectName: currentSubject?.name,
      gradeLevel: currentGrade?.level,
    })
    if (!decision.allowed) {
      setPolicyError(decision.reason)
      return false
    }
    return true
  }

  const openAddLevel = async () => {
    if (!(await checkAccess('level:create'))) return
    setNewTitle('')
    setNewQuestions([{ question: '', optA: '', optB: '', optC: '', optD: '', correct: 0, explanation: '' }])
    setIncludeMaterial(false)
    setMatMode('text')
    setMatTitle('')
    setMatText('')
    setMatFile(null)
    setIncludeGame(false)
    setGameName('')
    setGameCorrectWords('')
    setGameWrongWords('')
    setAddModalOpen(true)
  }

  const handleSaveNewLevel = async (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    const validQs = newQuestions.filter(q => q.question.trim() && q.optA.trim() && q.optB.trim())
    if (validQs.length === 0) {
      alert('Minimal isi 1 soal kuis (Pertanyaan, Pilihan A, dan Pilihan B).')
      return
    }

    setSaving(true)
    try {
      const topicId = Date.now()
      const nextOrder = levels.length > 0 ? Math.max(...levels.map(l => l.order || 0)) + 1 : 1

      // 1. Save Level / Topic (otomatis jadi level terbaru)
      const newTopic = {
        id: topicId,
        subject_id: Number(activeSubjectId),
        title: newTitle.trim(),
        description: `Level ${nextOrder} — ${newTitle.trim()}`,
        difficulty: 'Medium',
        duration_minutes: 20,
        order: nextOrder,
        min_score: 0,
        published: true,
      }
      saveTopics([...getTopics(), newTopic])

      // 2. Save Quiz Questions (Wajib)
      const qsToSave = validQs.map((q, idx) => {
        const opts = [q.optA, q.optB, q.optC, q.optD].map(o => o.trim()).filter(Boolean)
        return {
          id: `${topicId}_q_${Date.now()}_${idx}`,
          topic_id: topicId,
          type: 'multiple_choice',
          question: q.question.trim(),
          question_text: q.question.trim(),
          options: opts,
          options_json: JSON.stringify(opts),
          correct_index: Number(q.correct || 0),
          correct_answer: String(q.correct || 0),
          explanation: q.explanation.trim(),
          order: idx + 1,
        }
      })
      saveQuestions([...getQuestions(), ...qsToSave])

      // 3. Save Material (Opsional)
      if (includeMaterial) {
        const matId = Date.now() + 10
        if (matMode === 'ppt' && matFile) {
          const savedFile = await saveUploadedFile(`ppt_${matId}`, matFile)
          saveMaterials([
            ...getMaterials(),
            {
              id: matId,
              topic_id: topicId,
              content_type: 'ppt',
              type: 'ppt',
              title: matTitle.trim() || matFile.name,
              content: '',
              file_id: savedFile.id,
              file_name: savedFile.name,
              file_size: savedFile.size,
              order: 1,
            },
          ])
        } else if (matMode === 'text' && matText.trim()) {
          saveMaterials([
            ...getMaterials(),
            {
              id: matId,
              topic_id: topicId,
              content_type: 'text',
              type: 'intro',
              title: matTitle.trim() || newTitle.trim(),
              content: matText.trim(),
              order: 1,
            },
          ])
        }
      }

      // 4. Save Game (Opsional - Word Catch sederhana)
      if (includeGame && gameCorrectWords.trim()) {
        const correctWords = gameCorrectWords.split(',').map(s => s.trim()).filter(Boolean)
        const incorrectWords = gameWrongWords.split(',').map(s => s.trim()).filter(Boolean)
        saveGames([
          ...getGames(),
          {
            id: Date.now() + 20,
            topic_id: topicId,
            game_type: 'wordCatch',
            name: gameName.trim() || `Tangkap Kata - ${newTitle.trim()}`,
            content: JSON.stringify({ correctWords, incorrectWords }),
            items_count: correctWords.length + incorrectWords.length,
            published: true,
          },
        ])
      }

      setAddModalOpen(false)
      await recordAuditEvent({
        actorId: currentUser?.sub || 'admin',
        actorEmail: currentUser?.email || 'admin',
        actorRole: currentUser?.role || 'admin',
        action: 'CREATE_LEVEL',
        resource: `${currentSubject?.name} (${currentGrade?.name}) - ${sanitizeInput(newTitle)}`,
        status: 'ALLOW',
        details: `Menambahkan Level ${nextOrder} dengan ${qsToSave.length} soal kuis.`,
      })
      reload()
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteLevel = async (level) => {
    if (!(await checkAccess('level:delete'))) return
    if (confirm(`Hapus Level "${level.title}"? Semua soal, materi, dan game pada level ini juga akan terhapus di halaman siswa.`)) {
      deleteTopicCascade(level.id)
      await recordAuditEvent({
        actorId: currentUser?.sub || 'admin',
        actorEmail: currentUser?.email || 'admin',
        actorRole: currentUser?.role || 'admin',
        action: 'DELETE_LEVEL',
        resource: `${currentSubject?.name} - ${level.title}`,
        status: 'ALLOW',
        details: 'Menghapus level beserta soal, materi, dan game terkait.',
      })
      reload()
    }
  }

  // ---- Handlers for editing Quiz inside an existing Level ----
  const topicQuestions = quizModalTopic
    ? allQuestions.filter(q => Number(q.topic_id) === Number(quizModalTopic.id))
    : []

  const handleSaveQuestionInModal = (e) => {
    e.preventDefault()
    if (!qForm.question.trim() || !qForm.optA.trim() || !qForm.optB.trim()) return
    const opts = [qForm.optA, qForm.optB, qForm.optC, qForm.optD].map(o => o.trim()).filter(Boolean)

    if (editingQId) {
      saveQuestions(getQuestions().map(q => q.id === editingQId ? {
        ...q,
        question: qForm.question.trim(),
        question_text: qForm.question.trim(),
        options: opts,
        options_json: JSON.stringify(opts),
        correct_index: Number(qForm.correct || 0),
        correct_answer: String(qForm.correct || 0),
        explanation: qForm.explanation.trim(),
      } : q))
    } else {
      saveQuestions([...getQuestions(), {
        id: `${quizModalTopic.id}_q_${Date.now()}`,
        topic_id: Number(quizModalTopic.id),
        type: 'multiple_choice',
        question: qForm.question.trim(),
        question_text: qForm.question.trim(),
        options: opts,
        options_json: JSON.stringify(opts),
        correct_index: Number(qForm.correct || 0),
        correct_answer: String(qForm.correct || 0),
        explanation: qForm.explanation.trim(),
        order: topicQuestions.length + 1,
      }])
    }
    setEditingQId(null)
    setQForm({ question: '', optA: '', optB: '', optC: '', optD: '', correct: 0, explanation: '' })
    reload()
  }

  const handleDeleteQuestion = (qId) => {
    if (confirm('Hapus soal ini?')) {
      saveQuestions(getQuestions().filter(q => q.id !== qId))
      reload()
    }
  }

  // ---- Handlers for Material Modal ----
  const topicMaterials = matModalTopic ? getMaterialsByTopic(matModalTopic.id) : []

  const handleAddMaterialInModal = async (e) => {
    e.preventDefault()
    const matId = Date.now()
    if (mMode === 'ppt') {
      if (!mFile) { alert('Pilih file PPT / PPTX / PDF terlebih dahulu.'); return }
      const savedFile = await saveUploadedFile(`ppt_${matId}`, mFile)
      saveMaterials([...getMaterials(), {
        id: matId,
        topic_id: Number(matModalTopic.id),
        content_type: 'ppt',
        type: 'ppt',
        title: mTitle.trim() || mFile.name,
        content: '',
        file_id: savedFile.id,
        file_name: savedFile.name,
        file_size: savedFile.size,
        order: topicMaterials.length + 1,
      }])
    } else {
      if (!mText.trim()) return
      saveMaterials([...getMaterials(), {
        id: matId,
        topic_id: Number(matModalTopic.id),
        content_type: 'text',
        type: 'intro',
        title: mTitle.trim() || matModalTopic.title,
        content: mText.trim(),
        order: topicMaterials.length + 1,
      }])
    }
    setMTitle('')
    setMText('')
    setMFile(null)
    reload()
  }

  const handleDeleteMaterial = async (m) => {
    if (confirm(`Hapus materi "${m.title}"?`)) {
      if (m.file_id) await deleteUploadedFile(m.file_id).catch(() => {})
      saveMaterials(getMaterials().filter(item => item.id !== m.id))
      reload()
    }
  }

  // ---- Handlers for Game Modal ----
  const topicGames = gameModalTopic
    ? allGames.filter(g => Number(g.topic_id) === Number(gameModalTopic.id))
    : []

  const handleAddGameInModal = (e) => {
    e.preventDefault()
    if (!gCorrect.trim()) return
    const correctWords = gCorrect.split(',').map(s => s.trim()).filter(Boolean)
    const incorrectWords = gWrong.split(',').map(s => s.trim()).filter(Boolean)
    saveGames([...getGames(), {
      id: Date.now(),
      topic_id: Number(gameModalTopic.id),
      game_type: 'wordCatch',
      name: gName.trim() || `Tangkap Kata - ${gameModalTopic.title}`,
      content: JSON.stringify({ correctWords, incorrectWords }),
      items_count: correctWords.length + incorrectWords.length,
      published: true,
    }])
    setGName('')
    setGCorrect('')
    setGWrong('')
    reload()
  }

  const handleDeleteGame = (gId) => {
    if (confirm('Hapus game ini?')) {
      saveGames(getGames().filter(g => g.id !== gId))
      reload()
    }
  }

  const currentGrade = grades.find(g => Number(g.id) === Number(selectedGradeId))
  const currentSubject = subjectsForGrade.find(s => Number(s.id) === Number(activeSubjectId))

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-pixel text-quest-gold text-base sm:text-lg">📝 Kelola Data & Kuis</h1>
          <p className="font-body text-white/55 text-xs sm:text-sm mt-1">
            Pilih Kelas dan Mata Pelajaran, lalu tambahkan Level baru (Kuis wajib, Materi & Game opsional).
          </p>
        </div>
        <Button variant="primary" onClick={openAddLevel} icon={<Plus size={16} />}>
          Tambah Level & Kuis Baru
        </Button>
      </div>

      {policyError && (
        <div className="mb-4 p-3.5 rounded-xl bg-red-500/15 border border-red-500/40 flex items-center gap-2.5 text-red-300 font-body text-xs">
          <ShieldAlert size={16} className="flex-shrink-0" />
          <span>{policyError}</span>
        </div>
      )}

      {/* Step 1: Grade Tabs */}
      <div className="mb-4">
        <div className="font-body text-white/50 text-xs mb-2 font-semibold">1. PILIH KELAS</div>
        <div className="grid grid-cols-3 gap-2.5">
          {grades.map(g => {
            const active = Number(g.id) === Number(selectedGradeId)
            return (
              <button
                key={g.id}
                onClick={() => {
                  setSelectedGradeId(g.id)
                  const firstSubj = getSubjectsByGrade(g.id)[0]
                  if (firstSubj) setSelectedSubjectId(firstSubj.id)
                }}
                className={`p-3 rounded-xl border-2 font-body font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                  active
                    ? 'bg-quest-purple/30 border-quest-gold text-white shadow-glow'
                    : 'bg-[#1F173D] border-white/10 text-white/60 hover:border-white/30'
                }`}
              >
                <span>{g.emoji}</span>
                <span>{g.name}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Step 2: Subject Tabs */}
      <div className="mb-6">
        <div className="font-body text-white/50 text-xs mb-2 font-semibold">2. PILIH MATA PELAJARAN</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {subjectsForGrade.map(s => {
            const active = Number(s.id) === Number(activeSubjectId)
            const count = getTopicsBySubject(s.id).length
            return (
              <button
                key={s.id}
                onClick={() => setSelectedSubjectId(s.id)}
                className={`p-3.5 rounded-xl border-2 font-body text-left transition-all flex items-center justify-between ${
                  active
                    ? 'bg-[#2B2054] border-[#00E5FF] text-white'
                    : 'bg-[#1F173D] border-white/10 text-white/60 hover:border-white/30'
                }`}
              >
                <div className="flex items-center gap-2.5 font-bold text-sm">
                  <span className="text-xl">{s.icon}</span>
                  <span>{s.name}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs">{count} Level</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Table of Levels for selected Grade + Subject */}
      <div className="rounded-2xl bg-[#1F173D] border border-white/10 overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="font-body font-bold text-white text-sm">
            Daftar Level — {currentGrade?.name} · {currentSubject?.name}
          </div>
          <span className="font-body text-xs text-white/50">{levels.length} level tersedia</span>
        </div>

        {levels.length === 0 ? (
          <div className="p-10 text-center">
            <div className="text-4xl mb-3">📭</div>
            <p className="font-body text-white/60 text-sm mb-4">
              Belum ada level untuk {currentSubject?.name} ({currentGrade?.name}).
            </p>
            <Button variant="primary" size="sm" onClick={openAddLevel} icon={<Plus size={14} />}>
              Tambah Level Pertama
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="border-b border-white/10 bg-black/20">
                  <th className="px-4 py-3 text-left text-white/50 text-xs font-semibold">Level</th>
                  <th className="px-4 py-3 text-left text-white/50 text-xs font-semibold">Judul Topik</th>
                  <th className="px-4 py-3 text-left text-white/50 text-xs font-semibold">Materi (Opsional)</th>
                  <th className="px-4 py-3 text-left text-white/50 text-xs font-semibold">Kuis (Wajib)</th>
                  <th className="px-4 py-3 text-left text-white/50 text-xs font-semibold">Game (Opsional)</th>
                  <th className="px-4 py-3 text-right text-white/50 text-xs font-semibold">Hapus Level</th>
                </tr>
              </thead>
              <tbody>
                {levels.map((lvl, idx) => {
                  const matCount = getMaterialsByTopic(lvl.id).length
                  const qCount = allQuestions.filter(q => Number(q.topic_id) === Number(lvl.id)).length
                  const gCount = allGames.filter(g => Number(g.topic_id) === Number(lvl.id)).length

                  return (
                    <tr key={lvl.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3.5 font-bold text-quest-gold whitespace-nowrap">
                        Level {idx + 1}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-white">
                        {lvl.title}
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => { setMatModalTopic(lvl); setMTitle(''); setMText(''); setMFile(null) }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            matCount > 0
                              ? 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30'
                              : 'bg-white/5 text-white/50 hover:bg-white/15'
                          }`}
                        >
                          <FileText size={13} />
                          {matCount > 0 ? `${matCount} Materi` : '+ Tambah Materi'}
                        </button>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => {
                            setQuizModalTopic(lvl)
                            setEditingQId(null)
                            setQForm({ question: '', optA: '', optB: '', optC: '', optD: '', correct: 0, explanation: '' })
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            qCount > 0
                              ? 'bg-purple-500/20 text-purple-300 hover:bg-purple-500/30'
                              : 'bg-red-500/20 text-red-300 hover:bg-red-500/30'
                          }`}
                        >
                          <HelpCircle size={13} />
                          {qCount > 0 ? `${qCount} Soal` : '⚠ Isi Soal'}
                        </button>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => { setGameModalTopic(lvl); setGName(''); setGCorrect(''); setGWrong('') }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            gCount > 0
                              ? 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30'
                              : 'bg-white/5 text-white/50 hover:bg-white/15'
                          }`}
                        >
                          <Gamepad2 size={13} />
                          {gCount > 0 ? `${gCount} Game` : '+ Tambah Game'}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          onClick={() => handleDeleteLevel(lvl)}
                          className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/25 text-red-400 transition-colors"
                          title="Hapus Level & Kuis"
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ================================================================ */}
      {/* MODAL 1: Tambah Level Baru (Otomatis jadi Level Terbaru) */}
      {/* ================================================================ */}
      <Modal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title={`Tambah Level ${levels.length + 1} (${currentSubject?.name})`}
        maxW="max-w-2xl"
      >
        <form onSubmit={handleSaveNewLevel} className="space-y-5">
          <div>
            <label className="font-body text-white/80 text-xs font-bold mb-1 block">
              Judul Topik / Level {levels.length + 1} *
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              placeholder="Contoh: Persamaan Linear Dua Variabel"
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/20 font-body text-white text-sm focus:outline-none focus:border-quest-gold"
            />
          </div>

          {/* Kuis (Wajib) */}
          <div className="p-4 rounded-xl bg-white/5 border border-purple-400/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-body font-bold text-purple-300 text-sm">❓ Soal Kuis (Wajib, min. 1 soal)</span>
              <button
                type="button"
                onClick={() => setNewQuestions(prev => [...prev, { question: '', optA: '', optB: '', optC: '', optD: '', correct: 0, explanation: '' }])}
                className="text-xs font-body font-bold text-quest-gold hover:underline"
              >
                + Tambah Soal Lagi
              </button>
            </div>

            {newQuestions.map((q, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#161032] border border-white/10 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white/70">Soal #{idx + 1}</span>
                  {newQuestions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setNewQuestions(prev => prev.filter((_, i) => i !== idx))}
                      className="text-xs text-red-400 hover:underline"
                    >
                      Hapus
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  required={idx === 0}
                  value={q.question}
                  onChange={e => setNewQuestions(prev => prev.map((it, i) => i === idx ? { ...it, question: e.target.value } : it))}
                  placeholder="Tulis pertanyaan..."
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 font-body text-white text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" required={idx === 0} value={q.optA} onChange={e => setNewQuestions(prev => prev.map((it, i) => i === idx ? { ...it, optA: e.target.value } : it))} placeholder="Pilihan A *" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
                  <input type="text" required={idx === 0} value={q.optB} onChange={e => setNewQuestions(prev => prev.map((it, i) => i === idx ? { ...it, optB: e.target.value } : it))} placeholder="Pilihan B *" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
                  <input type="text" value={q.optC} onChange={e => setNewQuestions(prev => prev.map((it, i) => i === idx ? { ...it, optC: e.target.value } : it))} placeholder="Pilihan C" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
                  <input type="text" value={q.optD} onChange={e => setNewQuestions(prev => prev.map((it, i) => i === idx ? { ...it, optD: e.target.value } : it))} placeholder="Pilihan D" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    value={q.correct}
                    onChange={e => setNewQuestions(prev => prev.map((it, i) => i === idx ? { ...it, correct: Number(e.target.value) } : it))}
                    className="px-2.5 py-1.5 rounded-lg bg-[#161032] border border-white/20 text-white text-xs"
                  >
                    <option value={0}>Jawaban Benar: A</option>
                    <option value={1}>Jawaban Benar: B</option>
                    <option value={2}>Jawaban Benar: C</option>
                    <option value={3}>Jawaban Benar: D</option>
                  </select>
                  <input
                    type="text"
                    value={q.explanation}
                    onChange={e => setNewQuestions(prev => prev.map((it, i) => i === idx ? { ...it, explanation: e.target.value } : it))}
                    placeholder="Pembahasan singkat (opsional)"
                    className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Materi (Opsional) */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <label className="flex items-center gap-2.5 cursor-pointer font-body font-bold text-sm text-blue-300">
              <input
                type="checkbox"
                checked={includeMaterial}
                onChange={e => setIncludeMaterial(e.target.checked)}
                className="w-4 h-4 accent-blue-400"
              />
              📄 Tambahkan Materi Pembelajaran (Opsional)
            </label>
            {includeMaterial && (
              <div className="mt-3 space-y-3">
                <div className="flex gap-2">
                  <button type="button" onClick={() => setMatMode('text')} className={`flex-1 py-2 rounded-lg text-xs font-bold border ${matMode === 'text' ? 'bg-blue-500/20 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-white/50'}`}>
                    📝 Tulis Teks
                  </button>
                  <button type="button" onClick={() => setMatMode('ppt')} className={`flex-1 py-2 rounded-lg text-xs font-bold border ${matMode === 'ppt' ? 'bg-orange-500/20 border-orange-400 text-white' : 'bg-white/5 border-white/10 text-white/50'}`}>
                    📊 Upload PPT / PDF
                  </button>
                </div>
                <input
                  type="text"
                  value={matTitle}
                  onChange={e => setMatTitle(e.target.value)}
                  placeholder="Judul Materi"
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs"
                />
                {matMode === 'ppt' ? (
                  <label className="flex flex-col items-center p-4 rounded-xl border border-dashed border-orange-400/50 bg-orange-500/5 cursor-pointer">
                    <Upload size={20} className="text-orange-400 mb-1" />
                    <span className="text-xs text-white">{matFile ? matFile.name : 'Klik pilih file .ppt / .pptx / .pdf'}</span>
                    <input type="file" accept=".ppt,.pptx,.pdf" className="hidden" onChange={e => setMatFile(e.target.files?.[0] || null)} />
                  </label>
                ) : (
                  <textarea
                    rows={3}
                    value={matText}
                    onChange={e => setMatText(e.target.value)}
                    placeholder="Tulis isi materi di sini..."
                    className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs"
                  />
                )}
              </div>
            )}
          </div>

          {/* Game Ice Breaking (Opsional) */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <label className="flex items-center gap-2.5 cursor-pointer font-body font-bold text-sm text-amber-300">
              <input
                type="checkbox"
                checked={includeGame}
                onChange={e => setIncludeGame(e.target.checked)}
                className="w-4 h-4 accent-amber-400"
              />
              🎮 Tambahkan Game Ice Breaking (Opsional)
            </label>
            {includeGame && (
              <div className="mt-3 space-y-2.5">
                <input
                  type="text"
                  value={gameName}
                  onChange={e => setGameName(e.target.value)}
                  placeholder="Nama Game (mis: Tangkap Kata Aljabar)"
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs"
                />
                <input
                  type="text"
                  value={gameCorrectWords}
                  onChange={e => setGameCorrectWords(e.target.value)}
                  placeholder="Kata Benar, pisahkan dengan koma (mis: Variabel, Koefisien)"
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs"
                />
                <input
                  type="text"
                  value={gameWrongWords}
                  onChange={e => setGameWrongWords(e.target.value)}
                  placeholder="Kata Pengecoh, pisahkan dengan koma (mis: Fotosintesis, Osmosis)"
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs"
                />
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setAddModalOpen(false)} className="flex-1">Batal</Button>
            <Button type="submit" variant="primary" className="flex-1" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Level Baru'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* ================================================================ */}
      {/* MODAL 2: Kelola Soal Kuis pada Level tertentu */}
      {/* ================================================================ */}
      <Modal
        isOpen={!!quizModalTopic}
        onClose={() => setQuizModalTopic(null)}
        title={`Soal Kuis — ${quizModalTopic?.title || ''}`}
        maxW="max-w-2xl"
      >
        <div className="space-y-4">
          {topicQuestions.length > 0 && (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {topicQuestions.map((q, idx) => (
                <div key={q.id} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-body font-bold text-white text-xs">
                      {idx + 1}. {q.question_text || q.question}
                    </div>
                    {Array.isArray(q.options) && q.options.length > 0 && (
                      <div className="font-body text-green-400 text-xs mt-0.5">
                        ✓ {String.fromCharCode(65 + Number(q.correct_index ?? 0))}. {q.options[Number(q.correct_index ?? 0)]}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    {q.type !== 'drag_drop' && (
                      <button
                        onClick={() => {
                          setEditingQId(q.id)
                          setQForm({
                            question: q.question_text || q.question || '',
                            optA: q.options?.[0] || '',
                            optB: q.options?.[1] || '',
                            optC: q.options?.[2] || '',
                            optD: q.options?.[3] || '',
                            correct: Number(q.correct_index ?? 0),
                            explanation: q.explanation || '',
                          })
                        }}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                      >
                        <Edit2 size={13} />
                      </button>
                    )}
                    <button onClick={() => handleDeleteQuestion(q.id)} className="p-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-400">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSaveQuestionInModal} className="p-4 rounded-xl bg-[#161032] border border-white/15 space-y-2.5">
            <div className="font-body font-bold text-quest-gold text-xs">
              {editingQId ? 'Edit Soal' : '+ Tambah Soal Baru'}
            </div>
            <input
              type="text"
              required
              value={qForm.question}
              onChange={e => setQForm(f => ({ ...f, question: e.target.value }))}
              placeholder="Tulis pertanyaan..."
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" required value={qForm.optA} onChange={e => setQForm(f => ({ ...f, optA: e.target.value }))} placeholder="Pilihan A *" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
              <input type="text" required value={qForm.optB} onChange={e => setQForm(f => ({ ...f, optB: e.target.value }))} placeholder="Pilihan B *" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
              <input type="text" value={qForm.optC} onChange={e => setQForm(f => ({ ...f, optC: e.target.value }))} placeholder="Pilihan C" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
              <input type="text" value={qForm.optD} onChange={e => setQForm(f => ({ ...f, optD: e.target.value }))} placeholder="Pilihan D" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={qForm.correct}
                onChange={e => setQForm(f => ({ ...f, correct: Number(e.target.value) }))}
                className="px-2.5 py-1.5 rounded-lg bg-[#161032] border border-white/20 text-white text-xs"
              >
                <option value={0}>Jawaban Benar: A</option>
                <option value={1}>Jawaban Benar: B</option>
                <option value={2}>Jawaban Benar: C</option>
                <option value={3}>Jawaban Benar: D</option>
              </select>
              <input
                type="text"
                value={qForm.explanation}
                onChange={e => setQForm(f => ({ ...f, explanation: e.target.value }))}
                placeholder="Pembahasan (opsional)"
                className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs"
              />
            </div>
            <div className="flex gap-2 pt-1">
              {editingQId && (
                <Button type="button" variant="ghost" size="sm" onClick={() => { setEditingQId(null); setQForm({ question: '', optA: '', optB: '', optC: '', optD: '', correct: 0, explanation: '' }) }}>
                  Batal Edit
                </Button>
              )}
              <Button type="submit" variant="primary" size="sm" className="flex-1">
                {editingQId ? 'Simpan Perubahan' : 'Simpan Soal'}
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* ================================================================ */}
      {/* MODAL 3: Kelola Materi (Opsional) */}
      {/* ================================================================ */}
      <Modal
        isOpen={!!matModalTopic}
        onClose={() => setMatModalTopic(null)}
        title={`Materi — ${matModalTopic?.title || ''}`}
        maxW="max-w-xl"
      >
        <div className="space-y-4">
          {topicMaterials.length > 0 && (
            <div className="space-y-2 max-h-44 overflow-y-auto">
              {topicMaterials.map(m => (
                <div key={m.id} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-body font-bold text-white text-xs truncate">{m.title}</div>
                    <div className="font-body text-white/50 text-xs">
                      {m.content_type === 'ppt' ? `📊 PPT: ${m.file_name}` : '📝 Teks'}
                    </div>
                  </div>
                  <button onClick={() => handleDeleteMaterial(m)} className="p-1.5 rounded-lg bg-red-500/15 text-red-400">
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleAddMaterialInModal} className="p-4 rounded-xl bg-[#161032] border border-white/15 space-y-3">
            <div className="font-body font-bold text-blue-300 text-xs">+ Tambah Materi Baru</div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setMMode('text')} className={`flex-1 py-2 rounded-lg text-xs font-bold border ${mMode === 'text' ? 'bg-blue-500/20 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-white/50'}`}>
                📝 Tulis Teks
              </button>
              <button type="button" onClick={() => setMMode('ppt')} className={`flex-1 py-2 rounded-lg text-xs font-bold border ${mMode === 'ppt' ? 'bg-orange-500/20 border-orange-400 text-white' : 'bg-white/5 border-white/10 text-white/50'}`}>
                📊 Upload PPT / PDF
              </button>
            </div>
            <input type="text" required value={mTitle} onChange={e => setMTitle(e.target.value)} placeholder="Judul Materi *" className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
            {mMode === 'ppt' ? (
              <label className="flex flex-col items-center p-4 rounded-xl border border-dashed border-orange-400/50 bg-orange-500/5 cursor-pointer">
                <Upload size={20} className="text-orange-400 mb-1" />
                <span className="text-xs text-white">{mFile ? mFile.name : 'Klik pilih file .ppt / .pptx / .pdf'}</span>
                <input type="file" accept=".ppt,.pptx,.pdf" className="hidden" onChange={e => setMFile(e.target.files?.[0] || null)} />
              </label>
            ) : (
              <textarea rows={3} required value={mText} onChange={e => setMText(e.target.value)} placeholder="Isi materi..." className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
            )}
            <Button type="submit" variant="primary" size="sm" className="w-full">Simpan Materi</Button>
          </form>
        </div>
      </Modal>

      {/* ================================================================ */}
      {/* MODAL 4: Kelola Game Ice Breaking (Opsional) */}
      {/* ================================================================ */}
      <Modal
        isOpen={!!gameModalTopic}
        onClose={() => setGameModalTopic(null)}
        title={`Game Ice Breaking — ${gameModalTopic?.title || ''}`}
        maxW="max-w-xl"
      >
        <div className="space-y-4">
          {topicGames.length > 0 && (
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {topicGames.map(g => (
                <div key={g.id} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-body font-bold text-white text-xs">{g.name}</div>
                    <div className="font-body text-white/50 text-xs">{g.game_type} · {g.items_count || 0} item</div>
                  </div>
                  <button onClick={() => handleDeleteGame(g.id)} className="p-1.5 rounded-lg bg-red-500/15 text-red-400">
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleAddGameInModal} className="p-4 rounded-xl bg-[#161032] border border-white/15 space-y-2.5">
            <div className="font-body font-bold text-amber-300 text-xs">+ Tambah Game Tangkap Kata</div>
            <input type="text" required value={gName} onChange={e => setGName(e.target.value)} placeholder="Nama Game *" className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
            <input type="text" required value={gCorrect} onChange={e => setGCorrect(e.target.value)} placeholder="Kata Benar, pisahkan dengan koma *" className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
            <input type="text" required value={gWrong} onChange={e => setGWrong(e.target.value)} placeholder="Kata Pengecoh, pisahkan dengan koma *" className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs" />
            <Button type="submit" variant="primary" size="sm" className="w-full">Simpan Game</Button>
          </form>
        </div>
      </Modal>
    </div>
  )
}
