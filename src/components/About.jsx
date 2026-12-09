import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
const t = 'I am an Electronics and Communication Engineering graduate passionate about embedded systems, firmware development and hardware-software integration. My experience includes developing firmware for microcontrollers, working with real-time operating systems, implementing communication protocols, integrating sensors and developing control systems.'
const info = [['Education', 'B.Tech Electronics and Communication Engineering'], ['University', 'APJ Abdul Kalam Technological University, Kerala'], ['Graduation', '2025'], ['Location', 'Kerala, India']]
export default function About() {
  return (
    <Section id="about" title="About Me">
      <p className="scrub" aria-label={t}>{t.split(' ').map((w, i) => <span className="sw" aria-hidden="true" key={i}>{w} </span>)}</p>
      <Reveal as="p" className="prose">I enjoy understanding how hardware and software interact, debugging complex systems and building practical engineering solutions.</Reveal>
      <Reveal as="dl" className="stats">{info.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</Reveal>
    </Section>
  )
}
