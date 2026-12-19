const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  siteNav.classList.remove('open');
  document.body.classList.remove('menu-open');
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  siteNav.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

siteNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const lightboxArt = lightbox.querySelector('.lightbox-art');
  const lightboxCaption = lightbox.querySelector('p');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const art = item.querySelector('.gallery-art');
      lightboxArt.className = `lightbox-art ${art.className.replace('gallery-art ', '')}`;
      lightboxCaption.textContent = item.dataset.caption;
      lightbox.showModal();
    });
  });

  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

const whatsappInquiry = document.querySelector('#whatsapp-inquiry');
if (whatsappInquiry) {
  whatsappInquiry.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(whatsappInquiry);
    const description = String(data.get('description') || '').trim();
    const message = [
      'Hello Shadec Advertising, I would like to make an inquiry.',
      '',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Service: ${data.get('service')}`,
      ...(description ? [`Description: ${description}`] : [])
    ].join('\n');

    window.open(`https://wa.me/94772229802?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}
