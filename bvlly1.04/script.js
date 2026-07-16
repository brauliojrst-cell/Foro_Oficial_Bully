'use strict';

// ═══════════════════════════════════════
// DATA
// ═══════════════════════════════════════
const TOUR_DATES = [
  { day:'14', mo:'AGO', city:'Santiago',    venue:'Teatro Cariola',      status:'Últimas entradas', ok:false },
  { day:'21', mo:'AGO', city:'Valparaíso',  venue:'Club Wones',          status:'Entradas',         ok:true  },
  { day:'29', mo:'AGO', city:'Concepción',  venue:'Teatro Concepción',   status:'Entradas',         ok:true  },
  { day:'05', mo:'SEP', city:'La Serena',   venue:'Centro de Eventos',   status:'Entradas',         ok:true  },
  { day:'12', mo:'SEP', city:'Temuco',      venue:'Aula Magna UFRO',     status:'Agotado',          ok:false },
  { day:'19', mo:'SEP', city:'Antofagasta', venue:'Casa Multisala',      status:'Entradas',         ok:true  },
  { day:'26', mo:'SEP', city:'Rancagua',    venue:'Teatro Municipal',    status:'Entradas',         ok:true  },
];

const NEWS = [
  { date:'10 JUL 2026', tag:'Lanzamiento', title:'"Colapso" ya está disponible', excerpt:'El nuevo single de BVLLY llega con todo — escúchalo en todas las plataformas desde hoy.' },
  { date:'02 JUL 2026', tag:'Gira', title:'Anunciamos la Gira 2026', excerpt:'Nueve ciudades, un solo objetivo. Revisa las fechas y asegura tu entrada antes que se agoten.' },
  { date:'20 JUN 2026', tag:'Detrás de escena', title:'Así se grabó "Colapso"', excerpt:'Un vistazo al proceso de grabación del nuevo single, directo desde el estudio en Santiago.' },
];

const TICKER_ITEMS = [
  'NUEVO SINGLE "COLAPSO" YA DISPONIBLE',
  'GIRA 2026 — 9 CIUDADES',
  'ENTRADAS PARA SANTIAGO CASI AGOTADAS',
  'SÍGUENOS EN TODAS LAS PLATAFORMAS',
];

// ═══════════════════════════════════════
// RENDER: TICKER
// ═══════════════════════════════════════
function renderTicker(){
  const el = document.getElementById('ticker');
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]; // duplicado para loop continuo
  el.innerHTML = items.map(t => `<span><b>//</b> ${t}</span>`).join('');
}

// ═══════════════════════════════════════
// RENDER: TOUR
// ═══════════════════════════════════════
function renderTour(){
  const el = document.getElementById('tour-list');
  el.innerHTML = TOUR_DATES.map(d => `
    <div class="tour-row">
      <div class="tour-date"><span class="day">${d.day}</span><span class="mo">${d.mo} 2026</span></div>
      <div>
        <div class="tour-city">${d.city}</div>
        <div class="tour-venue">${d.venue}</div>
      </div>
      <div class="tour-status ${d.ok ? 'ok' : ''}">${d.status}</div>
      <a href="#" class="tour-tix" onclick="notifyTickets(event,'${d.city}')">Comprar</a>
    </div>
  `).join('');
}

// ═══════════════════════════════════════
// RENDER: NEWS
// ═══════════════════════════════════════
function renderNews(){
  const el = document.getElementById('news-grid');
  el.innerHTML = NEWS.map(n => `
    <article class="news-card">
      <div class="news-thumb"><span>${n.tag}</span></div>
      <div class="news-body">
        <div class="news-date">${n.date}</div>
        <h3 class="news-title">${n.title}</h3>
        <p class="news-excerpt">${n.excerpt}</p>
        <div class="news-more">Leer más →</div>
      </div>
    </article>
  `).join('');
}

// ═══════════════════════════════════════
// TOAST
// ═══════════════════════════════════════
let toastTimer = null;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

function notifyTickets(e, city){
  e.preventDefault();
  showToast(`Redirigiendo a entradas para ${city}...`);
}

// ═══════════════════════════════════════
// FORMS
// ═══════════════════════════════════════
document.getElementById('newsletter-form').addEventListener('submit', function(e){
  e.preventDefault();
  const email = document.getElementById('newsletter-email').value.trim();
  if(!email) return;
  showToast('¡Listo! Revisa tu correo para confirmar.');
  this.reset();
});

document.getElementById('contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  showToast('Mensaje enviado. Te responderemos pronto.');
  this.reset();
});

// ═══════════════════════════════════════
// SCROLL REVEAL
// ═══════════════════════════════════════
function initReveal(){
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if(en.isIntersecting){
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold:.15 });
  items.forEach(i => io.observe(i));
}

// ═══════════════════════════════════════
// NAV BACKGROUND ON SCROLL
// ═══════════════════════════════════════
function initNavScroll(){
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 40 ? 'rgba(7,8,10,.92)' : 'rgba(7,8,10,.75)';
  });
}

// ═══════════════════════════════════════
// INIT
// ═══════════════════════════════════════
renderTicker();
renderTour();
renderNews();
initReveal();
initNavScroll();
