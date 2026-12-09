import { useEffect, useRef } from 'react'
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
const P = [['#064d33', '#0f9462', '#f0fff7'], ['#05465c', '#0e9ba0', '#effffd'], ['#0f5a22', '#3ea82e', '#f6ffe0'], ['#241566', '#0f9c6c', '#f3fff8'], ['#06573f', '#1fbf8c', '#f2fff8']].map(p => p.map(hex))
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FS = `precision highp float;uniform vec2 r,m;uniform float t;uniform vec3 a,b,c;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,k=.5;for(int i=0;i<5;i++){s+=k*n(p);p*=2.;k*=.5;}return s;}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 asp=vec2(r.x/r.y,1.);vec2 p=(u-.5)*asp*2.2;vec2 d=p-(m-.5)*asp*2.2;p+=d*.5/(1.+dot(d,d)*3.);
float q=fbm(p+t*.07);float w=fbm(p+q*2.2+vec2(t*.09,-t*.06));
vec3 col=mix(a,b,smoothstep(.2,.8,w));col=mix(col,c,.62*smoothstep(.6,1.,q*w*2.3));col*=.95-.42*length(u-.5);gl_FragColor=vec4(col,1.);}`
export default function Shader() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const gl = cv.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
    if (!gl) { cv.style.display = 'none'; return }
    const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o }
    const pr = gl.createProgram()
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.style.display = 'none'; return }
    gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const [ur, ut, um, ua, ub, uc] = ['r', 't', 'm', 'a', 'b', 'c'].map(n => gl.getUniformLocation(pr, n))
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const size = () => { cv.width = innerWidth * 0.5; cv.height = innerHeight * 0.5; gl.viewport(0, 0, cv.width, cv.height) }
    size()
    let m = [0.5, 0.5], tm = [0.5, 0.5], raf; const t0 = performance.now()
    const mv = e => { tm = [e.clientX / innerWidth, 1 - e.clientY / innerHeight] }
    const draw = now => {
      m[0] += (tm[0] - m[0]) * 0.05; m[1] += (tm[1] - m[1]) * 0.05
      const max = document.documentElement.scrollHeight - innerHeight
      const f = (max > 0 ? Math.min(1, scrollY / max) : 0) * (P.length - 1)
      const i = Math.min(P.length - 2, Math.floor(f)), k = f - i, e = k * k * (3 - 2 * k)
      const col = j => P[i][j].map((v, x) => v + (P[i + 1][j][x] - v) * e)
      gl.uniform2f(ur, cv.width, cv.height); gl.uniform1f(ut, reduced ? 4 : (now - t0) / 1000); gl.uniform2f(um, m[0], m[1])
      gl.uniform3fv(ua, col(0)); gl.uniform3fv(ub, col(1)); gl.uniform3fv(uc, col(2))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    const redraw = () => { size(); draw(performance.now()) }
    raf = requestAnimationFrame(draw)
    addEventListener('resize', redraw)
    if (reduced) addEventListener('scroll', redraw, { passive: true }); else addEventListener('mousemove', mv)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', redraw); removeEventListener('scroll', redraw); removeEventListener('mousemove', mv) }
  }, [])
  return <canvas ref={ref} className="cv" aria-hidden="true" />
}
