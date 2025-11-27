const $ = s => document.querySelector(s);
$('#menu-button')?.addEventListener('click', () => {
  const nav = $('#primary-navigation');
  const v = nav.dataset.visible === 'true';
  nav.dataset.visible = !v;
  $('#menu-button').textContent = v ? '☰' : '✕';
});

$('#theme-toggle')?.addEventListener('click', () => {
  const r = document.documentElement;
  const light = r.style.getPropertyValue('--bg') !== '#f6f9ff';
  r.style.setProperty('--bg', light ? '#f6f9ff' : '#0f1720');
  r.style.setProperty('--muted', light ? '#334155' : '#94a3b8');
  $('#theme-toggle').textContent = light ? '🌙' : '☀️';
});

const t = $('#typewriter'), w = ['Frontend Developer','UI/UX Enthusiast'];
let i = 0, j = 0;
(function type() {
  t.textContent = w[i].slice(0, j++);
  if (j > w[i].length) j = 0, i = (i + 1) % w.length, setTimeout(type, 900);
  else setTimeout(type, 120);
})();

window.addEventListener('scroll', () => {
  const d = document.documentElement;
  $('#progress-bar').style.width = (d.scrollTop / (d.scrollHeight - d.clientHeight)) * 100 + '%';
});

$('#contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const m = $('#form-message');

  const name = $('#name').value.trim();
  const email = $('#email').value.trim();
  const message = $('#message').value.trim();

  if (!name || !email || !message) {
    m.textContent = 'Please fill all the required fields.';
    m.style.color = 'red';   // 🔴 Error message
  } else {
    m.textContent = 'Message received!';
    m.style.color = 'green'; // 🟢 Success message
  }
});

