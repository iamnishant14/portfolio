/* Pre-scripts: theme switch, name intro animation */

const root = document.documentElement
const RM = root.dataset.motion === 'reduce'
const rmLink = document.getElementById('rm')
if (RM) { rmLink.textContent = 'Turn reduced motion off'; rmLink.href = '?' }

/* ---------- theme switch ---------- */
const themeBtn = document.getElementById('theme')
const sunSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
const moonSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
function paintThemeBtn() {
  const dark = root.dataset.theme === 'dark'
  themeBtn.innerHTML = dark ? sunSvg : moonSvg
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme')
}
paintThemeBtn()
themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('mock-theme', root.dataset.theme) } catch (e) {}
  paintThemeBtn(); applyTheme(); requestRender()
})

/* ---------- name intro: letters rise from below with opening stretch ---------- */
const lines = document.querySelectorAll('.name .line')
lines.forEach(l => { l.innerHTML = [...l.textContent].map(c => `<span class="ch">${c}</span>`).join('') })
if (!RM) {
  root.classList.remove('intro')
  gsap.from('.name .ch', { yPercent: 110, duration: .75, ease: 'expo.out', stagger: .03 })
  gsap.from('.role, .ctas, .meta', { y: 12, opacity: 0, duration: .55, delay: .4, stagger: .07, ease: 'power2.out' })
}