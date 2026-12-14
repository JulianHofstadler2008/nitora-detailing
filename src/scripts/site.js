// Intentionally framework-free interactions: fast, accessible and Astro-friendly.
document.documentElement.classList.add('js');

function ready() {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('#siteHeader');
  const progress = document.querySelector('#scrollProgress');
  let ticking = false;
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0}%`;
    header?.classList.toggle('is-scrolled', scrollY > 36);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; } }, { passive: true });
  updateScroll();

  // Mobile menu: traps focus in menu while open; Escape closes it.
  const toggle = document.querySelector('#menuToggle');
  const nav = document.querySelector('#mobileNav');
  const setMenu = (open) => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    nav.classList.toggle('is-visible', open);
    nav.inert = !open;
    header?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) nav.querySelector('a')?.focus(); else toggle.focus();
  };
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  matchMedia('(min-width: 900px)').addEventListener('change', (event) => { if (event.matches && toggle?.getAttribute('aria-expanded') === 'true') setMenu(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') setMenu(false);
    if (e.key !== 'Tab' || toggle?.getAttribute('aria-expanded') !== 'true') return;
    const links = [...nav.querySelectorAll('a')];
    const focusables = [toggle, ...links];
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Hero paint reveal: follows pointer, harmless stationary glow on touch screens.
  const hero = document.querySelector('#heroVisual');
  if (hero && !reduceMotion && matchMedia('(pointer:fine)').matches) {
    let frame = 0;
    hero.parentElement?.addEventListener('pointermove', (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty('--px', `${e.clientX - rect.left}px`);
        hero.style.setProperty('--py', `${e.clientY - rect.top}px`);
        frame = 0;
      });
    }, { passive: true });
  }

  // Progressive reveals, with fallback for browsers without IntersectionObserver.
  const reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('in-view'));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(el => observer.observe(el));
  }

  // Before/after: input[type=range] is keyboard and touch accessible.
  const range = document.querySelector('#comparisonRange');
  const comparison = document.querySelector('#comparison');
  range?.addEventListener('input', () => comparison?.style.setProperty('--split', `${range.value}%`));

  // Service dialogs and image lightbox are native <dialog> (focus management included).
  const dialog = document.querySelector('#serviceDialog');
  document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
    const item = (window.nitoraServices || []).find(s => s.index === button.dataset.service);
    if (!item || !dialog) return;
    dialog.querySelector('#serviceDialogTag').textContent = item.tag;
    dialog.querySelector('#serviceDialogTitle').textContent = item.name;
    dialog.querySelector('#serviceDialogText').textContent = item.description;
    dialog.querySelector('#serviceDialogIndex').textContent = `${item.index} / 04`;
    dialog.showModal();
  }));
  dialog?.querySelector('#serviceDialogLink')?.addEventListener('click', () => dialog.close());

  const lightbox = document.querySelector('#lightbox');
  document.querySelectorAll('[data-lightbox]').forEach(button => button.addEventListener('click', () => {
    const img = lightbox?.querySelector('#lightboxImage');
    const caption = lightbox?.querySelector('#lightboxCaption');
    if (!img || !caption || !lightbox) return;
    img.src = button.dataset.lightbox;
    img.alt = button.querySelector('img')?.alt ?? 'Großansicht';
    caption.textContent = button.dataset.caption + ' / IMAGE REFERENCE';
    lightbox.showModal();
  }));
  document.querySelectorAll('[data-close-dialog]').forEach(button => button.addEventListener('click', () => button.closest('dialog')?.close()));
  document.querySelectorAll('dialog').forEach(item => item.addEventListener('click', e => {
    if (e.target === item) item.close();
  }));

  // Form also works without JS when deployed to Netlify. Secondary button allows local demo.
  const form = document.querySelector('#inquiryForm');
  const copy = document.querySelector('#copyInquiry');
  const status = document.querySelector('#formStatus');
  form?.addEventListener('submit', (event) => {
    if (['localhost', '127.0.0.1'].includes(location.hostname) || location.protocol === 'file:') {
      event.preventDefault();
      status.textContent = 'Lokal ist noch kein Formularserver aktiv. Nutze zum Testen „ODER TEXT KOPIEREN“ oder deploye die Seite auf Netlify.';
      status.style.color = '#c6a3ec';
    }
  });
  copy?.addEventListener('click', async () => {
    if (!form || !status) return;
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const lines = [
      'NITORA – Anfrage',
      `Name: ${fd.get('name') || ''}`,
      `E-Mail: ${fd.get('email') || ''}`,
      `Leistung: ${fd.get('leistung') || ''}`,
      `Fahrzeug: ${fd.get('fahrzeug') || '–'}`,
      `Nachricht: ${fd.get('nachricht') || '–'}`
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      status.textContent = 'Anfrage wurde in die Zwischenablage kopiert. Du kannst sie jetzt in einer Nachricht einfügen.';
      status.style.color = '#c6a3ec';
    } catch {
      const text = lines.join('\n');
      const tmp = document.createElement('textarea');
      tmp.value = text; tmp.setAttribute('readonly',''); tmp.style.position = 'fixed'; tmp.style.opacity = '0';
      document.body.appendChild(tmp); tmp.select();
      const ok = document.execCommand('copy'); tmp.remove();
      status.textContent = ok ? 'Anfrage kopiert.' : 'Kopieren nicht möglich. Bitte versuche es in einem sicheren HTTPS-Kontext.';
    }
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true }); else ready();
