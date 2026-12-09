import Reveal from './Reveal.jsx'
import Split from './Split.jsx'
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={id + '-h'}>
      <div className="wrap">
        <Reveal className="sh"><h2 id={id + '-h'} className="h2"><Split text={title} /></h2></Reveal>
        {children}
      </div>
    </section>
  )
}
