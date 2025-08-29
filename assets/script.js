// ========================
// Mobile nav toggle
// ========================
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('active'); // ✅ matches CSS
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

// ========================
// Footer year auto-update
// ========================
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// ========================
// Copy-to-clipboard buttons
// ========================
for (const btn of document.querySelectorAll('[data-copy]')) {
  btn.addEventListener('click', () => {
    const pre = btn.closest('.snippet')?.querySelector('pre');
    if (!pre) return;
    const text = pre.innerText;
    navigator.clipboard.writeText(text).then(() => {
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = old), 1200);
    });
  });
}

// ========================
// Demo: Full-Stack Echo
// ========================
for (const d of document.querySelectorAll('[data-demo="echo"]')) {
  const input = d.querySelector('input');
  const btn = d.querySelector('button');
  const out = d.querySelector('.output');
  btn.addEventListener('click', () => {
    out.textContent = 'Sending...';
    setTimeout(() => {
      const payload = { ok: true, echo: input.value, ts: Date.now() };
      out.textContent = JSON.stringify(payload, null, 2);
    }, 600);
  });
}

// ========================
// Demo: HTML semantics highlighter
// ========================
for (const d of document.querySelectorAll('[data-demo="semantic"]')) {
  const article = d.querySelector('article');
  const toggle = d.querySelector('[data-highlight]');
  let on = false;
  toggle?.addEventListener('click', () => {
    on = !on;
    article.style.outline = on ? '2px dashed var(--blue)' : '';
    article.querySelector('header').style.outline = on ? '2px dashed var(--pink)' : '';
    article.querySelector('figure').style.outline = on ? '2px dashed var(--purple)' : '';
    article.querySelector('footer').style.outline = on ? '2px dashed var(--blue)' : '';
  });
}

// ========================
// Demo: CSS neon card + reduced motion toggle
// ========================
for (const d of document.querySelectorAll('[data-demo="neon-card"]')) {
  const btn = d.querySelector('[data-toggle-motion]');
  btn?.addEventListener('click', () => {
    document.documentElement.classList.toggle('reduced-motion');
  });
}

// ========================
// Demo: Counter widget
// ========================
for (const d of document.querySelectorAll('[data-demo="counter"]')) {
  let value = 0;
  const out = d.querySelector('.count');
  const inc = d.querySelector('[data-inc]');
  const dec = d.querySelector('[data-dec]');
  const reset = d.querySelector('[data-reset]');
  const render = () => (out.textContent = String(value));
  inc?.addEventListener('click', () => { value++; render(); });
  dec?.addEventListener('click', () => { value--; render(); });
  reset?.addEventListener('click', () => { value = 0; render(); });
  render();
}

// ========================
// Bootstrap page extras
// ========================
const alertBtn = document.getElementById('makeAlert');
if (alertBtn) {
  alertBtn.addEventListener('click', () => {
    const host = document.getElementById('alertZone');
    const el = document.createElement('div');
    el.className = 'alert alert-info mt-2';
    el.role = 'alert';
    el.textContent = 'Bootstrap alert rendered and themed!';
    host.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  });
}
