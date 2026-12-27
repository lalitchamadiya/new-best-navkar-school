import './styles.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { SCHOOL, ACADEMIC_SESSION, COPYRIGHT_YEAR } from './data/schoolData.js';

gsap.registerPlugin(ScrollTrigger);

// 1. Hydrate all dynamic content cleanly from verified school data
function renderContent() {
  // Automatically apply current academic session (e.g., 2026–27, 2027–28, ...)
  document.querySelectorAll('[data-session]').forEach((el) => {
    el.textContent = ACADEMIC_SESSION;
  });
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(COPYRIGHT_YEAR);
  });
  // Seamless doubled marquee ribbon
  const marqueeTrack = document.getElementById('marquee-track');
  const marqueeItems = [...SCHOOL.marqueeItems, ...SCHOOL.marqueeItems];
  marqueeTrack.innerHTML = marqueeItems.map((t) => `<span class="marquee-item">${t}</span>`).join('');

  // Stats strip
  document.getElementById('stats-strip').innerHTML = SCHOOL.stats
    .map(
      (s) => `
      <div class="stat-cell reveal-up">
        <div class="stat-num" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
        <div class="stat-label">${s.label}</div>
      </div>`
    )
    .join('');

  // Sticky split-screen day story
  document.getElementById('day-steps').innerHTML = SCHOOL.dayStory
    .map(
      (step, idx) => `
      <article class="day-step ${idx === 0 ? 'active' : ''}" data-day-index="${idx}">
        <span class="day-step-time">${step.time}</span>
        <h3>${step.title}</h3>
        <p>${step.desc}</p>
      </article>`
    )
    .join('');

  document.getElementById('day-images').innerHTML = SCHOOL.dayStory
    .map(
      (step, idx) =>
        `<img src="${step.image}" alt="${step.title}" class="day-img ${idx === 0 ? 'active' : ''}" style="object-position: ${step.focus};" />`
    )
    .join('');

  // Academic programs
  renderPrograms('all');

  // Facilities bento
  document.getElementById('facilities-grid').innerHTML = SCHOOL.facilities
    .map(
      (f, idx) => `
      <article class="bento-card ${f.span} reveal-up">
        <span class="bento-num">${String(idx + 1).padStart(2, '0')}</span>
        <div>
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
        </div>
      </article>`
    )
    .join('');

  // Horizontal scroll achievements
  document.getElementById('ach-track').innerHTML = SCHOOL.achievements
    .map(
      (a) => `
      <article class="ach-card">
        <span class="ach-index">${a.index}</span>
        <div>
          <span class="ach-year">${a.year}</span>
          <h3>${a.title}</h3>
          <p>${a.desc}</p>
        </div>
      </article>`
    )
    .join('');

  // Principal quote
  document.getElementById('principal-quote').textContent = `“${SCHOOL.principalQuote}”`;

  // Testimonials carousel
  setupTestimonials();

  // Admission steps
  document.getElementById('admission-steps').innerHTML = SCHOOL.admissionSteps
    .map(
      (st) => `
      <div class="step-item reveal-up">
        <div class="step-num">${st.num}</div>
        <h3>${st.title}</h3>
        <p>${st.desc}</p>
      </div>`
    )
    .join('');

  // Upcoming events — dynamically compute the next 3 occurrences from today
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const msPerDay = 86400000;

  const upcomingEvents = SCHOOL.events
    .map((ev) => {
      let nextDate = new Date(today.getFullYear(), ev.month - 1, ev.day);
      if (nextDate < today) {
        nextDate = new Date(today.getFullYear() + 1, ev.month - 1, ev.day);
      }
      const daysAway = Math.round((nextDate - today) / msPerDay);
      const countdown =
        daysAway === 0 ? 'Today' : daysAway === 1 ? 'Tomorrow' : `In ${daysAway} days`;
      return {
        ...ev,
        dayStr: String(ev.day).padStart(2, '0'),
        monthStr: MONTHS[ev.month - 1],
        year: nextDate.getFullYear(),
        daysAway,
        countdown
      };
    })
    .sort((a, b) => a.daysAway - b.daysAway)
    .slice(0, 3);

  document.getElementById('events-list').innerHTML = upcomingEvents
    .map(
      (ev) => `
      <div class="event-row">
        <div class="event-date">
          <strong>${ev.dayStr}</strong>
          <small>${ev.monthStr} ${String(ev.year).slice(-2)}</small>
        </div>
        <div class="event-info">
          <div class="event-title-line">
            <h4>${ev.title}</h4>
            <span class="event-countdown">${ev.countdown}</span>
          </div>
          <p>${ev.desc}</p>
        </div>
      </div>`
    )
    .join('');

  // FAQ accordion
  document.getElementById('faq-list').innerHTML = SCHOOL.faqs
    .map(
      (f, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button class="faq-btn" type="button" aria-expanded="${idx === 0}">
          <span>${f.q}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-body" style="${idx === 0 ? 'max-height: 240px;' : ''}">
          <p>${f.a}</p>
        </div>
      </div>`
    )
    .join('');

  // Contact links
  document.getElementById('wa-link').href = SCHOOL.whatsapp;
  document.getElementById('ig-link').href = SCHOOL.instagram;
  document.getElementById('school-map').src = SCHOOL.mapsEmbed;
  document.getElementById('maps-btn').href = SCHOOL.mapsUrl;
}

function renderPrograms(filter) {
  const grid = document.getElementById('programs-grid');
  const list = filter === 'all' ? SCHOOL.programs : SCHOOL.programs.filter((p) => p.category === filter);
  grid.innerHTML = list
    .map(
      (p) => `
      <article class="program-card">
        <div>
          <span class="program-level">${p.level}</span>
          <h3>${p.title}</h3>
          <div class="program-age">${p.age}</div>
          <p>${p.desc}</p>
        </div>
        <div class="program-foot">${p.focus}</div>
      </article>`
    )
    .join('');

  gsap.fromTo(
    grid.querySelectorAll('.program-card'),
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' }
  );
}

function setupTestimonials() {
  const quoteEl = document.getElementById('testimonial-quote');
  const nameEl = document.getElementById('testimonial-name');
  const roleEl = document.getElementById('testimonial-role');
  const dotsWrap = document.getElementById('testimonial-dots');
  let active = 0;

  dotsWrap.innerHTML = SCHOOL.testimonials
    .map((_, i) => `<button class="t-dot ${i === 0 ? 'active' : ''}" type="button" aria-label="Show testimonial ${i + 1}"></button>`)
    .join('');

  function show(index, instant = false) {
    active = index;
    const item = SCHOOL.testimonials[index];
    dotsWrap.querySelectorAll('.t-dot').forEach((d, i) => d.classList.toggle('active', i === index));

    if (instant) {
      quoteEl.textContent = `“${item.quote}”`;
      nameEl.textContent = item.name;
      roleEl.textContent = item.role;
      return;
    }

    quoteEl.classList.add('fade');
    setTimeout(() => {
      quoteEl.textContent = `“${item.quote}”`;
      nameEl.textContent = item.name;
      roleEl.textContent = item.role;
      quoteEl.classList.remove('fade');
    }, 260);
  }

  dotsWrap.querySelectorAll('.t-dot').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      show(idx);
      resetTimer();
    });
  });

  let timer = null;
  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => show((active + 1) % SCHOOL.testimonials.length), 5500);
  }

  show(0, true);
  resetTimer();
}

renderContent();

// 2. Smooth Scroll Engine (Lenis synced seamlessly with GSAP ScrollTrigger)
const lenis = new Lenis({
  lerp: 0.08,
  smoothWheel: true,
  wheelMultiplier: 0.9
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// Smooth anchor navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      closeDrawer();
      lenis.scrollTo(target, { offset: -64, duration: 1.15 });
    }
  });
});

// 3. Scroll Progress Hairline & Sticky Header State
const progressBar = document.getElementById('scroll-progress');
const header = document.getElementById('site-header');

lenis.on('scroll', ({ progress, scroll }) => {
  progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
  header.classList.toggle('scrolled', scroll > 60);
});

// 4. Master GSAP Scroll-Driven Choreography
function initAnimations() {
  // Subtle hero entry stagger after preloader lifts
  gsap.from('.hero-reveal', {
    y: 34,
    opacity: 0,
    duration: 1.0,
    stagger: 0.11,
    ease: 'power3.out',
    delay: 0.55
  });

  // Hero background smooth scroll parallax & zoom-out
  gsap.to('.hero-img', {
    scale: 1.0,
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  // Scroll-scrubbed clip-path mask reveals
  document.querySelectorAll('.reveal-mask').forEach((mask) => {
    gsap.fromTo(
      mask,
      { clipPath: 'inset(12% 0% 0% 0% round 18px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 18px)',
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: mask,
          start: 'top 84%',
          once: true
        }
      }
    );
  });

  // Smooth image parallax inside masked frames
  document.querySelectorAll('.parallax-img, .parallax-img-soft').forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -9 },
      {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  });

  // Crisp staggered section reveals (grouped so bento rows stay level)
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true
      }
    });
  });

  // Roll-up stat counters
  const statsStrip = document.getElementById('stats-strip');
  let counted = false;
  ScrollTrigger.create({
    trigger: statsStrip,
    start: 'top 82%',
    once: true,
    onEnter: () => {
      if (counted) return;
      counted = true;
      statsStrip.querySelectorAll('.stat-num').forEach((el) => {
        const target = Number(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(counter.val) + suffix;
          }
        });
      });
    }
  });

  // Sticky split-screen cross-fade triggers for "A Day at Navkar"
  const daySteps = document.querySelectorAll('.day-step');
  const dayImgs = document.querySelectorAll('.day-img');
  const badgeTime = document.getElementById('day-badge-time');
  const badgeTag = document.getElementById('day-badge-tag');

  function activateDay(idx) {
    daySteps.forEach((s, i) => s.classList.toggle('active', i === idx));
    dayImgs.forEach((im, i) => im.classList.toggle('active', i === idx));
    badgeTime.textContent = SCHOOL.dayStory[idx].time;
    badgeTag.textContent = SCHOOL.dayStory[idx].tag;
  }

  daySteps.forEach((step, idx) => {
    step.addEventListener('click', () => activateDay(idx));
    ScrollTrigger.create({
      trigger: step,
      start: 'top 58%',
      end: 'bottom 42%',
      onEnter: () => activateDay(idx),
      onEnterBack: () => activateDay(idx)
    });
  });

  // Pinned Horizontal Achievements Scroll (desktop, tablet & mobile!)
  const track = document.getElementById('ach-track');
  const wrap = document.querySelector('.ach-track-wrap');
  const getScrollAmount = () => {
    const pad = parseFloat(getComputedStyle(wrap).paddingLeft) || 24;
    return Math.max(0, track.scrollWidth - wrap.clientWidth + pad * 2);
  };

  gsap.to(track, {
    x: () => -getScrollAmount(),
    ease: 'none',
    scrollTrigger: {
      trigger: '.achievements-section',
      start: 'top top',
      end: () => `+=${Math.max(400, getScrollAmount())}`,
      pin: '.ach-pin-container',
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true
    }
  });

  // Scroll-drawn timeline line for Admissions steps
  gsap.to('#steps-fill', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: '.steps-row',
      start: 'top 78%',
      end: 'bottom 48%',
      scrub: true
    }
  });
}

// 5. Interactive Controls (Filters, FAQ, Mobile Drawer, Inquiry Modal)
document.querySelectorAll('.filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderPrograms(tab.dataset.filter);
    ScrollTrigger.refresh();
  });
});

document.querySelectorAll('.faq-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach((el) => {
      el.classList.remove('open');
      el.querySelector('.faq-btn').setAttribute('aria-expanded', 'false');
      el.querySelector('.faq-body').style.maxHeight = '0';
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      const body = item.querySelector('.faq-body');
      body.style.maxHeight = `${body.scrollHeight}px`;
    }
  });
});

// Mobile Drawer
const drawer = document.getElementById('mobile-drawer');
const menuBtn = document.getElementById('menu-toggle');
function closeDrawer() {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  menuBtn.setAttribute('aria-expanded', 'false');
  lenis.start();
}
menuBtn.addEventListener('click', () => {
  const open = !drawer.classList.contains('open');
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  menuBtn.setAttribute('aria-expanded', String(open));
  if (open) lenis.stop();
  else lenis.start();
});

// Admission Inquiry Modal
const modal = document.getElementById('admission-modal');
const form = document.getElementById('admission-form');
const successBox = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

function openModal() {
  closeDrawer();
  modal.classList.add('open');
  lenis.stop();
}
function closeModal() {
  modal.classList.remove('open');
  lenis.start();
}

document.querySelectorAll('.open-admission').forEach((b) => b.addEventListener('click', openModal));
document.getElementById('modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  fetch(`https://formsubmit.co/ajax/${SCHOOL.email}`, {
    method: 'POST',
    body: new FormData(form),
    headers: { Accept: 'application/json' }
  })
    .catch(() => { })
    .finally(() => {
      form.style.display = 'none';
      successBox.classList.add('visible');
      setTimeout(() => {
        closeModal();
        form.reset();
        form.style.display = 'flex';
        successBox.classList.remove('visible');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Inquiry';
      }, 3200);
    });
});

// 6. Launch Preloader Fade & Scroll Animations (never blocks on slow iframes/fonts)
let booted = false;
function bootApp() {
  if (booted) return;
  booted = true;
  setTimeout(() => {
    const pre = document.getElementById('preloader');
    if (pre) pre.classList.add('is-done');
    initAnimations();
    ScrollTrigger.refresh();
  }, 550);
}

if (document.readyState === 'complete') {
  bootApp();
} else {
  document.addEventListener('DOMContentLoaded', bootApp, { once: true });
  window.addEventListener('load', bootApp, { once: true });
  setTimeout(bootApp, 1500);
}
