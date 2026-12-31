const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
  }));
}
const yearElement=document.getElementById('year');
if(yearElement) yearElement.textContent=new Date().getFullYear();

if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  }),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}else{
  document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
}

const standardCopy={
  nabh:'Build patient-centred systems, strengthen processes and prepare your organisation for NABH assessment.',
  nabl:'Strengthen laboratory quality management, technical competence and reliable testing processes for NABL readiness.',
  jci:'Align clinical and operational systems with internationally recognised quality and patient-safety practices.',

};
document.querySelectorAll('.standard-item').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.standard-item').forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  const description=document.getElementById('standard-description');
  if(description) description.textContent=standardCopy[button.dataset.standard];
}));
const enquiryForm=document.getElementById('enquiry-form');
if(enquiryForm){
  enquiryForm.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const subject=encodeURIComponent('Medicuality website enquiry — '+(data.get('service')||'Accreditation consultation'));
    const body=encodeURIComponent(`Name: ${data.get('name')}\\nEmail: ${data.get('email')}\\nOrganisation: ${data.get('organisation')}\\nPhone: ${data.get('phone')}\\nService: ${data.get('service')}\\nAccreditation focus: ${data.get('standard')}\\n\\nMessage:\\n${data.get('message')}`);
    const status=document.getElementById('form-status');
    if(status) status.textContent='Your email app should open with the enquiry details. Please review and send.';
    window.location.href=`mailto:savitha@medicuality.in?subject=${subject}&body=${body}`;
  });
}
const nabhStage=document.querySelector('.nabh-stage');if(nabhStage){const stageObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');stageObserver.unobserve(entry.target)}}),{threshold:.24});stageObserver.observe(nabhStage)}

/* Hero accreditation flip sequence */
(() => {
  const panel = document.querySelector('.hero-panel');
  if (!panel) return;
  const slides = [...panel.querySelectorAll('.credential-slide')];
  const count = panel.querySelector('.flip-count');
  const progress = panel.querySelector('.flip-progress span');
  if (!slides.length) return;
  let active = 0;
  let timer = null;
  const show = (next) => {
    active = next % slides.length;
    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === active);
      slide.classList.toggle('was-active', index !== active && index < active);
    });
    if (count) count.textContent = `${String(active + 1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    if (progress) {
      progress.style.transition = 'none';
      progress.style.width = `${((active + 1) / slides.length) * 100}%`;
      requestAnimationFrame(() => { progress.style.transition = 'width .55s ease'; });
    }
  };
  const start = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!timer) timer = window.setInterval(() => show(active + 1), 4200);
  };
  const stop = () => { if (timer) { window.clearInterval(timer); timer = null; } };
  panel.addEventListener('mouseenter', stop);
  panel.addEventListener('mouseleave', start);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  show(0);
  start();
})();


/* Count-up proof points: animate once when the metrics enter the viewport. */
(() => {
  const counters = [...document.querySelectorAll('.count-up[data-target]')];
  if (!counters.length) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const format = (value, suffix) => `${Math.round(value).toLocaleString()}${suffix || ''}`;
  const animate = (el) => {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    if (reducedMotion) {
      el.textContent = format(target, suffix);
      return;
    }
    const duration = 1900;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = format(1 + (target - 1) * eased, progress === 1 ? suffix : '');
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .45 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animate);
  }
})();


/* V16: precise section navigation for every in-page link */
(() => {
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.main-nav');
  const menuButton = document.querySelector('.menu-toggle');

  const scrollToHash = (hash, updateHistory = true) => {
    if (!hash || hash === '#') return;
    let target;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); }
    catch (_) { return; }
    if (!target) return;

    const performScroll = () => {
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerHeight - 14);
      window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (updateHistory && window.location.hash !== hash) {
        history.pushState(null, '', hash);
      }
    };

    requestAnimationFrame(() => requestAnimationFrame(performScroll));
  };

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const targetId = hash.slice(1);
    if (!document.getElementById(targetId)) return;

    event.preventDefault();
    // The existing mobile-nav handler closes the menu on the same click.
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      if (menuButton) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      }
    }
    scrollToHash(hash, true);
  });

  // Keep direct links, reloads with a hash, and browser back/forward aligned too.
  window.addEventListener('popstate', () => scrollToHash(window.location.hash, false));
  window.addEventListener('load', () => {
    if (window.location.hash) scrollToHash(window.location.hash, false);
  });
})();


/* V6 — make Back to Top reliable even when other anchor handlers are active. */
(() => {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href="#top"]');
    if (!link) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, true);
})();
