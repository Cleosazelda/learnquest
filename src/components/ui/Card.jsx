import { motion } from 'framer-motion'

export default function Card({ children, className = '', hover = false, onClick, glowing = false }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hover ? { scale: 1.03, y: -4 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      className={`glass-card p-4 ${
        glowing ? 'shadow-glow border-quest-purple/40' : ''
      } ${
        hover || onClick ? 'cursor-pointer hover:border-quest-purple/50 hover:shadow-glow transition-all duration-300' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}
