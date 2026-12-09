import { useEffect } from 'react'
import Lenis from 'lenis'
const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = v => Math.min(1, Math.max(0, v))
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement
    const lenis = reduced ? null : new Lenis({ duration: 1.25, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    const scrubs = [...document.querySelectorAll('.scrub')].map(el => [el, [...el.querySelectorAll('.sw')]])
    const letters = [...document.querySelectorAll('.ci')]
    let raf, last = 0
    const loop = time => {
      if (lenis) lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const onScroll = () => {
      const y = scrollY, max = root.scrollHeight - innerHeight
      root.style.setProperty('--sp', max > 0 ? y / max : 0)
      root.classList.toggle('nav-hide', y > last && y > 240); last = y
      scrubs.forEach(([el, ws]) => {
        const r = el.getBoundingClientRect(), p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3))
        ws.forEach((w, i) => { w.style.opacity = 0.16 + 0.84 * clamp(p * ws.length * 1.15 - i) })
      })
    }
    const onMove = e => {
      if (scrollY < innerHeight) letters.forEach(c => {
        const r = c.parentNode.getBoundingClientRect(), dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY
        const d = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - d / 220)
        c.style.transform = f ? `translate(${dx / d * f * 50}px,${dy / d * f * 50}px) rotate(${dx / d * f * 12}deg)` : ''
      })
      const b = e.target.closest('.btn')
      if (b) { const r = b.getBoundingClientRect(); b.style.setProperty('--tx', (e.clientX - r.left - r.width / 2) * 0.28 + 'px'); b.style.setProperty('--ty', (e.clientY - r.top - r.height / 2) * 0.4 + 'px') }
    }
    const onOut = e => { const b = e.target.closest('.btn'); if (b && !b.contains(e.relatedTarget)) { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px') } }
    const onLeave = () => letters.forEach(c => { c.style.transform = '' })
    const onClick = e => {
      const a = e.target.closest('a[href^="#"]'), el = a && document.querySelector(a.getAttribute('href'))
      if (!el) return
      e.preventDefault()
      if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.8 }); else el.scrollIntoView({ behavior: 'smooth' })
    }
    addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('mousemove', onMove); document.addEventListener('mouseout', onOut)
    document.addEventListener('mouseleave', onLeave); document.addEventListener('click', onClick)
    onScroll()
    return () => {
      cancelAnimationFrame(raf); if (lenis) lenis.destroy()
      removeEventListener('scroll', onScroll)
      document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseout', onOut)
      document.removeEventListener('mouseleave', onLeave); document.removeEventListener('click', onClick)
    }
  }, [])
  return <div className="prog" aria-hidden="true" />
}
