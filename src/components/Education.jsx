import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
const wins = [
  'Published IEEE paper on IoT-based toxic gas detection and monitoring system at ICTEST 2025.',
  'Achieved NPTEL Elite Silver certification in Introduction to IoT by IIT Kharagpur.',
  'Secured Third Prize in YUKTHI 2025 inter-college project competition.',
]
export default function Education() {
  return (
    <Section id="education" title="Education & Achievements">
      <Reveal><p className="edu">B.Tech in Electronics and Communication Engineering</p><p className="edu-s">APJ Abdul Kalam Technological University, Kerala | 2021 – 2025</p></Reveal>
      <Reveal className="ach"><h3>Achievements</h3><ul>{wins.map(w => <li key={w}>{w}</li>)}</ul></Reveal>
    </Section>
  )
}
