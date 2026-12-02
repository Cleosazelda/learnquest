import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, BookOpen, Lightbulb, Code2, FileText, Download, Presentation } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import ProgressBar from '../components/ui/ProgressBar'
import Button from '../components/ui/Button'
import { useGame } from '../store/GameContext'
import { getMaterialsByTopic, hasQuestionsForTopic, hasGamesForTopic } from '../lib/dataStore'
import { getUploadedFile } from '../lib/fileStore'

const typeMeta = {
  intro: { label: 'Intro', icon: BookOpen },
  concepts: { label: 'Concepts', icon: Lightbulb },
  examples: { label: 'Examples', icon: Code2 },
  summary: { label: 'Summary', icon: FileText },
  ppt: { label: 'Presentasi', icon: Presentation },
}

function renderMarkdown(content) {
  if (!content) return null
  const lines = content.split('\n')
  const elements = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('# ')) {
      elements.push(<h2 key={i} className="font-pixel text-quest-gold text-sm mb-3 mt-4">{line.slice(2)}</h2>)
    } else if (line.startsWith('## ')) {
      elements.push(<h3 key={i} className="font-pixel text-quest-cyan text-xs mb-2 mt-4" style={{ color: '#00E5FF' }}>{line.slice(3)}</h3>)
    } else if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(<p key={i} className="font-body font-bold text-white text-sm mb-2">{line.slice(2, -2)}</p>)
    } else if (line.startsWith('- ')) {
      elements.push(<li key={i} className="font-body text-white/80 text-sm mb-1 ml-4 list-disc">{renderInline(line.slice(2))}</li>)
    } else if (line.startsWith('| ') && line.includes('|')) {
      const tableLines = []
      while (i < lines.length && lines[i].startsWith('|')) {
        tableLines.push(lines[i])
        i++
      }
      elements.push(
        <div key={i} className="overflow-x-auto my-4 rounded-xl border border-white/10">
          <table className="w-full text-sm font-body">
            <tbody>
              {tableLines.filter(l => !l.match(/^\|[-| ]+\|$/)).map((tl, ti) => {
                const cells = tl.split('|').filter((_, ci) => ci > 0 && ci < tl.split('|').length - 1)
                return (
                  <tr key={ti} className={ti === 0 ? 'bg-quest-purple/20' : 'border-t border-white/5 hover:bg-white/5'}>
                    {cells.map((cell, ci) => (
                      ti === 0
                        ? <th key={ci} className="px-3 py-2 text-left text-quest-gold font-bold text-xs">{cell.trim()}</th>
                        : <td key={ci} className="px-3 py-2 text-white/80">{renderInline(cell.trim())}</td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )
      continue
    } else if (line.startsWith('---')) {
      elements.push(<hr key={i} className="border-white/10 my-4" />)
    } else if (line.trim() === '') {
      elements.push(<div key={i} className="h-2" />)
    } else {
      elements.push(<p key={i} className="font-body text-white/80 text-sm mb-2 leading-relaxed">{renderInline(line)}</p>)
    }
    i++
  }
  return elements
}

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-white font-bold">{part.slice(2, -2)}</strong>
    }
    return part
  })
}

function PptMaterialViewer({ material }) {
  const [fileUrl, setFileUrl] = useState(null)
  const [fileRecord, setFileRecord] = useState(null)

  useEffect(() => {
    let revokeUrl = null
    const load = async () => {
      if (!material?.file_id) return
      const rec = await getUploadedFile(material.file_id)
      if (rec && rec.data) {
        const blob = new Blob([rec.data], { type: rec.type })
        const url = URL.createObjectURL(blob)
        revokeUrl = url
        setFileRecord(rec)
        setFileUrl(url)
      }
    }
    load()
    return () => {
      if (revokeUrl) URL.revokeObjectURL(revokeUrl)
    }
  }, [material?.file_id])

  const fileName = material.file_name || fileRecord?.name || 'Materi_Presentasi.pptx'
  const isPdf = fileName.toLowerCase().endsWith('.pdf')
  const sizeKB = material.file_size ? Math.round(material.file_size / 1024) : null

  return (
    <div className="space-y-4">
      <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/15 to-amber-500/10 border border-orange-400/30 text-center">
        <div className="text-5xl mb-3">📊</div>
        <div className="font-pixel text-quest-gold text-xs mb-2">{fileName}</div>
        {sizeKB !== null && (
          <div className="font-body text-white/50 text-xs mb-4">Ukuran file: {sizeKB} KB</div>
        )}
        {material.content && (
          <p className="font-body text-white/75 text-sm mb-5 max-w-lg mx-auto">{material.content}</p>
        )}
        {fileUrl ? (
          <a
            href={fileUrl}
            download={fileName}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-quest-gold text-black font-pixel text-xs hover:brightness-110 transition-all"
          >
            <Download size={16} /> Buka / Download Presentasi
          </a>
        ) : (
          <p className="font-body text-amber-300/80 text-xs">File presentasi belum tersedia di penyimpanan lokal.</p>
        )}
      </div>

      {isPdf && fileUrl && (
        <div className="rounded-xl overflow-hidden border border-white/10 bg-black/30">
          <iframe src={fileUrl} title={fileName} className="w-full h-[420px]" />
        </div>
      )}
    </div>
  )
}

export default function Learning() {
  const navigate = useNavigate()
  const { state } = useGame()
  const [activeTab, setActiveTab] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    if (!state.selectedTopic) {
      navigate('/levelmap')
    }
  }, [state.selectedTopic, navigate])

  if (!state.selectedTopic) return null

  const materials = getMaterialsByTopic(state.selectedTopic.id)
  const hasQuiz = hasQuestionsForTopic(state.selectedTopic.id)
  const hasGame = hasGamesForTopic(state.selectedTopic.id)
  const currentMaterial = materials[activeTab] || materials[0]

  const finishRoute = hasQuiz ? '/quiz' : hasGame ? '/minigame' : '/results'
  const finishLabel = hasQuiz ? '🎯 Mulai Quiz!' : hasGame ? '🎮 Mulai Mini Game!' : '✅ Selesai Belajar!'

  const goNext = () => {
    if (activeTab < materials.length - 1) {
      setDirection(1)
      setActiveTab(prev => prev + 1)
    } else {
      navigate(finishRoute)
    }
  }

  const goPrev = () => {
    if (activeTab > 0) {
      setDirection(-1)
      setActiveTab(prev => prev - 1)
    }
  }

  if (materials.length === 0) {
    return (
      <GameLayout>
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="glass-card p-8 text-center max-w-md w-full">
            <div className="text-5xl mb-3">📭</div>
            <h2 className="font-pixel text-quest-gold text-sm mb-2">Belum Ada Materi</h2>
            <p className="font-body text-white/60 text-sm mb-6">
              Guru belum menambahkan materi untuk level ini.
            </p>
            <div className="space-y-3">
              {hasQuiz && (
                <Button variant="primary" className="w-full" onClick={() => navigate('/quiz')}>
                  🎯 Langsung ke Quiz
                </Button>
              )}
              <Button variant="ghost" className="w-full" onClick={() => navigate('/levelmap')}>
                ← Kembali ke Peta Level
              </Button>
            </div>
          </div>
        </div>
      </GameLayout>
    )
  }

  const progress = ((activeTab + 1) / materials.length) * 100

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <button
              onClick={() => navigate('/levelmap')}
              className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 font-body text-sm mb-4 transition-colors"
            >
              <ChevronLeft size={16} /> Peta Level · {state.selectedTopic.title}
            </button>
            <div className="glass-card p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h1 className="font-pixel text-quest-gold text-xs sm:text-sm">{state.selectedTopic.title}</h1>
                  <p className="font-body text-white/50 text-xs mt-1">
                    {state.selectedSubject?.name} · {state.selectedGrade?.name}
                  </p>
                </div>
                <div className="font-pixel text-white/40 text-xs">{activeTab + 1}/{materials.length}</div>
              </div>
              <ProgressBar value={progress} max={100} label="Progres Materi" />
            </div>

            {/* Tab buttons */}
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(materials.length, 4)}, minmax(0, 1fr))` }}>
              {materials.map((mat, idx) => {
                const meta = typeMeta[mat.content_type === 'ppt' ? 'ppt' : mat.type] || typeMeta.intro
                const Icon = meta.icon
                const isComplete = idx < activeTab
                const isActive = idx === activeTab
                return (
                  <button
                    key={mat.id || idx}
                    id={`tab-${mat.type || idx}`}
                    onClick={() => { setDirection(idx > activeTab ? 1 : -1); setActiveTab(idx) }}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all duration-200 text-xs font-body
                      ${isActive ? 'bg-quest-purple/40 border-quest-purple text-white' :
                        isComplete ? 'bg-green-500/20 border-green-500/40 text-green-400' :
                        'bg-white/5 border-white/10 text-white/40 hover:border-white/30'}`}
                  >
                    {isComplete ? '✅' : <Icon size={16} />}
                    <span className="text-xs truncate max-w-full">{meta.label}</span>
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Content area */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeTab}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <div className="glass-card p-6 min-h-80 mb-6">
                <h2 className="font-pixel text-quest-gold text-xs sm:text-sm mb-6 pb-3 border-b border-white/10">
                  {currentMaterial?.title || 'Materi'}
                </h2>
                <div className="space-y-1">
                  {currentMaterial?.content_type === 'ppt' ? (
                    <PptMaterialViewer material={currentMaterial} />
                  ) : currentMaterial ? (
                    renderMarkdown(currentMaterial.content)
                  ) : (
                    <p className="font-body text-white/50 italic">Konten belum tersedia.</p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between gap-4">
            <Button variant="ghost" onClick={goPrev} disabled={activeTab === 0} icon={<ChevronLeft size={16} />} size="lg">
              Prev
            </Button>
            <Button
              variant={activeTab === materials.length - 1 ? 'primary' : 'secondary'}
              onClick={goNext}
              size="lg"
            >
              {activeTab === materials.length - 1 ? finishLabel : 'Next →'}
            </Button>
          </div>
        </div>
      </div>
    </GameLayout>
  )
}
