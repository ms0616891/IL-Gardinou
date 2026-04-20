/* ============================================================
   IL GIARDINO — script.js
   ============================================================ */

/* ── MENU DATA ─────────────────────────────────────────────── */
const menuData = {
  pizza: [
    {
      name: "Margherita Regina",
      desc: "San Marzano tomato, fior di latte mozzarella, fresh basil, extra virgin olive oil",
      price: "€18",
      img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80"
    },
    {
      name: "Tartufo Nero",
      desc: "Black truffle cream, buffalo mozzarella, porcini mushrooms, rosemary",
      price: "€34",
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80"
    },
    {
      name: "Diavola Classica",
      desc: "Calabrian 'nduja, San Marzano tomato, smoked mozzarella, Gaeta olives",
      price: "€22",
      img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80"
    },
    {
      name: "Quattro Stagioni",
      desc: "Artichokes, prosciutto cotto, olives, mushrooms, mozzarella fior di latte",
      price: "€24",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80"
    }
  ],
  pasta: [
    {
      name: "Cacio e Pepe",
      desc: "Tonnarelli pasta, aged Pecorino Romano DOP, Parmigiano Reggiano, black pepper",
      price: "€21",
      img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&q=80"
    },
    {
      name: "Tagliatelle al Ragù",
      desc: "Hand-rolled egg tagliatelle, slow-braised beef & pork Bolognese, aged Parmigiano",
      price: "€26",
      img: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500&q=80"
    },
    {
      name: "Linguine alle Vongole",
      desc: "Fresh Adriatic clams, garlic, Vermentino white wine, chilli, parsley",
      price: "€29",
      img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&q=80"
    },
    {
      name: "Pappardelle al Cinghiale",
      desc: "Wide egg pasta ribbons, Tuscan wild boar ragù, juniper berry, sage butter",
      price: "€32",
      img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&q=80"
    }
  ],
  desserts: [
    {
      name: "Tiramisù Classico",
      desc: "Savoiardo biscuits, espresso, Marsala-whipped mascarpone, Valrhona cocoa dust",
      price: "€12",
      img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80"
    },
    {
      name: "Panna Cotta al Fico",
      desc: "Vanilla panna cotta, caramelised fig compote, toasted almond brittle",
      price: "€11",
      img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80"
    },
    {
      name: "Cannolo Siciliano",
      desc: "Crisp cannolo shell, Sicilian sheep ricotta, candied orange, pistachios",
      price: "€10",
      img: "https://images.unsplash.com/photo-1560180474-e8563fd75bab?w=500&q=80"
    },
    {
      name: "Gelato Artigianale",
      desc: "Three scoops of rotating seasonal flavours; ask your server for today's selection",
      price: "€9",
      img: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500&q=80"
    }
  ],
  drinks: [
    {
      name: "Barolo DOCG 2018",
      desc: "Nebbiolo, Langhe — Rich, complex with hints of rose, tar, dried cherry and vanilla",
      price: "€85",
      img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&q=80"
    },
    {
      name: "Aperol Spritz",
      desc: "Aperol, Prosecco DOC, soda water, blood orange slice — the Italian aperitivo",
      price: "€13",
      img: "https://images.unsplash.com/photo-1560508179-b2c9a3f8e92b?w=500&q=80"
    },
    {
      name: "Limoncello Amalfi",
      desc: "House-made limoncello from Amalfi Coast lemons, served ice cold",
      price: "€9",
      img: "https://images.unsplash.com/photo-1614315517650-3771cf72d18a?w=500&q=80"
    },
    {
      name: "Acqua Frizzante",
      desc: "Sparkling mineral water from the Dolomites, served chilled at 8°C",
      price: "€5",
      img: "https://images.unsplash.com/photo-1606168094336-48f205bce539?w=500&q=80"
    }
  ]
};

