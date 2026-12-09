import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
const links = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact']
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-in">
        <div><a href="#home" className="logo">JOE<span>.DEV</span></a><p>Embedded Software Engineer</p></div>
        <nav aria-label="Footer">{links.map(l => <a key={l} href={'#' + l.toLowerCase()}>{l}</a>)}<a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></nav>
      </div>
      <p className="copy">© {new Date().getFullYear()} {profile.name}</p>
      <Reveal as="p" className="mark" aria-hidden="true">JOE KOLATHINGAL</Reveal>
    </footer>
  )
}
