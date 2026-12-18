const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;

// Store links: filled in through data-ios and data-android in index.html.
for (const box of $$('.store')) {
  const url = box.parentElement.dataset[box.dataset.os];
  if (!url) continue;
  const link = document.createElement('a');
  link.className = 'store';
  link.href = url;
  link.append(...box.childNodes);
  link.querySelector('small').textContent = box.dataset.os === 'ios' ? 'Download on the' : 'Get it on';
  box.replaceWith(link);
  for (const b of $$('[data-get]')) b.textContent = 'Get the game';
}

// Motion: one switch for every video and animation.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const motion = $('#motion'), seen = new Set();
let still = calm.matches;
const start = v => v.play().catch(() => {});
function setStill(on) {
  still = on;
  root.classList.toggle('still', on);
  motion.setAttribute('aria-pressed', on);
  motion.setAttribute('aria-label', on ? 'Play all motion' : 'Pause all motion');
  for (const v of $$('video')) !on && seen.has(v) ? start(v) : v.pause();
}
motion.onclick = () => setStill(!still);
calm.addEventListener('change', e => setStill(e.matches));
const watcher = new IntersectionObserver(list => {
  for (const { target, isIntersecting } of list) {
    isIntersecting ? seen.add(target) : seen.delete(target);
    isIntersecting && !still ? start(target) : target.pause();
  }
}, { threshold: .25 });

addEventListener('scroll', () => $('.bar').classList.toggle('on', scrollY > innerHeight * .6), { passive: true });

// Disasters
const clip = $('#clip'), tabs = $$('.tabs button');
let tab = 0;
function show(i, play) {
  tab = i;
  const { clip: name, city, tip } = tabs[i].dataset;
  tabs.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('#clipName').textContent = tabs[i].textContent;
  $('#clipCity').textContent = city;
  $('#clipTip').textContent = tip;
  clip.poster = `media/${name}.jpg`;
  clip.src = `media/${name}.mp4`;
  if (play) start(clip);
}
tabs.forEach((b, i) => b.onclick = () => show(i, true));
clip.onended = () => { if (!still) show((tab + 1) % tabs.length, true); };
show(0, false);
$$('video').forEach(v => watcher.observe(v));
setStill(still);

// Titans
const picks = $$('.roster button'), beast = $('.beast');
picks.forEach((b, i) => b.onclick = () => {
  const d = b.dataset;
  picks.forEach(o => o.setAttribute('aria-pressed', o === b));
  $('.titans').style.setProperty('--tone', b.style.getPropertyValue('--tone'));
  $('#beast').style.backgroundImage = `url(img/art/titan-${i}.avif)`;
  $('#tName').textContent = d.name;
  $('#tTitle').textContent = d.title;
  $('#tCity').textContent = d.city;
  $('#tDanger').textContent = d.danger;
  $('#tRelic').textContent = d.relic;
  $('#tTrait').textContent = d.trait;
  $('#tGun').style.setProperty('--n', i);
  beast.classList.remove('in');
  if (!still) { void beast.offsetWidth; beast.classList.add('in'); }
});
