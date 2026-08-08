const reveals = document.querySelectorAll('.reveal');
const drawers = document.querySelectorAll('.drawer');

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
