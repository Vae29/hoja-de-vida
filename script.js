/**
 * script.js – Hoja de vida Valery Salinas Valencia
 * Funcionalidades:
 *  1. Fade-in al scroll (IntersectionObserver)
 *  2. Animación de barras de habilidades
 *  3. Menú hamburguesa en móvil
 *  4. NavLink activo según sección visible
 *  5. Año dinámico en footer (opcional)
 */

// ── Esperar a que el DOM esté listo ─────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------
     1. FADE-IN CON IntersectionObserver
     Cada elemento con clase .fade-in se revela suavemente
     al entrar en el viewport.
  ------------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target); // solo una vez
        }
      });
    },
    { threshold: 0.12 }  // 12% visible antes de disparar
  );

  fadeEls.forEach((el) => fadeObserver.observe(el));


  /* -------------------------------------------------------
     2. ANIMACIÓN DE BARRAS DE HABILIDADES
     Las barras (.skill-fill) tienen un data-width que
     indica el porcentaje. Se animan cuando entran en vista.
  ------------------------------------------------------- */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const width  = target.getAttribute('data-width') || '70';
          // Pequeño delay para que la animación sea perceptible
          setTimeout(() => {
            target.style.width = width + '%';
          }, 150);
          skillObserver.unobserve(target);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillFills.forEach((fill) => skillObserver.observe(fill));


  /* -------------------------------------------------------
     3. MENÚ HAMBURGUESA (solo móvil)
     Abre y cierra el sidebar. Crea un overlay oscuro.
  ------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const sidebar    = document.getElementById('sidebar');

  // Crear overlay dinámicamente
  const overlay = document.createElement('div');
  overlay.classList.add('sidebar-overlay');
  document.body.appendChild(overlay);

  const openMenu = () => {
    sidebar.classList.add('open');
    menuToggle.classList.add('open');
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden'; // evitar scroll fondo
  };

  const closeMenu = () => {
    sidebar.classList.remove('open');
    menuToggle.classList.remove('open');
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
  };

  menuToggle.addEventListener('click', () => {
    sidebar.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Cerrar al hacer clic en el overlay
  overlay.addEventListener('click', closeMenu);

  // Cerrar al hacer clic en un enlace de nav (móvil)
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 860) closeMenu();
    });
  });


  /* -------------------------------------------------------
     4. NAVEGACIÓN ACTIVA SEGÚN SECCIÓN VISIBLE
     Resalta el nav-link correspondiente a la sección
     que el usuario está leyendo.
  ------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Quitar clase activa de todos
          navLinks.forEach((l) => l.classList.remove('active'));
          // Añadir al link correspondiente
          const activeLink = document.querySelector(
            `.nav-link[href="#${entry.target.id}"]`
          );
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }  // activa cuando la sección está centrada
  );

  sections.forEach((s) => navObserver.observe(s));


  /* -------------------------------------------------------
     5. SMOOTH SCROLL para navegación interna
     (Ya activado por CSS scroll-behavior:smooth, pero
     aquí hacemos pequeños offsets para compensar el header
     en móvil si fuera necesario.)
  ------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const target   = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* -------------------------------------------------------
     EXTRA: Efecto de entrada en el hero al cargar la página
  ------------------------------------------------------- */
  const heroEl = document.querySelector('.hero');
  if (heroEl) {
    // La sección hero no usa .fade-in (está arriba del fold),
    // pero le damos un pequeño fade al cargar
    heroEl.style.opacity = '0';
    heroEl.style.transform = 'translateY(16px)';
    heroEl.style.transition = 'opacity .8s ease, transform .8s ease';
    requestAnimationFrame(() => {
      setTimeout(() => {
        heroEl.style.opacity = '1';
        heroEl.style.transform = 'translateY(0)';
      }, 100);
    });
  }

}); // fin DOMContentLoaded
