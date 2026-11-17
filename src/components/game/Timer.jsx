import { useEffect, useState, useRef } from 'react'

export default function Timer({ duration = 60, onTimeUp, running = true }) {
  const [timeLeft, setTimeLeft] = useState(duration)
  const intervalRef = useRef(null)

  useEffect(() => {
    setTimeLeft(duration)
  }, [duration])

  useEffect(() => {
    if (!running) {
      clearInterval(intervalRef.current)
      return
    }
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          onTimeUp && onTimeUp()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [running, onTimeUp])

  const pct = (timeLeft / duration) * 100
  const color = pct > 50 ? '#4CAF50' : pct > 25 ? '#FFD700' : '#FF4757'

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs font-body text-white/70 mb-1">
        <span>⏱️ Time</span>
        <span style={{ color }} className="font-bold">{timeLeft}s</span>
      </div>
      <div className="timer-bar">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${pct}%`, backgroundColor: color, transition: 'width 1s linear, background-color 0.5s' }}
        />
      </div>
    </div>
  )
}
