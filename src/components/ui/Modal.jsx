import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ isOpen, onClose, title, children, maxW = 'max-w-lg' }) {
  if (!isOpen) return null
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className={`relative z-10 w-full ${maxW} max-h-[82vh] overflow-y-auto glass-card border border-quest-purple/40 shadow-glow p-6`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-pixel text-quest-gold text-sm">{title}</h3>
            {onClose && (
              <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 transition-colors">
                <X size={18} className="text-white/70" />
              </button>
            )}
          </div>
          {children}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
