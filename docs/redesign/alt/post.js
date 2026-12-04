/* Post scripts: render loop, reduced motion handling */

const canvas = document.getElementById('gl')
let renderer; const phone = innerWidth <= 720;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !phone, alpha: true }) } catch (e) { renderer = null }
if (!renderer) throw new Error('no webgl: still fallback stays');
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))

const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(32, 1, .1, 100)
const group = new THREE.Group(); scene.add(group); const clock = new THREE.Clock()
let camY = 0, needsRender = true, running = !RM

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  requestRender()
}
addEventListener('resize', resize)

function frame() {
  const dt = Math.min(clock.getDelta(), .05); const t = clock.elapsedTime
  const k = RM ? 1 : 1 - Math.pow(.02, dt)
  /* Render body per version */
  renderer.render(scene, camera)
}
function loop() { if (running && !document.hidden) frame(); requestAnimationFrame(loop) }
function requestRender() { if (RM) requestAnimationFrame(frame) }
resize()
if (RM) frame(); else loop()
document.documentElement.dataset.field = 'live'
document.querySelector('.fallback').style.opacity = 0