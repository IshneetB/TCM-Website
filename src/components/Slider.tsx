import { useEffect, useState, type ReactNode } from 'react'

function Slider({ slides, interval = 6000, className = '' }: { slides: ReactNode[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % slides.length), interval)
    return () => clearInterval(id)
  }, [slides.length, interval])

  return (
    <div className={`slider ${className}`}>
      {slides.map((s, idx) => (
        <div key={idx} className={`slide${idx === i ? ' active' : ''}`} aria-hidden={idx !== i}>
          {s}
        </div>
      ))}
      <div className="dots">
        {slides.map((_, idx) => (
          <button key={idx} className={idx === i ? 'on' : ''} onClick={() => setI(idx)} aria-label={`Slide ${idx + 1}`} />
        ))}
      </div>
    </div>
  )
}
export default Slider
