import { useEffect, useRef, type CSSProperties } from 'react'

// Stagger index for sibling reveals: style={at(i)}
export const at = (i: number) => ({ '--i': i }) as CSSProperties

// Scroll-triggered reveals for one page. Mark elements with data-reveal
// ("up", "wipe", "draw" or "pop"); optional style --i staggers siblings.
// Each element animates once, the first time it scrolls into view.
// With reduced motion nothing is hidden, so nothing animates.
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.classList.add('reveal-on')
    const els = root.querySelectorAll<HTMLElement>('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return ref
}
