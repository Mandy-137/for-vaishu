/* ══════════════════════════════════════════
   For My Vaishu 💕 — script.js
   ══════════════════════════════════════════ */

/* ── Custom Cursor ─────────────────────── */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = -100, my = -100, rx = -100, ry = -100;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
})();


/* ── Twinkling Star Canvas ─────────────── */
const canvas = document.getElementById('bgCanvas');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const stars = Array.from({ length: 160 }, () => ({
  x:     Math.random() * window.innerWidth,
  y:     Math.random() * window.innerHeight,
  r:     Math.random() * 1.2 + 0.2,
  phase: Math.random() * Math.PI * 2,
  speed: Math.random() * 0.007 + 0.003,
}));

(function drawStars(ts = 0) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    const alpha = 0.2 + 0.8 * Math.abs(Math.sin(ts * s.speed + s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(245, 214, 221, ${alpha})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
})();


/* ── Password Gate ─────────────────────── */
function checkPassword() {
  const val  = document.getElementById('gateInput').value.trim().toLowerCase();
  const hint = document.getElementById('gateHint');

  if (val === 'rani') {
    hint.textContent = '';
    const gate = document.getElementById('passwordGate');
    gate.classList.add('gate-success');

    setTimeout(() => {
      gate.style.display = 'none';
      const startScreen = document.getElementById('startScreen');
      startScreen.style.display      = 'flex';
      startScreen.style.opacity      = '0';
      startScreen.style.transition   = 'opacity 0.8s ease';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => { startScreen.style.opacity = '1'; });
      });
    }, 1200);

  } else {
    hint.textContent = 'Hmm… think again, Vaishu 🥺';
    const wrap = document.querySelector('.gate-input-wrap');
    wrap.classList.add('shake');
    setTimeout(() => wrap.classList.remove('shake'), 500);
  }
}

// Allow Enter key to submit password
document.getElementById('gateInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkPassword();
});


/* ── Start Screen ──────────────────────── */
document.getElementById('startScreen').addEventListener('click', function () {
  this.classList.add('hidden');
  setTimeout(() => this.style.display = 'none', 1000);
  document.getElementById('bgMusic').play().catch(() => {});
  startTyping();
  spawnPetals();
});


/* ── Typing Effect ─────────────────────── */
function startTyping() {
  const text = 'Hey, Vaishu ❤️';
  const el   = document.getElementById('typing-line');
  let i = 0;
  const t = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) clearInterval(t);
  }, 90);
}


/* ── Floating Petals ───────────────────── */
function spawnPetals() {
  const emojis = ['🌸', '🌹', '💕', '✨', '🌺'];

  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const p = document.createElement('div');
      p.className = 'petal';
      p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      p.style.left  = Math.random() * 100 + 'vw';
      p.style.fontSize = (10 + Math.random() * 14) + 'px';
      const dur = 8 + Math.random() * 10;
      p.style.animationDuration = dur + 's';
      p.style.animationDelay    = (Math.random() * 4) + 's';
      document.body.appendChild(p);
      setTimeout(() => { p.remove(); spawnOnePetal(); }, (dur + 4) * 1000);
    }, i * 600);
  }
}

function spawnOnePetal() {
  const emojis = ['🌸', '🌹', '💕', '✨', '🌺'];
  const p = document.createElement('div');
  p.className = 'petal';
  p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  p.style.left = Math.random() * 100 + 'vw';
  p.style.fontSize = (10 + Math.random() * 14) + 'px';
  const dur = 8 + Math.random() * 10;
  p.style.animationDuration = dur + 's';
  document.body.appendChild(p);
  setTimeout(() => { p.remove(); spawnOnePetal(); }, dur * 1000);
}


/* ── Scroll Reveal ─────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reason-item');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const isReason = e.target.closest('#reasonsList');
      const delay    = isReason
        ? Array.from(e.target.parentNode.children).indexOf(e.target) * 120
        : 0;
      setTimeout(() => e.target.classList.add('visible'), delay);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));


/* ── Gallery Lightbox ──────────────────── */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const lb = document.getElementById('lightbox');
    document.getElementById('lbImg').src = item.querySelector('img').src;
    document.getElementById('lbCaption').textContent = item.dataset.caption || '';
    lb.classList.add('open');
  });
});

document.getElementById('lightbox').addEventListener('click', () => {
  document.getElementById('lightbox').classList.remove('open');
});


/* ── Love Calculator ───────────────────── */
function calculateLove() {
  const n1  = document.getElementById('name1').value.toLowerCase().trim();
  const n2  = document.getElementById('name2').value.toLowerCase().trim();
  let score = 0;
  [...n1, ...n2].forEach(c => score += c.charCodeAt(0));

  // Always gives them a beautiful high score 😄
  let pct = (score % 16) + 85;
  pct = Math.min(pct, 100);

  const msgs = [
    'आपलं प्रेम अतूट आहे 💕',
    'Made for each other, always. 🌹',
    'तुम्ही एकमेकांसाठीच बनलेले आहात ✨',
    'Rare, beautiful, and real. 💖',
  ];

  const el  = document.getElementById('calcResult');
  document.getElementById('lovePercent').textContent = pct + '%  ❤️';
  document.getElementById('loveMsg').textContent     = msgs[Math.floor(Math.random() * msgs.length)];
  el.style.display = 'flex';

  if (pct >= 90) launchFireworks();
}


/* ── Fireworks ─────────────────────────── */
function launchFireworks() {
  const colors = ['#c9607a', '#e8a0b0', '#f5d6dd', '#d4a853', '#ffffff'];
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const f = document.createElement('div');
      Object.assign(f.style, {
        position:     'fixed',
        width:        '8px',
        height:       '8px',
        background:   colors[Math.floor(Math.random() * colors.length)],
        borderRadius: '50%',
        left:         (20 + Math.random() * 60) + 'vw',
        top:          (10 + Math.random() * 60) + 'vh',
        pointerEvents:'none',
        zIndex:       '9000',
        transition:   'transform 0.8s ease, opacity 0.8s ease',
      });
      document.body.appendChild(f);
      requestAnimationFrame(() => {
        f.style.transform = `scale(${4 + Math.random() * 4})`;
        f.style.opacity   = '0';
      });
      setTimeout(() => f.remove(), 900);
    }, i * 60);
  }
}
