/**
 * ============================================
 * MAIN.JS - Archivo principal
 * Invitación de Boda - Edwin & Vasti
 * ============================================
 */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // ============================================
  // 1. CONFIGURACIÓN INICIAL
  // ============================================

  // Datos del evento (actualizados con la información real)
  const CONFIG = {
    weddingDate: "2026-12-21T17:00:00-04:00",
    couple: {
      groom: "Edwin Huanca Colque",
      bride: "Vasti Calle Huarachi",
    },
    ceremony: {
      time: "17:00",
      place: "Iglesia Nueva Jerusalén",
    },
    reception: {
      time: "19:00",
      place: "Patrimonio - Cristo de la Concordia",
    },
    verse: "Cantares 4:9",
    song: {
      title: "Vamos Bien",
      artist: "Majo y Dan",
    },
  };

  console.log("📌 BIENVENIDOS A LA BODA DE EDWIN & VASTI");
  console.log(`📅 Fecha: ${CONFIG.weddingDate}`);
  console.log(`🎵 Canción: ${CONFIG.song.title} - ${CONFIG.song.artist}`);
  console.log("✨ Que Dios bendiga este hermoso amor 💛");

  // ============================================
  // 2. SCROLL REVEAL (Animaciones al hacer scroll)
  // ============================================

  function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");

    if (revealElements.length === 0) return;

    const observerOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Opcional: dejar de observar después de que aparezca
          // observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(function (el) {
      observer.observe(el);
    });

    // Si algunos elementos ya están visibles al cargar
    setTimeout(function () {
      revealElements.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          el.classList.add("visible");
        }
      });
    }, 100);
  }

  // ============================================
  // 3. NAVEGACIÓN SUAVE
  // ============================================

  function initSmoothScroll() {
    const links = document.querySelectorAll("a[data-scroll]");

    links.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        if (targetId && targetId !== "#") {
          const target = document.querySelector(targetId);
          if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition =
              elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth",
            });
          }
        }
      });
    });
  }

  // ============================================
  // 4. PARTÍCULAS DORADAS
  // ============================================

  function initParticles() {
    const container = document.getElementById("particles");
    if (!container) return;

    const particleCount = window.innerWidth < 768 ? 15 : 30;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";

      const size = Math.random() * 6 + 3;
      const duration = Math.random() * 20 + 15;
      const delay = Math.random() * 20;
      const left = Math.random() * 100;

      particle.style.width = size + "px";
      particle.style.height = size + "px";
      particle.style.left = left + "%";
      particle.style.animationDuration = duration + "s";
      particle.style.animationDelay = delay + "s";
      particle.style.opacity = Math.random() * 0.5 + 0.2;

      container.appendChild(particle);
    }
  }

  // ============================================
  // 5. HEADER SCROLL EFFECT (para futura implementación)
  // ============================================

  function initHeaderScroll() {
    const header = document.querySelector(".header");
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener(
      "scroll",
      function () {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
        lastScroll = currentScroll;
      },
      { passive: true },
    );
  }

  // ============================================
  // 6. PREVENIR SCROLL HORIZONTAL EN MÓVILES
  // ============================================

  function preventHorizontalScroll() {
    document.addEventListener(
      "touchmove",
      function (e) {
        const target = e.target;
        // Permitir scroll horizontal solo en el carrusel
        if (target.closest(".carousel") || target.closest(".c-track")) {
          return;
        }
        // Prevenir scroll horizontal en otros elementos
        if (e.target.closest(".music-player")) {
          return;
        }
      },
      { passive: true },
    );
  }

  // ============================================
  // 7. DETECTAR REDUCED MOTION
  // ============================================

  function checkReducedMotion() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (prefersReducedMotion.matches) {
      document.documentElement.classList.add("reduced-motion");
    }

    prefersReducedMotion.addEventListener("change", function (e) {
      if (e.matches) {
        document.documentElement.classList.add("reduced-motion");
      } else {
        document.documentElement.classList.remove("reduced-motion");
      }
    });
  }

  // ============================================
  // 8. INICIALIZAR TODO
  // ============================================

  function init() {
    initParticles();
    initScrollReveal();
    initSmoothScroll();
    initHeaderScroll();
    preventHorizontalScroll();
    checkReducedMotion();

    console.log("✅ Todas las funcionalidades inicializadas correctamente");
  }

  // Ejecutar cuando el DOM esté listo
  init();

  // ============================================
  // 9. EXPORTAR CONFIGURACIÓN (para otros scripts)
  // ============================================

  window.__CONFIG = CONFIG;
}); // Fin DOMContentLoaded
