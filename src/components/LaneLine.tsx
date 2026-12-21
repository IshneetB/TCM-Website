import { useEffect, useRef } from 'react'

// A dashed centre line down the page's left gutter that fills with
// pavement-marking yellow as the visitor scrolls through the content.
function LaneLine() {
  const fill = useRef<HTMLSpanElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = track.current
    const f = fill.current
    if (!el || !f) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      f.style.transform = 'scaleY(1)'
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height))
      f.style.transform = `scaleY(${p})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="lane" ref={track} aria-hidden="true">
      <span ref={fill} />
    </div>
  )
}

export default LaneLine
