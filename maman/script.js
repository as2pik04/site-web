const petales = ['🌸','🌷','🌺','🌸','🌷','🌸'];
petales.forEach((emoji, i) => {
  const el = document.createElement('div');
  el.className = 'petale';
  el.textContent = emoji;
  const durees    = [8,11,7,13,9,12];
  const delays    = [0,2,4,1,3,5];
  const positions = [3,18,35,55,73,90];
  const tailles   = [26,34,24,30,28,32];
  el.style.cssText = `left:${positions[i]}%;animation-duration:${durees[i]}s;animation-delay:${delays[i]}s;font-size:${tailles[i]}px;`;
  document.body.appendChild(el);
});

const eqBars = 12;
const eq = document.getElementById('eq');
for (let i = 0; i < eqBars; i++) {
  const bar = document.createElement('div');
  bar.className = 'bar';
  bar.style.cssText = `height:${Math.random()*30+10}px;animation-duration:${(Math.random()*0.6+0.4).toFixed(2)}s;animation-delay:${(Math.random()*0.5).toFixed(2)}s;`;
  eq.appendChild(bar);
}

const feteTarget = new Date('2026-05-31T00:00:00');

function pad(n) { return String(Math.max(0, n)).padStart(2, '0'); }

function mettreAJourCompteur() {
  const maintenant = new Date();
  const diff = feteTarget - maintenant;
  if (diff <= 0) {
    document.getElementById('cpt-j').textContent = '00';
    document.getElementById('cpt-h').textContent = '00';
    document.getElementById('cpt-m').textContent = '00';
    document.getElementById('cpt-s').textContent = '00';
    return;
  }
  const j = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cpt-j').textContent = pad(j);
  document.getElementById('cpt-h').textContent = pad(h);
  document.getElementById('cpt-m').textContent = pad(m);
  document.getElementById('cpt-s').textContent = pad(s);
}

mettreAJourCompteur();
setInterval(mettreAJourCompteur, 1000);

const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettis = [];
let animId = null;

function redimensionner() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
redimensionner();
window.addEventListener('resize', redimensionner);

function creerConfettis() {
  const couleurs = ['#e8607a','#f0a500','#8b2252','#6b2d6b','#ff4d6d','#ffd700','#f9c6d0'];
  const formes   = ['rond','carre','coeur'];
  for (let i = 0; i < 180; i++) {
    confettis.push({
      x:          Math.random() * canvas.width,
      y:          -Math.random() * canvas.height * 0.5,
      taille:     Math.random() * 10 + 5,
      couleur:    couleurs[Math.floor(Math.random() * couleurs.length)],
      vx:         (Math.random() - 0.5) * 4,
      vy:         Math.random() * 3 + 2,
      rotation:   Math.random() * Math.PI * 2,
      vitesseRot: (Math.random() - 0.5) * 0.2,
      forme:      formes[Math.floor(Math.random() * formes.length)],
      opacite:    1
    });
  }
}

function dessinerConfettis() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettis = confettis.filter(c => c.opacite > 0.02);

  confettis.forEach(c => {
    ctx.save();
    ctx.globalAlpha = c.opacite;
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rotation);
    ctx.fillStyle = c.couleur;

    if (c.forme === 'rond') {
      ctx.beginPath();
      ctx.arc(0, 0, c.taille / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.forme === 'carre') {
      ctx.fillRect(-c.taille/2, -c.taille/2, c.taille, c.taille * 0.5);
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -c.taille/3);
      ctx.bezierCurveTo( c.taille/2, -c.taille*0.7,  c.taille, c.taille/4, 0, c.taille*0.6);
      ctx.bezierCurveTo(-c.taille,    c.taille/4,    -c.taille/2, -c.taille*0.7, 0, -c.taille/3);
      ctx.fill();
    }

    ctx.restore();

    c.x  += c.vx;
    c.y  += c.vy;
    c.rotation += c.vitesseRot;
    c.vy += 0.05;
    c.vx *= 0.995;
    if (c.y > canvas.height * 0.75) c.opacite -= 0.015;
  });

  if (confettis.length > 0) {
    animId = requestAnimationFrame(dessinerConfettis);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function lancerConfettis() {
  if (animId) cancelAnimationFrame(animId);
  confettis = [];
  creerConfettis();
  dessinerConfettis();
}

document.getElementById('btn-fete').addEventListener('click', lancerConfettis);

document.getElementById('couronne').addEventListener('click', function() {
  lancerConfettis();
  this.style.transform = 'scale(1.5) rotate(20deg)';
  setTimeout(() => { this.style.transform = ''; }, 400);
});

document.getElementById('coeur').addEventListener('click', lancerConfettis);

const reveals = document.querySelectorAll('.scroll-reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

setTimeout(lancerConfettis, 1800);