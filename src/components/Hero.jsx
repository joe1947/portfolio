import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'
import Split from './Split.jsx'
const lines = ['flash --target nRF52840', 'rtos --kernel zephyr', 'sensor --fuse imu', 'control --loop pid']
const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const Name = ({ text }) => text.split(' ').map((w, wi) => (
  <span className="nw" key={wi}>{[...w].map((c, i) => <span className="ch" aria-hidden="true" style={{ '--i': wi * 4 + i }} key={i}><span className="ci">{c}</span></span>)}</span>
))
function Board() {
  return (
    <svg className="board" viewBox="0 0 400 400" role="img" aria-label="Abstract circuit board illustration">
      <g fill="none" stroke="var(--line)" strokeWidth="1.5"><path className="base" pathLength="1" d="M0 60H110V150M400 90H300V150M0 330H120V250M400 310H290V250M200 0V150M200 400V250M60 0V200H150M340 400V200H250" /></g>
      <g className="trace" fill="none" stroke="var(--accent)" strokeWidth="2"><path d="M0 60H110V150" /><path d="M400 310H290V250" /><path d="M200 400V250" /><path d="M60 0V200H150" /></g>
      <rect x="150" y="150" width="100" height="100" rx="8" fill="var(--card)" stroke="var(--accent2)" strokeWidth="1.5" />
      <text x="200" y="196" textAnchor="middle" fill="var(--accent)" fontFamily="JetBrains Mono, monospace" fontSize="13">MCU</text>
      <text x="200" y="216" textAnchor="middle" fill="var(--muted)" fontFamily="JetBrains Mono, monospace" fontSize="10">ARM Cortex-M</text>
      {[[110, 150], [300, 150], [120, 250], [290, 250], [200, 0], [60, 0]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="var(--bg)" stroke="var(--accent2)" strokeWidth="1.5" />)}
    </svg>
  )
}
export default function Hero() {
  const [i, setI] = useState(0)
  const [n, setN] = useState(reduced ? lines[0].length : 0)
  useEffect(() => {
    if (reduced) return
    if (n < lines[i].length) { const t = setTimeout(() => setN(n + 1), 55); return () => clearTimeout(t) }
    const t = setTimeout(() => { setI((i + 1) % lines.length); setN(0) }, 1600)
    return () => clearTimeout(t)
  }, [n, i])
  return (
    <section id="home" className="hero" aria-labelledby="hero-h">
      <Board />
      <div className="wrap hero-in">
        <p className="kick fx" style={{ '--d': 200 }}>{profile.title} | Firmware Developer</p>
        <p className="name" aria-label={profile.name}><Name text={profile.name} /></p>
        <div className="hero-row">
          <div>
            <h1 id="hero-h" style={{ '--d': '1100ms' }}><Split text="Building Systems That Connect Hardware With Intelligence." /></h1>
            <p className="lead fx" style={{ '--d': 1600 }}>Embedded Software Engineer focused on firmware development, real-time systems, sensor integration and hardware control.</p>
            <div className="cta fx" style={{ '--d': 1800 }}><a className="btn" href="#projects">Explore My Projects</a><a className="btn ghost" href="#contact">Get In Touch</a></div>
          </div>
          <div className="side fx" style={{ '--d': 1900 }}>
            {profile.status.show && <p className="status"><span className="dot" aria-hidden="true" />{profile.status.text}</p>}
            <p className="term" aria-hidden="true">$ {lines[i].slice(0, n)}<span className="caret" /></p>
          </div>
        </div>
        <dl className="facts fx" style={{ '--d': 2000 }}>
          <div><dt>Name</dt><dd>{profile.name}</dd></div>
          <div><dt>Role</dt><dd>{profile.title}</dd></div>
          <div><dt>Location</dt><dd>{profile.location}</dd></div>
          <div><dt>Interests</dt><dd>Firmware, RTOS, Embedded Linux and Robotics</dd></div>
        </dl>
      </div>
    </section>
  )
}
