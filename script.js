// Playful wobbly lettering for big headings: wrap each letter and nudge it
document.querySelectorAll('.wobble, .wobble-h').forEach(el => {
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  [...text].forEach((ch, i) => {
    const s = document.createElement('span');
    s.setAttribute('aria-hidden', 'true');
    s.textContent = ch === ' ' ? ' ' : ch;
    const rot = (Math.sin(i * 2.3) * 5).toFixed(1);
    const dy = (Math.cos(i * 1.7) * 6).toFixed(1);
    s.style.transform = `rotate(${rot}deg) translateY(${dy}px)`;
    el.appendChild(s);
  });
});

// Fade-in on scroll
const items = document.querySelectorAll('.about-copy, .about-art, .exp, .note-card, .skills > div, .label.big');
items.forEach(e => e.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { threshold: 0.08 });
  items.forEach(e => io.observe(e));
} else items.forEach(e => e.classList.add('in'));
