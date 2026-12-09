export default function Split({ text }) {
  return text.split(' ').map((w, i) => (<span key={i}><span className="w"><span style={{ '--i': i }}>{w}</span></span>{' '}</span>))
}
