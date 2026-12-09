import { useEffect, useState } from 'react'
export default function Preloader() {
  const [n, setN] = useState(0)
  const [out, setOut] = useState(false)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const h = document.documentElement
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { h.classList.remove('loading'); h.classList.add('ready'); setGone(true); return }
    let v = 0
    const id = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 7))
      setN(v)
      if (v === 100) {
        clearInterval(id)
        setTimeout(() => { setOut(true); h.classList.remove('loading'); h.classList.add('ready'); setTimeout(() => setGone(true), 1100) }, 250)
      }
    }, 45)
    return () => clearInterval(id)
  }, [])
  if (gone) return null
  return (
    <div className={'pre' + (out ? ' out' : '')} role="status" aria-label="Loading">
      <p className="pre-t">JOE.DEV | Embedded Software Engineer</p>
      <p className="pre-n">{String(n).padStart(3, '0')}</p>
      <span className="pre-bar" style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  )
}
