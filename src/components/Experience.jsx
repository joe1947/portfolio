import { ArrowUpRight } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { experience } from '../data/experience.js'
export default function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      {experience.map(e => (
        <Reveal as="article" className="xp" key={e.org}>
          <p className="xp-p">{e.period}</p>
          <div className="xp-r"><h3>{e.role}</h3><p>{e.url ? <a className="org-l" href={e.url} target="_blank" rel="noopener noreferrer">{e.org}<ArrowUpRight size={14} aria-hidden="true" /></a> : e.org}{e.location ? `, ${e.location}` : ''}</p></div>
          <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul>
        </Reveal>
      ))}
    </Section>
  )
}
