import { motion } from 'framer-motion'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  icon,
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-pixel rounded-lg cursor-pointer transition-all duration-150 select-none'
  const sizes = {
    sm: 'px-3 py-2 text-xs',
    md: 'px-5 py-3 text-xs',
    lg: 'px-8 py-4 text-sm',
  }
  const variants = {
    primary: 'bg-quest-gold text-black border-b-4 border-quest-gold-dark hover:brightness-110 active:translate-y-1 active:border-b-0 shadow-pixel-gold',
    secondary: 'bg-quest-purple text-white border-b-4 border-quest-purple-dark hover:brightness-110 active:translate-y-1 active:border-b-0 shadow-pixel-purple',
    outline: 'bg-transparent text-quest-gold border-2 border-quest-gold hover:bg-quest-gold hover:text-black',
    danger: 'bg-quest-red text-white border-b-4 border-red-800 hover:brightness-110 active:translate-y-1 active:border-b-0',
    ghost: 'bg-white/10 text-white border border-white/20 hover:bg-white/20',
    success: 'bg-quest-green text-white border-b-4 border-green-700 hover:brightness-110 active:translate-y-1 active:border-b-0',
  }
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {icon && <span>{icon}</span>}
      {children}
    </motion.button>
  )
}
