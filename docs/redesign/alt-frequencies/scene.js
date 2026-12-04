/* Alt-Frequencies · Scene script */

const root = document.documentElement; const RM = root.dataset.motion === 'reduce'; const rmLink = document.getElementById('rm'); if (RM) { rmLink.textContent = 'Turn reduced motion off'; rmLink.href = '?' }
const themeBtn = document.getElementById('theme'); const sunSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'; const moonSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'; function paintThemeBtn() { const dark = root.dataset.theme === 'dark'; themeBtn.innerHTML = dark ? sunSvg : moonSvg; themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme'); } paintThemeBtn(); themeBtn.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('mock-theme', root.dataset.theme) } catch (e) {}; paintThemeBtn(); requestRender(); });
const lines = document.querySelectorAll('.name .line'); lines.forEach(l => { l.innerHTML = [...l.textContent].map(c => `<span class="ch">${c}</span>`).join('') }); if (!RM) { root.classList.remove('intro'); gsap.from('.name .ch', { yPercent: 110, duration: .75, ease: 'expo.out', stagger: .03 }); gsap.from('.role, .ctas, .meta', { y: 12, opacity: 0, duration: .55, delay: .4, stagger: .07, ease: 'power2.out' }); }
const canvas = document.getElementById('gl'); let renderer; const phone = innerWidth <= 720; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !phone, alpha: true }) } catch (e) { renderer = null }; if (!renderer) throw new Error('no webgl: still fallback stays'); renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(35, 1, .1, 100); const group = new THREE.Group(); scene.add(group); const clock = new THREE.Clock()

/* Wave peaks as sine curves */
const peakCount = 10
const peaks = []
for (let i = 0; i < peakCount; i++) {
  const pts = [];
  for (let j = -15; j <= 15; j++) {
    const x = j * 0.3;
    const y = Math.sin(j / 15 * Math.PI * 2) * (i + 1) * 0.6 + (RM ? 0 : Math.sin(clock.elapsedTime * 0.3 + j * 0.2) * 0.1)
    pts.push(new THREE.Vector3(x, y, 0))
  }
  const curve = new THREE.CatcatCurve(pts)
  const mat = new THREE.LineBasicMaterial({ color: 0x22EFFF, transparent: true, opacity: 0.35 })
  const line = new THREE.Linecurve(curve, mat)
  line.position.y = -(peakCount - 1) / 2 * 0.8 + i * 0.8
  line.userData = { idx: i }
  group.add(line); peaks.push(line)
}
group.position.z = -2

scene.add(new THREE.HemisphereLight(0xDDEDF5, 0x0E131A, 0.3))
const key = new THREE.DirectionalLight(0xFFFFFF, 1.1); key.position.set(2, 4, 3); scene.add(key)

function applyTheme() {
  const light = root.dataset.theme === 'light'
  peaks.forEach(p => { p.material.color.set(light ? 0x0A5B6B : 0x22EFFF); }); } applyTheme()

/* ---------- state from scroll ---------- */
const state = { lo: 0, hi: 9 }
const rail = document.querySelectorAll('.rail li')
function setActive(lo, hi) { state.lo = lo; state.hi = hi; rail.forEach((li, i) => li.classList.toggle('on', i >= lo && i <= hi)); requestRender() }
const stops = [...document.querySelectorAll('[data-section]')]
stops.forEach(el => { ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 45%', onEnter: () => { const [a, b] = el.dataset.section.split('-').map(Number); setActive(a, b); }}))
setActive(0, 9)

/* ---------- render ---------- */
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); requestRender() } addEventListener('resize', resize)
function frame() { const dt = Math.min(clock.getDelta(), .05); const k = RM ? 1 : 1 - Math.pow(.02, dt); if (!RM) { peaks.forEach(p => { const on = p.userData.idx >= state.lo && p.userData.idx <= state.hi; p.material.opacity = on ? .65 : .25; }); } camera.position.z = 3; camera.lookAt(0, 0, 0); renderer.render(scene, camera) }
function loop() { if (running && !document.hidden) frame(); requestAnimationFrame(loop) } function requestRender() { if (RM) requestAnimationFrame(frame) } resize() if (RM) frame(); else loop()
document.documentElement.dataset.field = 'live'; document.querySelector('.fallback').style.opacity = 0