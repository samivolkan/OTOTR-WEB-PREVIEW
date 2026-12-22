(() => {
  const nav = document.querySelector('.corp-jump');
  if (!nav) return;
  const top = [...nav.querySelectorAll('a[href^="#"]')];
  const side = [...document.querySelectorAll('.corp-side a[href^="#"]')];
  const all = side.length ? side : top;
  const targets = all.map(link => document.getElementById(link.hash.slice(1)));
  const marker = document.createElement('span');
  marker.className = 'corp-jump-marker';
  marker.setAttribute('aria-hidden', 'true');
  nav.prepend(marker);
  let current = 0, topIndex = 0, hovering = false, pending = false, timer;
  function move(index) {
    const link = top[index];
    if (!link) return;
    marker.style.width = link.offsetWidth + 'px';
    marker.style.transform = 'translateX(' + link.offsetLeft + 'px)';
  }
  function select(index) {
    if (index < 0 || index >= all.length) return;
    current = index;
    const target = targets[index];
    topIndex = 0;
    top.forEach((link, i) => {
      const section = document.getElementById(link.hash.slice(1));
      if (section && target && (section === target || section.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)) topIndex = i;
    });
    all.forEach((link, i) => i === index ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
    top.forEach((link, i) => i === topIndex ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
    if (!hovering) move(topIndex);
  }
  function update() {
    pending = false;
    if (timer) return;
    const threshold = nav.getBoundingClientRect().bottom + 38;
    let index = 0, lastTop = -Infinity;
    targets.forEach((section, i) => {
      if (!section) return;
      const y = section.getBoundingClientRect().top;
      if (y > threshold) return;
      if (Math.abs(y - lastTop) <= 4) {
        if (i === current) index = i;
      } else {
        index = i;
        lastTop = y;
      }
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
      const last = targets[targets.length - 1];
      if (last && last.getBoundingClientRect().top < window.innerHeight) index = targets.length - 1;
    }
    select(index);
  }
  [...new Set([...top, ...side])].forEach(link => {
    link.addEventListener('click', () => {
      const index = all.findIndex(item => item.hash === link.hash);
      if (index < 0) return;
      clearTimeout(timer);
      select(index);
      timer = setTimeout(() => { timer = null; update(); }, 900);
    });
  });
  top.forEach((link, i) => {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') { hovering = true; move(i); }
    });
    link.addEventListener('focus', () => move(i));
    link.addEventListener('blur', () => { if (!hovering) move(topIndex); });
  });
  nav.addEventListener('pointerleave', () => { hovering = false; move(topIndex); });
  window.addEventListener('scroll', () => {
    if (!pending) { pending = true; requestAnimationFrame(update); }
  }, {passive:true});
  window.addEventListener('resize', () => move(topIndex));
  window.addEventListener('hashchange', () => {
    const index = all.findIndex(link => link.hash === location.hash);
    if (index >= 0) select(index);
  });
  select(Math.max(0, all.findIndex(link => link.hash === location.hash)));
  requestAnimationFrame(update);
})();
