const reveals = document.querySelectorAll('.reveal');
const drawers = document.querySelectorAll('.drawer');
const archiveLinks = document.querySelectorAll('.navigator a');

const openDrawer = (drawerId, pushHash = false) => {
  const targetDrawer = document.getElementById(drawerId);

  if (!targetDrawer) {
    return;
  }

  drawers.forEach((drawer) => {
    drawer.open = drawer === targetDrawer;
  });

  targetDrawer.classList.add('is-pulse');
  window.setTimeout(() => targetDrawer.classList.remove('is-pulse'), 220);
  targetDrawer.scrollIntoView({ behavior: 'smooth', block: 'start' });

  if (pushHash) {
    history.replaceState(null, '', `#${drawerId}`);
  }
};

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  reveals.forEach((section) => observer.observe(section));
} else {
  reveals.forEach((section) => section.classList.add('is-visible'));
}

drawers.forEach((drawer) => {
  drawer.addEventListener('toggle', () => {
    if (drawer.open) {
      drawers.forEach((otherDrawer) => {
        if (otherDrawer !== drawer) {
          otherDrawer.open = false;
        }
      });
    }
  });
});

archiveLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const drawerId = link.getAttribute('href').slice(1);
    openDrawer(drawerId, true);
    event.preventDefault();
  });
});

window.addEventListener('hashchange', () => {
  const drawerId = window.location.hash.replace('#', '');

  if (drawerId) {
    openDrawer(drawerId);
  }
});

if (window.location.hash) {
  openDrawer(window.location.hash.replace('#', ''));
}
