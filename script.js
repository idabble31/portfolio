// Carousel: any .media.carousel with .slide children gets prev/next buttons.
document.querySelectorAll('.carousel').forEach((box) => {
  const slides = [...box.querySelectorAll('.slide')];
  if (slides.length < 2) { slides[0]?.classList.add('is-active'); return; }

  let i = 0;
  const count = document.createElement('div');
  count.className = 'carousel-count';
  const nav = document.createElement('div');
  nav.className = 'carousel-nav';
  nav.innerHTML =
    '<button type="button" aria-label="Previous media">‹</button>' +
    '<button type="button" aria-label="Next media">›</button>';
  box.append(count, nav);

  const show = (n) => {
    // Reset the iframe we leave so its video stops playing.
    const leaving = slides[i].querySelector('iframe');
    if (leaving && n !== i) leaving.src = leaving.src;
    slides[i].classList.remove('is-active');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-active');
    count.textContent = `${i + 1} / ${slides.length}`;
  };

  const [prev, next] = nav.querySelectorAll('button');
  prev.addEventListener('click', () => show(i - 1));
  next.addEventListener('click', () => show(i + 1));
  show(0);
});

document.getElementById('year').textContent = new Date().getFullYear();
