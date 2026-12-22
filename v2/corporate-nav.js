(() => {
  const nav = document.querySelector('.corp-jump');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sideLinks = [...document.querySelectorAll('.corp-side a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let active = 0;
  let hovering = false;
  const marker = document.createElement('span');
  marker.className = 'corp-jump-marker';
  marker.setAttribute('aria-hidden', 'true');
  nav.prepend(marker);
  function move(index) {
    const link = links[index];
    if (!link) return;
    marker.style.width = link.offsetWidth + 'px';
    marker.style.transform = 'translateX(' + link.offsetLeft + 'px)';
  }
  function select(index) {
    if (index < 0) return;
    active = index;
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    sideLinks.forEach(link => {
      if (link.hash === links[index]?.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    if (!hovering) move(active);
  }
  links.forEach((link, i) => {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      hovering = true; move(i);
    });
    link.addEventListener('click', () => { select(i); move(i); });
    link.addEventListener('focus', () => move(i));
    link.addEventListener('blur', () => { if (!hovering) move(active); });
  });
  sideLinks.forEach(link => link.addEventListener('click', () => {
    const index = links.findIndex(item => item.hash === link.hash);
    select(index);
    move(index);
  }));
  nav.addEventListener('pointerleave', () => { hovering = false; move(active); });
  let pending = false;
  function update() {
    pending = false;
    const threshold = nav.getBoundingClientRect().bottom + 36;
    const visible = sections.map((section, i) => ({section, i}))
      .filter(item => item.section && item.section.getBoundingClientRect().top <= threshold)
      .sort((a, b) => a.section.offsetTop - b.section.offsetTop);
    select(visible.length ? visible[visible.length - 1].i : 0);
  }
  window.addEventListener('scroll', () => {
    if (!pending) { pending = true; requestAnimationFrame(update); }
  }, {passive: true});
  window.addEventListener('resize', () => move(active));
  select(Math.max(0, links.findIndex(link => link.hash === location.hash)));
})();
