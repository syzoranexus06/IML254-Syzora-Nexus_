/* =========================================================
   SYZORA NEXUS — Master Script
   Animations, cursor, particles, countdown, FAQ, forms…
   ========================================================= */

(() => {
  'use strict';

  /* =========================
     PRELOADER
  ========================= */

  window.addEventListener('load', () => {
    setTimeout(() => {
      const p = document.getElementById('preloader');
      if (p) p.classList.add('gone');
      document.body.classList.add('loaded');
    }, 1100);
  });

  /* =========================
     PARTICLES BACKGROUND
  ========================= */


  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, parts = [];
    const COUNT = window.innerWidth < 700 ? 35 : 75;
    const COLORS = ['#a855f7', '#d946ef', '#06e7ff', '#c084fc'];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.8 + 0.4,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        a: Math.random() * 0.5 + 0.2
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const dx = parts[i].x - parts[j].x;
          const dy = parts[i].y - parts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);

          if (d < 130) {
            ctx.strokeStyle = `rgba(168,85,247,${0.18 * (1 - d / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(parts[i].x, parts[i].y);
            ctx.lineTo(parts[j].x, parts[j].y);
            ctx.stroke();
          }
        }
      }

      parts.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.fillStyle = p.c;
        ctx.globalAlpha = p.a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.c;
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      requestAnimationFrame(draw);
    };

    draw();
  }

  /* =========================
     NAV SCROLL + MOBILE TOGGLE
  ========================= */

  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (!nav) return;

    if (window.scrollY > 30) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll);
  onScroll();

  const toggleBtn = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');

  if (toggleBtn && navList) {
    toggleBtn.addEventListener('click', () => {
      navList.classList.toggle('open');
    });

    document.querySelectorAll('.has-sub > .nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 1100) {
          e.preventDefault();

          document.querySelectorAll('.has-sub.open').forEach(openItem => {
            if (openItem !== link.parentElement) {
              openItem.classList.remove('open');
            }
          });

          link.parentElement.classList.toggle('open');
        }
      });
    });
  }

  /* =========================
     SUBMENU HOVER
  ========================= */

  document.querySelectorAll('.has-sub').forEach(item => {
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1100) {
        document.querySelectorAll('.has-sub.open').forEach(openItem => {
          if (openItem !== item) {
            openItem.classList.remove('open');
          }
        });

        item.classList.add('open');
      }
    });

    item.addEventListener('mouseleave', () => {
      if (window.innerWidth > 1100) {
        item.classList.remove('open');
      }
    });
  });

  /* =========================
     REVEAL-ON-SCROLL FALLBACK
  ========================= */

  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(r => io.observe(r));
  }

  /* =========================
     AOS INIT
  ========================= */

  if (window.AOS) {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });
  }

  /* =========================
     GSAP ANIMATIONS
  ========================= */

  if (window.gsap) {
    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    if (document.querySelector('.hero')) {
      const tl = gsap.timeline({ delay: 1.0 });

      tl.from('.hero-tag', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      })
      .from('.hero-title .line', {
        y: 80,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power4.out'
      }, '-=0.4')
      .from('.hero-sub', {
        y: 30,
        opacity: 0,
        duration: 0.7
      }, '-=0.5')
      .from('.hero-actions .btn', {
        y: 20,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6
      }, '-=0.4')
      .from('.hero-stats .stat', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6
      }, '-=0.4')
      .from('.console-card', {
        x: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out'
      }, '-=1');
    }

    if (window.ScrollTrigger) {
      gsap.to('.hero-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      document.querySelectorAll('[data-counter]').forEach(el => {
        const target = parseFloat(el.dataset.counter);
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
        const obj = { val: 0 };

        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: target,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = obj.val
                  .toFixed(decimals)
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
              }
            });
          }
        });
      });

      gsap.utils.toArray('.gsap-fade').forEach(el => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%'
          }
        });
      });

      document.querySelectorAll('.progress .fill').forEach(bar => {
        const w = bar.dataset.width || '0%';

        ScrollTrigger.create({
          trigger: bar,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            bar.style.width = w;
          }
        });
      });
    }
  }

  /* =========================
     FAQ TOGGLE
  ========================= */

  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');

    if (q) {
      q.addEventListener('click', () => {
        const wasActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(i => {
          i.classList.remove('active');
        });

        if (!wasActive) {
          item.classList.add('active');
        }
      });
    }
  });

  /* =========================
     COUNTDOWN
  ========================= */

  const cd = document.querySelector('[data-countdown]');

  if (cd) {
    const target = new Date(cd.dataset.countdown).getTime();
    const $d = cd.querySelector('[data-d]');
    const $h = cd.querySelector('[data-h]');
    const $m = cd.querySelector('[data-m]');
    const $s = cd.querySelector('[data-s]');

    const tick = () => {
      const now = Date.now();
      let diff = Math.max(0, target - now);

      const d = Math.floor(diff / 86400000);
      diff -= d * 86400000;

      const h = Math.floor(diff / 3600000);
      diff -= h * 3600000;

      const m = Math.floor(diff / 60000);
      diff -= m * 60000;

      const s = Math.floor(diff / 1000);

      if ($d) $d.textContent = String(d).padStart(2, '0');
      if ($h) $h.textContent = String(h).padStart(2, '0');
      if ($m) $m.textContent = String(m).padStart(2, '0');
      if ($s) $s.textContent = String(s).padStart(2, '0');
    };

    tick();
    setInterval(tick, 1000);
  }

  /* =========================
     FORM SUBMIT
  ========================= */

  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', async (e) => {
      const msg = form.querySelector('.form-msg');
      const action = form.getAttribute('action');

      if (action && action.includes('formspree.io')) {
        e.preventDefault();

        try {
          const res = await fetch(action, {
            method: 'POST',
            body: new FormData(form),
            headers: {
              'Accept': 'application/json'
            }
          });

          if (res.ok) {
            form.reset();

            if (msg) {
              msg.textContent = '✓ TRANSMISSION RECEIVED. We\'ll be in touch shortly.';
              msg.classList.add('show');
            }
          } else {
            if (msg) {
              msg.textContent = '⚠ Something went sideways. Please try again.';
              msg.classList.add('show');
            }
          }
        } catch {
          if (msg) {
            msg.textContent = '⚠ Network issue. Please try again.';
            msg.classList.add('show');
          }
        }
      } else {
        e.preventDefault();
        form.reset();

        if (msg) {
          msg.textContent = '✓ TRANSMISSION RECEIVED. We\'ll get back to you on the channel provided.';
          msg.classList.add('show');
        }
      }
    });
  });

  /* =========================
     GALLERY LIGHTBOX
  ========================= */

  const lb = document.querySelector('.lightbox');

  if (lb) {
    const lbImg = lb.querySelector('img');

    document.querySelectorAll('.gallery-item img').forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lb.classList.add('open');
      });
    });

    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.classList.contains('close')) {
        lb.classList.remove('open');
      }
    });
  }

  /* =========================
     MAGNETIC BUTTONS
  ========================= */

  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;

      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* =========================
     TYPING EFFECT
  ========================= */

  document.querySelectorAll('[data-typing]').forEach(el => {
    const words = el.dataset.typing.split('|');
    let i = 0;
    let j = 0;
    let del = false;
    const speed = 90;
    const pause = 1400;

    const loop = () => {
      const w = words[i];
      el.textContent = w.substring(0, j);

      if (!del && j < w.length) {
        j++;
        setTimeout(loop, speed);
      } else if (del && j > 0) {
        j--;
        setTimeout(loop, speed / 2);
      } else {
        del = !del;

        if (!del) {
          i = (i + 1) % words.length;
        }

        setTimeout(loop, pause);
      }
    };

    loop();
  });

  /* =========================
     TILT EFFECT
  ========================= */

  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;

      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  /* =========================
     ACTIVE NAV BASED ON PAGE
  ========================= */

  const path = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-list a').forEach(a => {
    const href = a.getAttribute('href');

    if (
      href === path ||
      (path === '' && href === 'index.html') ||
      (path === 'index.html' && href === 'index.html')
    ) {
      a.classList.add('active');

      const parent = a.closest('.has-sub');
      if (parent) {
        parent.querySelector('.nav-link').classList.add('active');
      }
    }
  });

  /* =========================
     SMOOTH ANCHOR
  ========================= */

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');

      if (id.length > 1 && document.querySelector(id)) {
        e.preventDefault();

        document.querySelector(id).scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /* =========================
     SYZORA DEMO AUTH + DASHBOARD DATA
  ========================= */

  const SN_TOKEN_KEY = 'syzoraAuthToken';
  const SN_STORE_KEY = 'syzoraDemoStoreV2';

  const snGetToken = () => localStorage.getItem(SN_TOKEN_KEY) || '';
  const snSetToken = (token) => localStorage.setItem(SN_TOKEN_KEY, token);
  const snClearToken = () => localStorage.removeItem(SN_TOKEN_KEY);

  const snNormalizeEmail = (email) => String(email || '').trim().toLowerCase();

  const snEscape = (value) => String(value || '').replace(/[&<>'"]/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[ch]));

  const snInitials = (name) => {
    const parts = String(name || 'SN').trim().split(/\s+/).filter(Boolean);
    return (parts[0]?.[0] || 'S').toUpperCase() + (parts[1]?.[0] || parts[0]?.[1] || 'N').toUpperCase();
  };

  const snFirstName = (name) => String(name || 'Player').trim().split(/\s+/)[0] || 'Player';

  /* ============== GITHUB PAGES DEMO DATA STORE ==============
     This replaces the old /api/... backend calls so the website works from a
     normal GitHub Pages link. Data is saved in the visitor's browser storage.
  */
  const snTodayYmd = (offsetDays = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const snDemoSeed = () => ({
    version: 2,
    accounts: [
      {
        id: 'acc_admin_1',
        role: 'admin',
        name: 'Syzora Admin',
        staffId: 'SN-ADMIN-01',
        department: 'Operations',
        email: 'admin@syzoranexus.com',
        phone: '+60 12 345 6789',
        password: 'Admin@123'
      },
      {
        id: 'acc_user_1',
        role: 'user',
        name: 'Demo Player',
        gamerTag: 'NEXUS_PLAYER',
        email: 'user@syzoranexus.com',
        phone: '+60 11 2222 3333',
        favouriteConsole: 'PlayStation 5',
        tier: 'Bronze (free)',
        notifications: 'All (Email + SMS + Push)',
        password: 'User@123'
      }
    ],
    bookings: [
      {
        id: 'book_demo_1',
        accountId: 'acc_user_1',
        name: 'Demo Player',
        phone: '+60 11 2222 3333',
        email: 'user@syzoranexus.com',
        console: 'PlayStation 5',
        date: snTodayYmd(2),
        time: '15:00',
        hours: '2 hours',
        players: '2',
        tier: 'Bronze (free)',
        notes: 'Demo booking for presentation.',
        status: 'Pending',
        createdAt: new Date().toISOString()
      }
    ],
    announcements: [
      {
        id: 'ann_demo_1',
        title: 'Demo Mode Active',
        priority: 'Normal',
        message: 'This GitHub Pages version saves forms in browser localStorage for presentation demo.',
        date: snTodayYmd(),
        createdAt: new Date().toISOString()
      }
    ],
    contacts: [],
    tournaments: [],
    eventPackages: []
  });

  const snLoadStore = () => {
    try {
      const raw = localStorage.getItem(SN_STORE_KEY);
      if (!raw) {
        const seeded = snDemoSeed();
        localStorage.setItem(SN_STORE_KEY, JSON.stringify(seeded));
        return seeded;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 2 || !Array.isArray(parsed.accounts)) {
        const seeded = snDemoSeed();
        localStorage.setItem(SN_STORE_KEY, JSON.stringify(seeded));
        return seeded;
      }
      parsed.bookings ||= [];
      parsed.announcements ||= [];
      parsed.contacts ||= [];
      parsed.tournaments ||= [];
      parsed.eventPackages ||= [];
      return parsed;
    } catch {
      return snDemoSeed();
    }
  };

  const snSaveStore = (store) => {
    localStorage.setItem(SN_STORE_KEY, JSON.stringify(store));
  };

  const snCreateId = (prefix) => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const snParseBody = (options = {}) => {
    if (!options.body) return {};
    if (typeof options.body === 'string') {
      try { return JSON.parse(options.body); } catch { return {}; }
    }
    if (options.body instanceof FormData) return Object.fromEntries(options.body);
    return options.body || {};
  };

  const snPublicAccount = (account) => {
    if (!account) return null;
    const { password, ...safe } = account;
    return { ...safe };
  };

  const snCurrentAccountFromStore = (store) => {
    const token = snGetToken();
    if (!token) return null;
    return store.accounts.find(acc => acc.id === token) || null;
  };

  const snRequireLogin = (store) => {
    const current = snCurrentAccountFromStore(store);
    if (!current) throw new Error('Please login first.');
    return current;
  };

  const snRequireAdmin = (store) => {
    const current = snRequireLogin(store);
    if (current.role !== 'admin') throw new Error('Admin access required.');
    return current;
  };

  const snDurationMinutes = (hoursText) => {
    const text = String(hoursText || '').toLowerCase();
    if (text.includes('overnight')) return 10 * 60;
    const match = text.match(/(\d+(?:\.\d+)?)/);
    return match ? Math.round(parseFloat(match[1]) * 60) : 60;
  };

  const snTimeMinutes = (timeText) => {
    const [h, m] = String(timeText || '00:00').split(':').map(Number);
    return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
  };

  const snBookingsOverlap = (a, b) => {
    if (!a || !b) return false;
    if (a.id === b.id) return false;
    if (a.status === 'Cancelled' || b.status === 'Cancelled') return false;
    if (a.date !== b.date || a.console !== b.console) return false;
    const aStart = snTimeMinutes(a.time);
    const bStart = snTimeMinutes(b.time);
    const aEnd = aStart + snDurationMinutes(a.hours);
    const bEnd = bStart + snDurationMinutes(b.hours);
    return aStart < bEnd && bStart < aEnd;
  };

  const snWithConflictCounts = (bookings = []) => bookings.map(b => ({
    ...b,
    conflictCount: bookings.filter(other => snBookingsOverlap(b, other)).length
  }));

  const snConflictGroups = (bookings = []) => {
    const active = snWithConflictCounts(bookings).filter(b => b.conflictCount > 0);
    const map = {};
    active.forEach(b => {
      const key = `${b.date}|${b.console}`;
      if (!map[key]) map[key] = { date: b.date, console: b.console, bookings: [] };
      map[key].bookings.push(b);
    });
    return Object.values(map);
  };

  const snApi = async (endpoint, options = {}) => {
    const method = String(options.method || 'GET').toUpperCase();
    const url = new URL(endpoint, window.location.href);
    const path = url.pathname.replace(/^.*\/api\//, '/api/');
    const body = snParseBody(options);
    const store = snLoadStore();
    const current = snCurrentAccountFromStore(store);

    // Auth
    if (path === '/api/auth/me' && method === 'GET') {
      if (!current) throw new Error('Session expired. Please login again.');
      return { account: snPublicAccount(current) };
    }

    if (path === '/api/auth/login' && method === 'POST') {
      const email = snNormalizeEmail(body.email);
      const account = store.accounts.find(acc => snNormalizeEmail(acc.email) === email && String(acc.password) === String(body.password || ''));
      if (!account) throw new Error('Invalid email or password. Try admin@syzoranexus.com / Admin@123 or user@syzoranexus.com / User@123.');
      return { token: account.id, account: snPublicAccount(account) };
    }

    if (path === '/api/auth/signup' && method === 'POST') {
      const email = snNormalizeEmail(body.email);
      if (!email) throw new Error('Email is required.');
      if (store.accounts.some(acc => snNormalizeEmail(acc.email) === email)) throw new Error('Email already registered. Please login instead.');
      if (String(body.password || '') !== String(body.confirmPassword || '')) throw new Error('Passwords do not match.');
      const account = {
        id: snCreateId('acc'),
        role: 'user',
        name: body.name || 'New Player',
        gamerTag: body.gamerTag || 'NEXUS_PLAYER',
        email,
        phone: body.phone || '',
        favouriteConsole: body.favouriteConsole || 'PlayStation 5',
        tier: body.tier || 'Bronze (free)',
        notifications: 'All (Email + SMS + Push)',
        password: body.password || '1234',
        createdAt: new Date().toISOString()
      };
      store.accounts.push(account);
      snSaveStore(store);
      return { token: account.id, account: snPublicAccount(account) };
    }

    if (path === '/api/auth/logout' && method === 'POST') {
      return { ok: true };
    }

    if (path === '/api/users/me' && method === 'PUT') {
      const acc = snRequireLogin(store);
      Object.assign(acc, {
        name: body.name || acc.name,
        gamerTag: body.gamerTag || acc.gamerTag,
        email: body.email ? snNormalizeEmail(body.email) : acc.email,
        phone: body.phone || acc.phone,
        favouriteConsole: body.favouriteConsole || acc.favouriteConsole,
        notifications: body.notifications || acc.notifications
      });
      snSaveStore(store);
      return { account: snPublicAccount(acc) };
    }

    // Accounts
    if (path === '/api/accounts' && method === 'GET') {
      snRequireAdmin(store);
      return { accounts: store.accounts.map(snPublicAccount) };
    }

    // Bookings
    if (path === '/api/bookings' && method === 'GET') {
      const acc = snRequireLogin(store);
      const bookings = acc.role === 'admin'
        ? store.bookings
        : store.bookings.filter(b => b.accountId === acc.id || snNormalizeEmail(b.email) === snNormalizeEmail(acc.email));
      return { bookings: snWithConflictCounts(bookings).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''))) };
    }

    if (path === '/api/bookings' && method === 'POST') {
      const acc = current && current.role === 'user' ? current : null;
      const booking = {
        id: snCreateId('book'),
        accountId: acc ? acc.id : '',
        name: body.name || (acc ? acc.name : 'Guest'),
        phone: body.phone || (acc ? acc.phone : ''),
        email: body.email || (acc ? acc.email : ''),
        console: body.console || 'PlayStation 5',
        date: body.date || snTodayYmd(1),
        time: body.time || '12:00',
        hours: body.hours || '1 hour',
        players: body.players || '1',
        tier: body.tier || (acc ? acc.tier : 'Guest / Walk-in'),
        notes: body.notes || '',
        status: 'Pending',
        createdAt: new Date().toISOString()
      };
      const conflictWith = store.bookings.filter(b => snBookingsOverlap(booking, b));
      store.bookings.push(booking);
      snSaveStore(store);
      return {
        booking: { ...booking, conflictCount: conflictWith.length },
        conflict: conflictWith.length > 0,
        conflictWith,
        warning: conflictWith.length ? 'Another booking already uses the same console around this time.' : ''
      };
    }

    if (path.startsWith('/api/bookings/') && path.endsWith('/status') && method === 'PATCH') {
      snRequireAdmin(store);
      const id = decodeURIComponent(path.replace('/api/bookings/', '').replace('/status', ''));
      const booking = store.bookings.find(b => b.id === id);
      if (!booking) throw new Error('Booking not found.');
      booking.status = body.status || booking.status;
      snSaveStore(store);
      return { booking };
    }

    if (path === '/api/bookings/calendar' && method === 'GET') {
      snRequireAdmin(store);
      const month = url.searchParams.get('month') || '';
      const bookings = snWithConflictCounts(store.bookings).filter(b => !month || String(b.date || '').startsWith(month));
      return { bookings };
    }

    if (path === '/api/bookings/conflicts' && method === 'GET') {
      snRequireAdmin(store);
      return { groups: snConflictGroups(store.bookings) };
    }

    // Announcements
    if (path === '/api/announcements' && method === 'GET') {
      return { announcements: [...store.announcements].sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''))) };
    }

    if (path === '/api/announcements' && method === 'POST') {
      snRequireAdmin(store);
      const announcement = {
        id: snCreateId('ann'),
        title: body.title || 'Announcement',
        priority: body.priority || 'Normal',
        message: body.message || '',
        date: snTodayYmd(),
        createdAt: new Date().toISOString()
      };
      store.announcements.unshift(announcement);
      snSaveStore(store);
      return { announcement };
    }

    // Contact
    if (path === '/api/contact' && method === 'POST') {
      const message = {
        id: snCreateId('msg'),
        firstName: body.first_name || body.firstName || '',
        lastName: body.last_name || body.lastName || '',
        email: body.email || '',
        phone: body.phone || '',
        subject: body.subject || 'General enquiry',
        message: body.message || '',
        createdAt: new Date().toISOString()
      };
      store.contacts.unshift(message);
      snSaveStore(store);
      return { message, email: { sent: false, demo: true } };
    }

    if (path === '/api/contact' && method === 'GET') {
      snRequireAdmin(store);
      return { messages: store.contacts };
    }

    // Tournament
    if (path === '/api/tournaments/register' && method === 'POST') {
      const registration = {
        id: snCreateId('tour'),
        accountId: current && current.role === 'user' ? current.id : '',
        name: body.name || 'Player',
        phone: body.phone || '',
        age: body.age || '',
        tournament: body.tournament || 'Tournament',
        psn: body.psn || '',
        notes: body.notes || '',
        status: 'Registered',
        createdAt: new Date().toISOString()
      };
      store.tournaments.unshift(registration);
      snSaveStore(store);
      return { registration };
    }

    if (path === '/api/tournaments' && method === 'GET') {
      snRequireAdmin(store);
      return { registrations: store.tournaments };
    }

    if (path === '/api/tournaments/mine' && method === 'GET') {
      const acc = snRequireLogin(store);
      return { registrations: store.tournaments.filter(t => t.accountId === acc.id) };
    }

    // Event enquiry placeholder, kept for dashboard compatibility.
    if (path === '/api/event-packages' && method === 'GET') {
      snRequireAdmin(store);
      return { enquiries: store.eventPackages };
    }

    // Stats
    if (path === '/api/admin/stats' && method === 'GET') {
      snRequireAdmin(store);
      const withConflicts = snWithConflictCounts(store.bookings);
      return {
        totalUsers: store.accounts.filter(acc => acc.role === 'user').length,
        totalBookings: store.bookings.length,
        pendingBookings: store.bookings.filter(b => b.status === 'Pending').length,
        conflictedBookings: withConflicts.filter(b => b.conflictCount > 0).length,
        activeTournaments: new Set(store.tournaments.map(t => t.tournament)).size,
        totalMessages: store.contacts.length,
        demoRevenue: store.bookings.length * 75
      };
    }

    throw new Error('Demo route not available in GitHub Pages mode.');
  };

  const snGetCurrentAccount = async () => {
    if (!snGetToken()) return null;
    try {
      const data = await snApi('/api/auth/me');
      return data.account || null;
    } catch {
      snClearToken();
      return null;
    }
  };

  const snSetMessage = (message, type = 'show') => {
    const box = document.getElementById('authMessage');
    if (!box) return;
    box.textContent = message;
    box.className = 'auth-message ' + type;
  };

  const snSwitchAuthPanel = (targetId) => {
    document.querySelectorAll('.auth-panel').forEach(panel => panel.classList.remove('active'));
    document.querySelectorAll('.auth-tab').forEach(tab => tab.classList.remove('active'));
    const target = document.getElementById(targetId);
    const btn = document.querySelector(`[data-auth-target="${targetId}"]`);
    if (target) target.classList.add('active');
    if (btn) btn.classList.add('active');
  };

  const snUpdateText = (selector, value) => {
    document.querySelectorAll(selector).forEach(el => { el.textContent = value; });
  };

  const snTierShort = (tier) => String(tier || 'Bronze').split(' ')[0].toUpperCase();

  const snStatusTag = (status) => {
    const s = String(status || 'Pending');
    const cls = s === 'Confirmed' ? 'lime' : s === 'Cancelled' ? 'pink' : 'violet';
    return `<span class="tag ${cls}">${snEscape(s.toUpperCase())}</span>`;
  };

  const snFormatDateTime = (date, time) => {
    if (!date && !time) return '—';
    return `${snEscape(date || 'No date')}<br /><span style="color:var(--text-mute);">${snEscape(time || 'No time')}</span>`;
  };

  const snRenderUserDashboard = async (account) => {
    let userBookings = [];
    let userTournaments = [];
    try {
      const [bData, tData] = await Promise.all([
        snApi('/api/bookings').catch(() => ({ bookings: [] })),
        snApi('/api/tournaments/mine').catch(() => ({ registrations: [] }))
      ]);
      userBookings = bData.bookings || [];
      userTournaments = tData.registrations || [];
    } catch {
      userBookings = [];
      userTournaments = [];
    }

    snUpdateText('[data-user-initials]', snInitials(account.name));
    snUpdateText('[data-user-name]', account.name);
    snUpdateText('[data-user-firstname]', snFirstName(account.name));
    snUpdateText('[data-user-role]', `${snTierShort(account.tier)} MEMBER · CUSTOMER`);
    snUpdateText('[data-user-passport-name]', String(account.name || 'Customer').toUpperCase());
    snUpdateText('[data-user-passport-tier]', `TIER · ${snTierShort(account.tier)} · LVL 14`);
    snUpdateText('[data-user-plan]', snTierShort(account.tier));

    const count = document.getElementById('userBookingCount');
    if (count) count.textContent = userBookings.length;
    const tCount = document.getElementById('userTournamentCount');
    if (tCount) tCount.textContent = userTournaments.length;

    const tbody = document.getElementById('userBookingsBody');
    if (tbody) {
      if (!userBookings.length) {
        tbody.innerHTML = '<tr><td colspan="5">No booking yet. Click <strong>New Booking</strong> to reserve your session.</td></tr>';
      } else {
        tbody.innerHTML = userBookings.map(b => `
          <tr>
            <td>${snEscape(b.date)}</td>
            <td>${snEscape(b.console)}</td>
            <td>${snEscape(b.time)}</td>
            <td>${snEscape(b.hours)}</td>
            <td>${snStatusTag(b.status)}</td>
          </tr>
        `).join('');
      }
    }

    const tBody = document.getElementById('userTournamentsBody');
    if (tBody) {
      if (!userTournaments.length) {
        tBody.innerHTML = '<tr><td colspan="3">No tournament joined yet. Visit the <strong>Tournament Arena</strong> to register.</td></tr>';
      } else {
        tBody.innerHTML = userTournaments.map(t => `
          <tr>
            <td>${snEscape(new Date(t.createdAt).toLocaleDateString('en-MY'))}</td>
            <td>${snEscape(t.tournament)}</td>
            <td><span class="tag lime">${snEscape(String(t.status || 'Registered').toUpperCase())}</span></td>
          </tr>
        `).join('');
      }
    }

    const form = document.getElementById('userSettingsForm');
    if (form) {
      form.elements['name'].value = account.name || '';
      form.elements['gamerTag'].value = account.gamerTag || '';
      form.elements['email'].value = account.email || '';
      form.elements['phone'].value = account.phone || '';
      form.elements['favouriteConsole'].value = account.favouriteConsole || 'PlayStation 5';
      form.elements['notifications'].value = account.notifications || 'All (Email + SMS + Push)';
    }
  };

  const snRenderAnnouncements = (items = []) => {
    const list = document.getElementById('announcementList');
    if (!list) return;
    if (!items.length) {
      list.innerHTML = '<div class="announcement-item"><strong>No announcement yet</strong><p>Saved announcements will appear here for admin review in this browser.</p></div>';
      return;
    }
    list.innerHTML = items.map(item => `
      <div class="announcement-item">
        <strong>${snEscape(item.title)}</strong>
        <p>${snEscape(item.message)}</p>
        <span>${snEscape(item.priority)} · ${snEscape(item.date)}</span>
      </div>
    `).join('');
  };

  const snRenderAdminDashboard = async (account) => {
    let accounts = [];
    let bookings = [];
    let announcements = [];
    let tournaments = [];
    let messages = [];
    let events = [];
    let stats = null;

    try {
      const [accountsData, bookingsData, announcementsData, tournamentsData, messagesData, eventsData, statsData] = await Promise.all([
        snApi('/api/accounts'),
        snApi('/api/bookings'),
        snApi('/api/announcements'),
        snApi('/api/tournaments'),
        snApi('/api/contact'),
        snApi('/api/event-packages'),
        snApi('/api/admin/stats')
      ]);
      accounts = accountsData.accounts || [];
      bookings = bookingsData.bookings || [];
      announcements = announcementsData.announcements || [];
      tournaments = tournamentsData.registrations || [];
      messages = messagesData.messages || [];
      events = eventsData.enquiries || [];
      stats = statsData || null;
    } catch (err) {
      snSetMessage(err.message, 'error');
    }

    const users = accounts.filter(acc => acc.role === 'user');
    const pending = bookings.filter(b => b.status === 'Pending').length;

    snUpdateText('[data-admin-initials]', snInitials(account.name));
    snUpdateText('[data-admin-name]', account.name);
    snUpdateText('[data-admin-firstname]', snFirstName(account.name));
    snUpdateText('[data-admin-role]', `${account.department || 'STAFF'} · ADMIN`);

    const setStat = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setStat('adminUserCount', stats ? stats.totalUsers : users.length);
    setStat('adminBookingCount', stats ? stats.totalBookings : bookings.length);
    setStat('adminPendingCount', stats ? stats.pendingBookings : pending);
    setStat('adminConflictCount', stats ? (stats.conflictedBookings || 0) : 0);
    setStat('adminTournamentCount', stats ? stats.activeTournaments : new Set(tournaments.map(t => t.tournament)).size);
    setStat('adminMessageCount', stats ? stats.totalMessages : messages.length);
    setStat('adminRevenue', stats ? `RM ${stats.demoRevenue}` : `RM ${bookings.length * 75}`);

    // Render the dedicated conflict panel (fetched separately so it stays cheap).
    snRenderConflictPanel();

    const bookingBody = document.getElementById('adminBookingsBody');
    if (bookingBody) {
      if (!bookings.length) {
        bookingBody.innerHTML = '<tr><td colspan="5">No booking data yet.</td></tr>';
      } else {
        bookingBody.innerHTML = bookings.map(b => {
          const conflictBadge = (b.conflictCount && b.conflictCount > 0)
            ? `<span class="tag warn" title="Conflicts with ${b.conflictCount} other booking(s)"><i class="fa-solid fa-triangle-exclamation"></i>CONFLICT × ${b.conflictCount}</span>`
            : '';
          return `
          <tr>
            <td><strong>${snEscape(b.name)}</strong><br /><span style="color:var(--text-mute);">${snEscape(b.phone)}</span><br /><span style="color:var(--text-mute);font-size:.8rem;">${snEscape(b.email)}</span></td>
            <td>${snFormatDateTime(b.date, b.time)}</td>
            <td>${snEscape(b.console)}<br /><span style="color:var(--text-mute);">${snEscape(b.hours)} · ${snEscape(b.players)} player(s)</span></td>
            <td>${snStatusTag(b.status)} ${conflictBadge}</td>
            <td>
              <div class="mini-action-row">
                <button type="button" class="mini-btn" data-booking-action="Confirmed" data-booking-id="${snEscape(b.id)}" data-testid="confirm-booking-${snEscape(b.id)}">Confirm</button>
                <button type="button" class="mini-btn" data-booking-action="Pending" data-booking-id="${snEscape(b.id)}" data-testid="pending-booking-${snEscape(b.id)}">Pending</button>
                <button type="button" class="mini-btn" data-booking-action="Cancelled" data-booking-id="${snEscape(b.id)}" data-testid="cancel-booking-${snEscape(b.id)}">Cancel</button>
              </div>
            </td>
          </tr>
        `;}).join('');
      }
    }

    const usersBody = document.getElementById('adminUsersBody');
    if (usersBody) {
      if (!accounts.length) {
        usersBody.innerHTML = '<tr><td colspan="5">No account data yet.</td></tr>';
      } else {
        usersBody.innerHTML = accounts.map(acc => `
          <tr>
            <td><strong>${snEscape(acc.name)}</strong><br /><span style="color:var(--text-mute);">${snEscape(acc.gamerTag || acc.staffId || '-')}</span></td>
            <td><span class="tag ${acc.role === 'admin' ? 'pink' : 'lime'}">${snEscape(acc.role.toUpperCase())}</span></td>
            <td>${snEscape(acc.email)}</td>
            <td>${snEscape(acc.phone)}</td>
            <td>${acc.role === 'admin' ? snEscape(acc.department || 'Staff') : snEscape(acc.tier || 'Bronze')}</td>
          </tr>
        `).join('');
      }
    }

    const tournamentsBody = document.getElementById('adminTournamentsBody');
    if (tournamentsBody) {
      if (!tournaments.length) {
        tournamentsBody.innerHTML = '<tr><td colspan="5">No tournament registrations yet.</td></tr>';
      } else {
        tournamentsBody.innerHTML = tournaments.map(t => `
          <tr>
            <td><strong>${snEscape(t.name)}</strong></td>
            <td>${snEscape(t.tournament)}</td>
            <td>${snEscape(t.phone)}</td>
            <td>${snEscape(t.psn || '—')}</td>
            <td>${snEscape(new Date(t.createdAt).toLocaleDateString('en-MY'))}</td>
          </tr>
        `).join('');
      }
    }

    const messagesList = document.getElementById('adminMessagesList');
    if (messagesList) {
      if (!messages.length) {
        messagesList.innerHTML = '<div class="announcement-item"><strong>No contact messages yet</strong><p>Messages submitted via the public Contact page will appear here.</p></div>';
      } else {
        messagesList.innerHTML = messages.map(m => `
          <div class="announcement-item">
            <strong>${snEscape(m.firstName)} ${snEscape(m.lastName)} — ${snEscape(m.subject)}</strong>
            <p style="margin:8px 0;">${snEscape(m.message)}</p>
            <span><i class="fa-solid fa-envelope"></i> ${snEscape(m.email)} · <i class="fa-solid fa-phone"></i> ${snEscape(m.phone || '—')} · ${snEscape(new Date(m.createdAt).toLocaleString('en-MY'))}</span>
          </div>
        `).join('');
      }
    }

    const eventList = document.getElementById('adminEventList');
    if (eventList) {
      if (!events.length) {
        eventList.innerHTML = '<div class="announcement-item"><strong>No event enquiries yet</strong><p>Birthday / event package enquiries will appear here.</p></div>';
      } else {
        eventList.innerHTML = events.map(ev => `
          <div class="announcement-item">
            <strong>${snEscape(ev.name)} — ${snEscape(ev.package)}</strong>
            <p style="margin:8px 0;">Guests: ${snEscape(ev.guests || '—')} · Date: ${snEscape(ev.date || '—')}</p>
            <p style="margin:8px 0;">${snEscape(ev.notes || '')}</p>
            <span><i class="fa-solid fa-envelope"></i> ${snEscape(ev.email)} · <i class="fa-solid fa-phone"></i> ${snEscape(ev.phone || '—')}</span>
          </div>
        `).join('');
      }
    }

    snRenderAnnouncements(announcements);
    snBookingCalendar.refresh();
  };

  const snRenderAuthState = async () => {
    const auth = document.getElementById('authGateway');
    const userDash = document.getElementById('userDashboard');
    const adminDash = document.getElementById('adminDashboard');
    if (!auth || !userDash || !adminDash) return;

    const current = await snGetCurrentAccount();
    auth.classList.toggle('is-hidden', !!current);
    userDash.classList.add('is-hidden');
    adminDash.classList.add('is-hidden');

    if (!current) return;

    if (current.role === 'admin') {
      adminDash.classList.remove('is-hidden');
      snBookingCalendar.init();
      await snRenderAdminDashboard(current);
    } else {
      userDash.classList.remove('is-hidden');
      await snRenderUserDashboard(current);
    }

    if (window.AOS) setTimeout(() => AOS.refresh(), 80);
  };

  const snSetupDashboardAuth = () => {
    if (!document.getElementById('authGateway')) return;

    document.querySelectorAll('[data-auth-target]').forEach(btn => {
      btn.addEventListener('click', () => snSwitchAuthPanel(btn.dataset.authTarget));
    });

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const data = Object.fromEntries(new FormData(loginForm));
          const result = await snApi('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify(data)
          });
          snSetToken(result.token);
          loginForm.reset();
          snSetMessage('Login successful.', 'show');
          await snRenderAuthState();
        } catch (err) {
          snSetMessage(err.message, 'error');
        }
      });
    }

    const userSignupForm = document.getElementById('userSignupForm');
    if (userSignupForm) {
      userSignupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const data = Object.fromEntries(new FormData(userSignupForm));
          data.role = 'user';
          const result = await snApi('/api/auth/signup', {
            method: 'POST',
            body: JSON.stringify(data)
          });
          snSetToken(result.token);
          userSignupForm.reset();
          await snRenderAuthState();
        } catch (err) {
          snSetMessage(err.message, 'error');
        }
      });
    }

    const settingsForm = document.getElementById('userSettingsForm');
    if (settingsForm) {
      settingsForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = document.getElementById('settingsMsg');
        try {
          const data = Object.fromEntries(new FormData(settingsForm));
          await snApi('/api/users/me', {
            method: 'PUT',
            body: JSON.stringify(data)
          });
          if (msg) { msg.textContent = '✓ Account details saved in this browser.'; msg.classList.add('show'); }
          await snRenderAuthState();
        } catch (err) {
          if (msg) { msg.textContent = err.message; msg.classList.add('show'); }
        }
      });
    }

    const announcementForm = document.getElementById('announcementForm');
    if (announcementForm) {
      announcementForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = document.getElementById('announcementMsg');
        try {
          const data = Object.fromEntries(new FormData(announcementForm));
          await snApi('/api/announcements', {
            method: 'POST',
            body: JSON.stringify(data)
          });
          announcementForm.reset();
          if (msg) { msg.textContent = '✓ Announcement saved in this browser.'; msg.classList.add('show'); }
          const current = await snGetCurrentAccount();
          if (current && current.role === 'admin') await snRenderAdminDashboard(current);
        } catch (err) {
          if (msg) { msg.textContent = err.message; msg.classList.add('show'); }
        }
      });
    }

    document.addEventListener('click', async (e) => {
      const logout = e.target.closest('.sn-logout');
      if (logout) {
        try { await snApi('/api/auth/logout', { method: 'POST' }); } catch {}
        snClearToken();
        await snRenderAuthState();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      const actionBtn = e.target.closest('[data-booking-action]');
      if (actionBtn) {
        try {
          await snApi(`/api/bookings/${encodeURIComponent(actionBtn.dataset.bookingId)}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status: actionBtn.dataset.bookingAction })
          });
          const current = await snGetCurrentAccount();
          if (current && current.role === 'admin') await snRenderAdminDashboard(current);
        } catch (err) {
          snSetMessage(err.message, 'error');
        }
      }
    });

    snRenderAuthState();
  };

  const snSetupBookingAutofill = async () => {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    const current = await snGetCurrentAccount();
    const notice = document.getElementById('bookingAccountNotice');

    const fillUserDetails = () => {
      if (current && current.role === 'user') {
        if (form.elements['name']) form.elements['name'].value = current.name || '';
        if (form.elements['phone']) form.elements['phone'].value = current.phone || '';
        if (form.elements['email']) form.elements['email'].value = current.email || '';
        if (form.elements['tier']) form.elements['tier'].value = current.tier || 'Bronze (free)';
        if (notice) {
          notice.classList.remove('is-hidden');
          notice.innerHTML = `<strong>Logged in as ${snEscape(current.name)}.</strong><br />Your name, phone, email and membership tier have been auto-filled from your demo account.`;
        }
      } else if (current && current.role === 'admin') {
        if (notice) {
          notice.classList.remove('is-hidden');
          notice.innerHTML = '<strong>Admin account detected.</strong><br />Customer details are not auto-filled for admin accounts.';
        }
      }
    };

    fillUserDetails();

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      const conflictBox = document.getElementById('bookingConflictNotice');
      if (conflictBox) { conflictBox.classList.add('is-hidden'); conflictBox.innerHTML = ''; }
      try {
        const data = Object.fromEntries(new FormData(form));
        const res = await snApi('/api/bookings', {
          method: 'POST',
          body: JSON.stringify(data)
        });
        if (res && res.conflict && conflictBox) {
          const list = (res.conflictWith || []).map(c =>
            `<li>${snEscape(c.time)} · ${snEscape(c.hours)} (${snEscape(c.status)})</li>`
          ).join('');
          conflictBox.classList.remove('is-hidden');
          conflictBox.innerHTML = `
            <strong><i class="fa-solid fa-triangle-exclamation"></i> Time-slot conflict detected</strong>
            ${snEscape(res.warning || '')}
            ${list ? `<ul style="margin:8px 0 0 18px;">${list}</ul>` : ''}
          `;
        }
        if (msg) {
          msg.textContent = res && res.conflict
            ? '✓ BOOKING SAVED AS PENDING. Admin will confirm a final time slot.'
            : '✓ BOOKING SAVED. Admin can now view and confirm it from the dashboard on this browser.';
          msg.classList.add('show');
        }
        form.reset();
        fillUserDetails();
      } catch (err) {
        if (msg) {
          msg.textContent = err.message;
          msg.classList.add('show');
        }
      }
    });
  };

  /* =========================
     ADMIN CONFLICT PANEL
  ========================= */

  const snRenderConflictPanel = async () => {
    const wrap = document.getElementById('adminConflictPanel');
    if (!wrap) return;
    let groups = [];
    try {
      const data = await snApi('/api/bookings/conflicts');
      groups = data.groups || [];
    } catch { groups = []; }

    if (!groups.length) {
      wrap.classList.add('is-hidden');
      wrap.innerHTML = '';
      return;
    }
    wrap.classList.remove('is-hidden');
    wrap.innerHTML = `
      <div class="conflict-panel-head">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <h4>${groups.length} booking conflict${groups.length > 1 ? 's' : ''} detected · ${groups.reduce((s, g) => s + g.bookings.length, 0)} overlapping booking(s)</h4>
      </div>
      ${groups.map(g => `
        <div class="conflict-group" data-testid="conflict-group-${snEscape(g.date)}">
          <div class="conflict-group-head"><i class="fa-solid fa-calendar-xmark"></i> ${snEscape(g.date)} · ${snEscape(g.console)}</div>
          ${g.bookings.map(b => `
            <div class="conflict-row">
              <span><strong>${snEscape(b.time)}</strong> · ${snEscape(b.hours)} · <strong>${snEscape(b.name)}</strong> <span>(${snEscape(b.phone)})</span></span>
              ${snStatusTag(b.status)}
            </div>
          `).join('')}
        </div>
      `).join('')}
    `;
  };

  /* =========================
     BOOKING CALENDAR (ADMIN)
  ========================= */

  const snBookingCalendar = (() => {
    let viewDate = new Date(); // first day of currently viewed month
    let selectedDate = null;
    let cachedBookings = [];

    const monthLabel = (d) => d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const ymKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const ymdKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    const fetchMonth = async () => {
      try {
        const data = await snApi(`/api/bookings/calendar?month=${ymKey(viewDate)}`);
        cachedBookings = data.bookings || [];
      } catch (err) {
        cachedBookings = [];
        snSetMessage(err.message, 'error');
      }
    };

    const groupByDate = () => {
      const map = {};
      cachedBookings.forEach(b => {
        if (!map[b.date]) map[b.date] = [];
        map[b.date].push(b);
      });
      return map;
    };

    const renderDayDetail = (dateStr, items) => {
      const wrap = document.getElementById('calDayDetail');
      if (!wrap) return;
      if (!items || !items.length) {
        wrap.classList.add('is-hidden');
        wrap.innerHTML = '';
        return;
      }
      wrap.classList.remove('is-hidden');
      const sorted = [...items].sort((a, b) => String(a.time).localeCompare(String(b.time)));
      const dateDisplay = new Date(dateStr + 'T00:00:00').toLocaleDateString('en-MY', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      wrap.innerHTML = `
        <h4><i class="fa-solid fa-calendar-day"></i> ${snEscape(dateDisplay)} · ${items.length} booking(s)</h4>
        ${sorted.map(b => {
          const isConflict = (b.conflictCount && b.conflictCount > 0);
          return `
          <div class="cal-slot ${isConflict ? 'is-conflict' : ''}">
            <div class="cal-slot-time">${snEscape(b.time)}</div>
            <div class="cal-slot-info">
              <strong>${snEscape(b.name)}</strong> · ${snEscape(b.phone)}<br />
              <span>${snEscape(b.console)} · ${snEscape(b.hours)} · ${snEscape(b.players)} player(s)</span>
              ${b.notes ? `<span style="color:var(--cyan);">Note: ${snEscape(b.notes)}</span>` : ''}
              ${isConflict ? `<span style="color:#fca5a5;"><i class="fa-solid fa-triangle-exclamation"></i> Overlaps with ${b.conflictCount} other booking(s) on this console.</span>` : ''}
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">
              ${snStatusTag(b.status)}${isConflict ? ' <span class="tag warn"><i class="fa-solid fa-triangle-exclamation"></i>CONFLICT</span>' : ''}
              <div class="mini-action-row">
                <button type="button" class="mini-btn" data-booking-action="Confirmed" data-booking-id="${snEscape(b.id)}">Confirm</button>
                <button type="button" class="mini-btn" data-booking-action="Pending" data-booking-id="${snEscape(b.id)}">Pending</button>
                <button type="button" class="mini-btn" data-booking-action="Cancelled" data-booking-id="${snEscape(b.id)}">Cancel</button>
              </div>
            </div>
          </div>
        `;}).join('')}
      `;
    };

    const renderGrid = () => {
      const grid = document.getElementById('calGrid');
      const label = document.getElementById('calLabel');
      if (!grid || !label) return;

      label.textContent = monthLabel(viewDate);

      // Keep the 7 weekday header cells, rebuild day cells
      grid.querySelectorAll('.cal-cell').forEach(el => el.remove());

      const year = viewDate.getFullYear();
      const month = viewDate.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const startWeekday = firstDay.getDay(); // 0 = Sun
      const daysInMonth = lastDay.getDate();
      const today = new Date();
      const todayYmd = ymdKey(today);
      const grouped = groupByDate();

      // Leading empty cells
      for (let i = 0; i < startWeekday; i++) {
        const empty = document.createElement('div');
        empty.className = 'cal-cell is-empty';
        grid.appendChild(empty);
      }
      // Day cells
      for (let day = 1; day <= daysInMonth; day++) {
        const cellDate = new Date(year, month, day);
        const ymd = ymdKey(cellDate);
        const items = grouped[ymd] || [];
        const confirmed = items.filter(b => b.status === 'Confirmed').length;
        const pending = items.filter(b => b.status === 'Pending').length;
        const cancelled = items.filter(b => b.status === 'Cancelled').length;
        const hasConflict = items.some(b => b.conflictCount && b.conflictCount > 0);

        const cell = document.createElement('div');
        cell.className = 'cal-cell';
        if (ymd === todayYmd) cell.classList.add('is-today');
        if (ymd === selectedDate) cell.classList.add('is-selected');
        if (hasConflict) cell.classList.add('has-conflict');
        cell.dataset.date = ymd;
        cell.setAttribute('data-testid', `calendar-cell-${ymd}`);
        cell.innerHTML = `
          ${hasConflict ? '<i class="fa-solid fa-triangle-exclamation cal-conflict-mark" title="Conflict on this day"></i>' : ''}
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <span class="cal-day-num">${day}</span>
            <span class="cal-count">${items.length ? items.length + ' booking' + (items.length > 1 ? 's' : '') : ''}</span>
          </div>
          <div class="cal-bars">
            <span class="cal-bar ${confirmed ? 'has-confirmed' : ''}" title="${confirmed} confirmed"></span>
            <span class="cal-bar ${pending ? 'has-pending' : ''}" title="${pending} pending"></span>
            <span class="cal-bar ${cancelled ? 'has-cancelled' : ''}" title="${cancelled} cancelled"></span>
          </div>
        `;
        cell.addEventListener('click', () => {
          selectedDate = ymd;
          document.querySelectorAll('.cal-cell.is-selected').forEach(el => el.classList.remove('is-selected'));
          cell.classList.add('is-selected');
          renderDayDetail(ymd, grouped[ymd] || []);
        });
        grid.appendChild(cell);
      }

      // Auto-render detail for currently selected date if it's in this month
      if (selectedDate && selectedDate.startsWith(ymKey(viewDate))) {
        renderDayDetail(selectedDate, grouped[selectedDate] || []);
      } else {
        const detail = document.getElementById('calDayDetail');
        if (detail) { detail.classList.add('is-hidden'); detail.innerHTML = ''; }
      }
    };

    const refresh = async () => {
      await fetchMonth();
      renderGrid();
    };

    const init = () => {
      const prev = document.getElementById('calPrev');
      const next = document.getElementById('calNext');
      const today = document.getElementById('calToday');
      if (!prev || !next) return;
      prev.addEventListener('click', () => { viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1); refresh(); });
      next.addEventListener('click', () => { viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1); refresh(); });
      today.addEventListener('click', () => {
        viewDate = new Date();
        selectedDate = ymdKey(viewDate);
        refresh();
      });
    };

    return { init, refresh };
  })();

  /* =========================
     CONTACT FORM
  ========================= */

  const snSetupContactForm = () => {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      try {
        const data = Object.fromEntries(new FormData(form));
        await snApi('/api/contact', {
          method: 'POST',
          body: JSON.stringify(data)
        });
        form.reset();
        if (msg) {
          msg.textContent = '✓ TRANSMISSION RECEIVED. Message saved for the admin dashboard demo.';
          msg.classList.add('show');
        }
      } catch (err) {
        if (msg) { msg.textContent = '⚠ ' + err.message; msg.classList.add('show'); }
      }
    });
  };

  /* =========================
     TOURNAMENT FORM
  ========================= */

  const snSetupTournamentForm = () => {
    const form = document.getElementById('tournamentForm');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      try {
        const data = Object.fromEntries(new FormData(form));
        await snApi('/api/tournaments/register', {
          method: 'POST',
          body: JSON.stringify(data)
        });
        form.reset();
        if (msg) { msg.textContent = '✓ REGISTRATION SAVED. Admin will confirm your bracket position by email + SMS.'; msg.classList.add('show'); }
      } catch (err) {
        if (msg) { msg.textContent = '⚠ ' + err.message; msg.classList.add('show'); }
      }
    });
  };

  /* =========================
     PHOTO TOUR SLIDER
  ========================= */

  const snSetupPhotoTourSlider = () => {
    const slider = document.getElementById('photoTourSlider');
    if (!slider) return;

    const slides = Array.from(slider.querySelectorAll('.photo-slide'));
    const dots = Array.from(document.querySelectorAll('[data-photo-dot]'));
    const prevBtn = slider.querySelector('.slider-prev');
    const nextBtn = slider.querySelector('.slider-next');
    const slideDuration = 4000;
    let currentSlide = 0;
    let autoSlide = null;

    const showSlide = (index) => {
      if (!slides.length) return;
      currentSlide = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
      });

      dots.forEach((dot, i) => {
        const isActive = i === currentSlide;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    };

    const stopAutoSlide = () => {
      if (autoSlide) clearInterval(autoSlide);
    };

    const startAutoSlide = () => {
      stopAutoSlide();
      autoSlide = setInterval(() => showSlide(currentSlide + 1), slideDuration);
    };

    const moveSlide = (direction) => {
      showSlide(currentSlide + direction);
      startAutoSlide();
    };

    if (prevBtn) prevBtn.addEventListener('click', () => moveSlide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => moveSlide(1));

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        showSlide(Number(dot.dataset.photoDot));
        startAutoSlide();
      });
    });

    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);

    showSlide(0);
    startAutoSlide();
  };

  /* =========================
     BACK TO TOP BUTTON
  ========================= */

  const snSetupBackToTop = () => {
    if (document.querySelector('.back-to-top')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<i class="fa-solid fa-chevron-up" aria-hidden="true"></i><span>TOP</span>';
    document.body.appendChild(btn);

    const toggle = () => {
      btn.classList.toggle('is-visible', window.scrollY > 420);
    };

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  };

  snSetupDashboardAuth();
  snSetupBookingAutofill();
  snSetupContactForm();
  snSetupTournamentForm();
  snSetupPhotoTourSlider();
  snSetupBackToTop();

})();
