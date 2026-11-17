import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, BookOpen, Lightbulb, Code2, FileText } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import ProgressBar from '../components/ui/ProgressBar'
import Button from '../components/ui/Button'
import { useGame } from '../store/GameContext'
import { getMaterialsByTopic } from '../lib/seedData'

const tabConfig = [
  { key: 'intro', label: 'Intro', icon: BookOpen },
  { key: 'concepts', label: 'Concepts', icon: Lightbulb },
  { key: 'examples', label: 'Examples', icon: Code2 },
  { key: 'summary', label: 'Summary', icon: FileText },
]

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
      // Simple table detection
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
  // Bold **text**
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-white font-bold">{part.slice(2, -2)}</strong>
    }
    return part
  })
}

export default function Learning() {
  const navigate = useNavigate()
  const { state } = useGame()
  const [activeTab, setActiveTab] = useState(0)
  const [direction, setDirection] = useState(1)

  if (!state.selectedTopic) {
    navigate('/topic')
    return null
  }

  const materials = getMaterialsByTopic(state.selectedTopic.id)
  const currentMaterial = materials[activeTab] || materials[0]

  const goNext = () => {
    if (activeTab < tabConfig.length - 1) {
      setDirection(1)
      setActiveTab(prev => prev + 1)
    } else {
      navigate('/quiz')
    }
  }

  const goPrev = () => {
    if (activeTab > 0) {
      setDirection(-1)
      setActiveTab(prev => prev - 1)
    }
  }

  const progress = ((activeTab + 1) / tabConfig.length) * 100

  return (
    <GameLayout>
      <div className="min-h-screen px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <button
              onClick={() => navigate('/topic')}
              className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 font-body text-sm mb-4 transition-colors"
            >
              <ChevronLeft size={16} /> {state.selectedTopic.title}
            </button>
            <div className="glass-card p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h1 className="font-pixel text-quest-gold text-xs sm:text-sm">{state.selectedTopic.title}</h1>
                  <p className="font-body text-white/50 text-xs mt-1">
                    {state.selectedSubject?.name} · {state.selectedGrade?.name}
                  </p>
                </div>
                <div className="font-pixel text-white/40 text-xs">{activeTab + 1}/{tabConfig.length}</div>
              </div>
              <ProgressBar value={progress} max={100} label="Progres Materi" />
            </div>

            {/* Tab buttons */}
            <div className="grid grid-cols-4 gap-2">
              {tabConfig.map((tab, idx) => {
                const Icon = tab.icon
                const isComplete = idx < activeTab
                const isActive = idx === activeTab
                return (
                  <button
                    key={tab.key}
                    id={`tab-${tab.key}`}
                    onClick={() => { setDirection(idx > activeTab ? 1 : -1); setActiveTab(idx) }}
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all duration-200 text-xs font-body
                      ${isActive ? 'bg-quest-purple/40 border-quest-purple text-white' :
                        isComplete ? 'bg-green-500/20 border-green-500/40 text-green-400' :
                        'bg-white/5 border-white/10 text-white/40 hover:border-white/30'}`}
                  >
                    {isComplete ? '✅' : <Icon size={14} />}
                    <span className="text-xs">{tab.label}</span>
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
                  {currentMaterial?.title || tabConfig[activeTab]?.label}
                </h2>
                <div className="space-y-1">
                  {currentMaterial ? renderMarkdown(currentMaterial.content) :
                    <p className="font-body text-white/50 italic">Konten belum tersedia.</p>
                  }
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between gap-4">
            <Button variant="ghost" onClick={goPrev} disabled={activeTab === 0} icon={<ChevronLeft size={16} />}>
              Prev
            </Button>
            <Button
              variant={activeTab === tabConfig.length - 1 ? 'primary' : 'secondary'}
              onClick={goNext}
            >
              {activeTab === tabConfig.length - 1 ? '🎯 Mulai Quiz!' : 'Next →'}
            </Button>
          </div>
        </div>
      </div>
    </GameLayout>
  )
}