/* ── RENDER MENU ───────────────────────────────────────────── */
function renderMenu(tab) {
  const grid = document.getElementById('menuGrid');
  const items = menuData[tab];

  grid.innerHTML = items.map((item, i) => `
    <div class="menu-card" style="animation-delay:${i * 0.08}s">
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        <span class="menu-card-badge">${item.price}</span>
      </div>
      <div class="menu-card-body">
        <h3 class="menu-card-name">${item.name}</h3>
        <p class="menu-card-desc">${item.desc}</p>
      </div>
    </div>
  `).join('');
}

/* ── TABS ──────────────────────────────────────────────────── */
function initTabs() {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(tab.dataset.tab);
    });
  });
  renderMenu('pizza');
}

/* ── NAVBAR ────────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ── MOBILE MENU ───────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── DARK MODE ─────────────────────────────────────────────── */
function initDarkMode() {
  const btn = document.getElementById('darkToggle');
  const saved = localStorage.getItem('igDarkMode');
  if (saved === 'true') {
    document.body.classList.add('dark');
    btn.querySelector('.toggle-icon').textContent = '☀️';
  }
  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    btn.querySelector('.toggle-icon').textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('igDarkMode', isDark);
  });
}

/* ── SCROLL REVEAL ─────────────────────────────────────────── */
function initScrollReveal() {
  const targets = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ── FORM VALIDATION ───────────────────────────────────────── */
function initForm() {
  const form = document.getElementById('reservationForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'fname',   errId: 'fnameErr',   label: 'Full name is required' },
      { id: 'femail',  errId: 'femailErr',  label: 'A valid email is required' },
      { id: 'fdate',   errId: 'fdateErr',   label: 'Please select a date' },
      { id: 'ftime',   errId: 'ftimeErr',   label: 'Please select a time' },
      { id: 'fguests', errId: 'fguestsErr', label: 'Please select number of guests' }
    ];

    // Clear previous errors
    fields.forEach(f => {
      const el = document.getElementById(f.errId);
      if (el) el.textContent = '';
    });

    // Validate name
    const name = document.getElementById('fname').value.trim();
    if (name.length < 2) {
      document.getElementById('fnameErr').textContent = 'Please enter your full name';
      valid = false;
    }

    // Validate email
    const email = document.getElementById('femail').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      document.getElementById('femailErr').textContent = 'Please enter a valid email address';
      valid = false;
    }

    // Validate date
    const date = document.getElementById('fdate').value;
    if (!date) {
      document.getElementById('fdateErr').textContent = 'Please choose a date';
      valid = false;
    } else {
      const chosen = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        document.getElementById('fdateErr').textContent = 'Date must be in the future';
        valid = false;
      }
    }

    // Validate time
    const time = document.getElementById('ftime').value;
    if (!time) {
      document.getElementById('ftimeErr').textContent = 'Please select a time';
      valid = false;
    }

    // Validate guests
    const guests = document.getElementById('fguests').value;
    if (!guests) {
      document.getElementById('fguestsErr').textContent = 'Please select number of guests';
      valid = false;
    }

    if (valid) {
      showToast();
      form.reset();
    }
  });

  // Live validation on inputs
  ['fname', 'femail', 'fdate', 'ftime', 'fguests'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        const errEl = document.getElementById(id + 'Err');
        if (errEl) errEl.textContent = '';
      });
    }
  });
}

/* ── TOAST ─────────────────────────────────────────────────── */
function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 5000);
}

/* ── SMOOTH SCROLL FOR ANCHOR LINKS ────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ── PARALLAX ON HERO BG ───────────────────────────────────── */
function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.25}px)`;
    }
  }, { passive: true });
}

/* ── SET MIN DATE ON FORM ───────────────────────────────────── */
function setMinDate() {
  const dateInput = document.getElementById('fdate');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
}

/* ── INIT ALL ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTabs();
  initDarkMode();
  initScrollReveal();
  initForm();
  initSmoothScroll();
  initParallax();
  setMinDate();
});
