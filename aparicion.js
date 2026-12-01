// Las ilustraciones siguen siendo visibles si el navegador carece de observador.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observador = new IntersectionObserver(entradas => {
    for (const entrada of entradas) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('aparece');
        observador.unobserve(entrada.target);
      }
    }
  }, { threshold: 0.18 });
  document.querySelectorAll('.esquema').forEach(imagen => observador.observe(imagen));
}
