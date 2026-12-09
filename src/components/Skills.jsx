import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { skills } from '../data/skills.js'
// Default search is "what is <skill>". Overrides keep ambiguous names precise.
const q = {
  C: 'what is C programming language', 'C++': 'what is C++ programming language', 'Python (Basic)': 'what is Python programming language',
  'ARM-based Development': 'what is ARM based embedded development', GPIO: 'what is GPIO in embedded systems', ADC: 'what is ADC analog to digital converter',
  PWM: 'what is PWM pulse width modulation', Interrupts: 'what are interrupts in embedded systems', Timers: 'what are timers in microcontrollers',
  'Jetson Orin Nano': 'what is NVIDIA Jetson Orin Nano', SPI: 'what is SPI protocol', I2C: 'what is I2C protocol', CAN: 'what is CAN bus protocol',
  BLE: 'what is Bluetooth Low Energy BLE', IPC: 'what is inter-process communication IPC', GDB: 'what is GDB debugger', 'VS Code': 'what is Visual Studio Code',
  Gazebo: 'what is Gazebo robotics simulator', 'PID Controllers': 'what is a PID controller', 'IMU Integration': 'what is IMU sensor integration',
}
const url = s => 'https://www.google.com/search?q=' + encodeURIComponent(q[s] || 'what is ' + s)
export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      {skills.map(s => (
        <Reveal className="sk" key={s.group}>
          <h3>{s.group}</h3>
          <p>{s.items.map(i => <a key={i} href={url(i)} target="_blank" rel="noopener noreferrer" title={'Search Google: ' + (q[i] || 'what is ' + i)}>{i}</a>)}</p>
        </Reveal>
      ))}
    </Section>
  )
}
