import Preloader from './components/Preloader.jsx'
import Shader from './components/Shader.jsx'
import Motion from './components/Motion.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
export default function App() {
  return (<><Preloader /><Shader /><a className="skip" href="#about">Skip to content</a><Navbar /><main><Hero /><About /><Experience /><Projects /><Skills /><Education /><Contact /></main><Footer /><Motion /></>)
}
