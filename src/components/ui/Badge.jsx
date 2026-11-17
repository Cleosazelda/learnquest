const colorMap = {
  Easy: 'bg-green-500/20 text-green-400 border border-green-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  Hard: 'bg-red-500/20 text-red-400 border border-red-500/30',
  gold: 'bg-quest-gold/20 text-quest-gold border border-quest-gold/30',
  purple: 'bg-quest-purple/20 text-quest-purple-light border border-quest-purple/30',
  cyan: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
  default: 'bg-white/10 text-white/70 border border-white/20',
}

export default function Badge({ children, variant = 'default', className = '' }) {
  const cls = colorMap[variant] || colorMap.default
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold font-body ${cls} ${className}`}>
      {children}
    </span>
  )
}
