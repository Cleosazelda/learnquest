import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import GameLayout from '../components/layout/GameLayout'
import bgImage from '../assets/background.jpg'
import logoImage from '../assets/logo.png'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <GameLayout fullscreen>
      {/* Full-screen background */}
      <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

        {/* Floating pixel stars */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-quest-gold text-opacity-70"
            style={{
              left: `${5 + (i * 7) % 90}%`,
              top: `${5 + (i * 11) % 85}%`,
              fontSize: `${8 + (i % 3) * 4}px`,
            }}
            animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.3 }}
          >
            ★
          </motion.div>
        ))}

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full max-w-2xl mx-auto">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mb-8"
          >
            <img
              src={logoImage}
              alt="LearnQuest — SMA Kartika XIX-1"
              className="w-72 sm:w-96 md:w-[440px] drop-shadow-2xl mx-auto"
              style={{ imageRendering: 'pixelated', filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.6))' }}
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="font-body text-white/80 text-base sm:text-lg mb-10 drop-shadow-lg"
          >
            Belajar seru, raih prestasi, jadilah yang terbaik! 🏆
          </motion.p>

          {/* PLAY button */}
          <motion.button
            id="btn-play"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/grade')}
            className="font-pixel text-black text-xl sm:text-2xl px-12 py-5 rounded-2xl cursor-pointer
                       bg-gradient-to-b from-quest-gold to-quest-gold-dark
                       border-b-8 border-amber-700 shadow-glow-gold
                       hover:brightness-110 active:translate-y-2 active:border-b-2
                       transition-all duration-150 select-none"
            style={{ textShadow: 'none', letterSpacing: '2px' }}
          >
            ▶ PLAY
          </motion.button>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex gap-6 mt-10"
          >
            {[
              { icon: '📚', label: '3 Kelas' },
              { icon: '🎯', label: '15 Mapel' },
              { icon: '🎮', label: '3 Mini Games' },
            ].map(item => (
              <div key={item.label} className="text-center">
                <div className="text-2xl mb-1">{item.icon}</div>
                <div className="font-body text-white/70 text-xs">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Teacher Login link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-6 right-6 z-20"
        >
          <button
            id="btn-teacher-login"
            onClick={() => navigate('/admin')}
            className="flex items-center gap-2 font-body text-white/50 text-xs hover:text-white/80 transition-colors"
          >
            <GraduationCap size={14} />
            Teacher Login
          </button>
        </motion.div>

        {/* School name bottom */}
        <div className="absolute bottom-6 left-6 z-20">
          <p className="font-pixel text-white/40 text-xs" style={{ fontSize: '8px' }}>
            SMA KARTIKA XIX-1 BANDUNG
          </p>
        </div>
      </div>
    </GameLayout>
  )
}
