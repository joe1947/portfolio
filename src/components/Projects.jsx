import { useState, useRef, useEffect } from 'react'
import { Github, ArrowUpRight, ArrowLeft, ArrowRight, X } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { projects } from '../data/projects.js'
const pad = i => String(i + 1).padStart(2, '0')
export default function Projects() {
  const [open, setOpen] = useState(null)
  const [closing, setClosing] = useState(false)
  const origin = useRef({ x: '50%', y: '50%' })
  const trigger = useRef(null)
  const closeBtn = useRef(null)
  const show = (i, e) => { origin.current = { x: e.clientX + 'px', y: e.clientY + 'px' }; trigger.current = e.currentTarget; setClosing(false); setOpen(i) }
  const go = d => setOpen(o => (o + d + projects.length) % projects.length)
  const close = () => { setClosing(true); setTimeout(() => { setOpen(null); setClosing(false); if (trigger.current) trigger.current.focus() }, 450) }
  const isOpen = open !== null
  useEffect(() => {
    if (!isOpen) return
    document.documentElement.classList.add('dlg-open')
    if (closeBtn.current) closeBtn.current.focus()
    const k = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    document.addEventListener('keydown', k)
    return () => { document.documentElement.classList.remove('dlg-open'); document.removeEventListener('keydown', k) }
  }, [isOpen])
  const p = isOpen ? projects[open] : null
  return (
    <Section id="projects" title="Featured Projects">
      <p className="hint">Click any project to open the full details.</p>
      {projects.map((x, i) => (
        <Reveal className="pr-w" key={x.title}>
          <button className="pr" aria-haspopup="dialog" onClick={e => show(i, e)}>
            <span className="pr-n">{pad(i)}</span>
            <span className="pr-t">{x.title}</span>
            <span className="pr-d"><span>{x.overview}</span><em>{x.tech.slice(0, 4).join(' / ')}</em></span>
            <ArrowUpRight className="pr-a" size={34} aria-hidden="true" />
          </button>
        </Reveal>
      ))}
      {p && (
        <div className={'dlg' + (closing ? ' out' : '')} role="dialog" aria-modal="true" aria-labelledby="dlg-t" data-lenis-prevent style={{ '--ox': origin.current.x, '--oy': origin.current.y }}>
          <div className="dlg-bar"><span>{pad(open)} / {pad(projects.length - 1)}</span><button ref={closeBtn} className="dlg-x" onClick={close} aria-label="Close project"><X size={22} /></button></div>
          <div className="dlg-in" key={open}>
            <span className="dlg-n" aria-hidden="true">{pad(open)}</span>
            <h3 id="dlg-t" className="dlg-t">{p.title}</h3>
            <p className="dlg-o">{p.overview}</p>
            <p className="pj-tech">{p.tech.join(' / ')}</p>
            <h4>Key engineering contributions</h4>
            <ul className="dlg-l">{p.points.map(t => <li key={t}>{t}</li>)}</ul>
            {p.repo ? <a className="pj-g" href={p.repo} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a> : <span className="pj-g off"><Github size={16} />GitHub (not linked yet)</span>}
          </div>
          <div className="dlg-nav"><button className="btn ghost" onClick={() => go(-1)}><ArrowLeft size={16} />Previous</button><button className="btn ghost" onClick={() => go(1)}>Next<ArrowRight size={16} /></button></div>
        </div>
      )}
    </Section>
  )
}
