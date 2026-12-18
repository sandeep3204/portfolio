(() => {
  let observer, onScroll, onPointer, roleTimer, initialized = false;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.portfolio = {
    copyText: async text => { try { await navigator.clipboard.writeText(text); } catch { } },
    mailto: url => { window.location.href = url; },
    scrollToSection: id => { const target = document.getElementById(id); if (!target) return; const offset = document.querySelector('.site-nav')?.getBoundingClientRect().height ?? 0; const top = target.getBoundingClientRect().top + window.scrollY - offset - 18; window.history.replaceState(null, '', `#${id}`); window.scrollTo({ top: Math.max(0, top), behavior: reduce() ? 'auto' : 'smooth' }); },
    pointer: (x, y) => { document.documentElement.style.setProperty('--pointer-x', `${x}px`); document.documentElement.style.setProperty('--pointer-y', `${y}px`); },
    init: () => {
      if (initialized) return; initialized = true;
      const sections = [...document.querySelectorAll('main > section[id]')], links = [...document.querySelectorAll('.nav-links a')];
      const activate = id => links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
      observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); activate(entry.target.id); } }), { threshold: .16 });
      sections.forEach(section => observer.observe(section));
      onScroll = () => { const max = document.documentElement.scrollHeight - innerHeight; document.documentElement.style.setProperty('--scroll-progress', `${max ? scrollY / max * 100 : 0}%`); document.querySelector('.site-nav')?.classList.toggle('scrolled', scrollY > 24); };
      addEventListener('scroll', onScroll, { passive: true }); onScroll();
      document.querySelectorAll('.magnetic').forEach(button => button.addEventListener('pointermove', e => { if (!reduce() && innerWidth > 900) { const r = button.getBoundingClientRect(); button.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.12}px)`; } }));
      document.querySelectorAll('.magnetic').forEach(button => button.addEventListener('pointerleave', () => button.style.transform = ''));
      onPointer = e => { if (!reduce()) document.documentElement.style.setProperty('--spotlight', `${e.clientX}px ${e.clientY}px`); }; addEventListener('pointermove', onPointer, { passive: true });
      const roles = ['.NET Full Stack Developer','Blazor Developer','Backend Developer','Software Engineer'], role = document.querySelector('.role-rotator'); let index = 0;
      if (role && !reduce()) roleTimer = setInterval(() => { role.classList.add('role-out'); setTimeout(() => { index = (index + 1) % roles.length; role.textContent = roles[index]; role.classList.remove('role-out'); }, 220); }, 2600);
      if (!reduce()) document.querySelectorAll('.glass').forEach(card => card.addEventListener('pointermove', e => { if (innerWidth > 900) { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', `${e.clientX-r.left}px`); card.style.setProperty('--my', `${e.clientY-r.top}px`); } }));
    },
    dispose: () => { observer?.disconnect(); if (onScroll) removeEventListener('scroll', onScroll); if (onPointer) removeEventListener('pointermove', onPointer); if (roleTimer) clearInterval(roleTimer); initialized = false; }
  };
})();
