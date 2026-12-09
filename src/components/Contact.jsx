import { useState } from 'react'
import { Mail, Linkedin, Github, MapPin } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { profile } from '../data/profile.js'
export default function Contact() {
  const [note, setNote] = useState('')
  const submit = e => {
    e.preventDefault()
    setNote('Not sent. This form has no backend connected yet. Connect a service such as Formspree or Web3Forms (see README), or use the links on this page.')
  }
  return (
    <Section id="contact" title="Let's Build Something That Matters.">
      <div className="two">
        <Reveal>
          <p className="prose">Interested in embedded systems, firmware development, hardware integration or engineering opportunities? Feel free to connect.</p>
          <ul className="links">
            <li><Mail size={18} aria-hidden="true" />{profile.email ? <a href={'mailto:' + profile.email}>{profile.email}</a> : <span>your-email@example.com (add in src/data/profile.js)</span>}</li>
            <li><Linkedin size={18} aria-hidden="true" /><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><Github size={18} aria-hidden="true" /><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><MapPin size={18} aria-hidden="true" /><span>{profile.location}</span></li>
          </ul>
        </Reveal>
        <Reveal as="form" className="form" onSubmit={submit}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Subject<input name="subject" required /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn" type="submit">Send message</button>
          {note && <p className="note" role="status">{note}</p>}
        </Reveal>
      </div>
    </Section>
  )
}
