/* =========================================================
   File: animation.js
   Simple, debuggable enhancements (optional):
   - tiny hover-float on the book image
   - safe to remove if you don't want animation
   ========================================================= */

(function () {
  const book = document.querySelector('.gb-book');
  if (!book) return;

  // Hover float (desktop only)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  book.style.transition = 'transform 220ms ease';

  book.addEventListener('mouseenter', () => {
    book.style.transform = 'translateY(-6px)';
  });

  book.addEventListener('mouseleave', () => {
    book.style.transform = 'translateY(0px)';
  });
})();
