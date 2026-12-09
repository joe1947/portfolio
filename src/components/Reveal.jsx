import { useEffect, useRef } from 'react'
export default function Reveal({ children, as: T = 'div', className = '', ...p }) {
  const r = useRef(null)
  useEffect(() => {
    const e = r.current
    if (!('IntersectionObserver' in window)) { e.classList.add('in'); return }
    const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { e.classList.add('in'); o.disconnect() } }, { threshold: 0.1 })
    o.observe(e)
    return () => o.disconnect()
  }, [])
  return <T ref={r} className={'reveal ' + className} {...p}>{children}</T>
}
