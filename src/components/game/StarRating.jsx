export default function StarRating({ score = 0, maxScore = 100 }) {
  const pct = score / maxScore
  let stars = 1
  if (pct >= 0.9) stars = 5
  else if (pct >= 0.75) stars = 4
  else if (pct >= 0.6) stars = 3
  else if (pct >= 0.4) stars = 2

  return (
    <div className="flex gap-1 items-center">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`text-2xl transition-all ${i < stars ? 'text-quest-gold drop-shadow-lg' : 'text-white/20'}`}
          style={i < stars ? { filter: 'drop-shadow(0 0 6px rgba(255,215,0,0.8))' } : {}}>
          ★
        </span>
      ))}
    </div>
  )
}
