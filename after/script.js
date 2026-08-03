/**
 * Mobile navigation toggle.
 * Uses a real <button> with aria-expanded / aria-controls so state is
 * announced to assistive tech, and is operable with click, Enter, and Space
 * without any extra key handling (native button behavior).
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');

  if (!toggle || !nav) {
    console.warn('Nav toggle: expected elements not found, menu will remain static.');
    return;
  }

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the menu with Escape when it's open, and return focus to the toggle
  // so keyboard users aren't left stranded inside a hidden menu.
  nav.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
});
