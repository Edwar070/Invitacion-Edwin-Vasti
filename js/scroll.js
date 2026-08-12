/**
 * ============================================
 * SCROLL.JS - Scroll suave y navegación
 * Invitación de Boda - Edwin & Vasti
 * ============================================
 */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // ============================================
  // SCROLL SUAVE PARA ENLACES INTERNOS
  // ============================================

  function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {
      link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        // Saltar si es solo "#" o está vacío
        if (href === "#" || href === "") return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        const headerOffset = 70;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });

        // Actualizar URL sin recargar
        history.pushState(null, null, href);
      });
    });
  }

  // ============================================
  // DETECTAR SECCIÓN ACTIVA (para menú)
  // ============================================

  function initActiveSectionDetection() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav a, .nav-menu a");

    if (sections.length === 0 || navLinks.length === 0) return;

    const observerOptions = {
      threshold: 0.3,
      rootMargin: "0px 0px -100px 0px",
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + id,
            );
          });
        }
      });
    }, observerOptions);

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // ============================================
  // SCROLL INDICATOR (ocultar al hacer scroll)
  // ============================================

  function initScrollIndicator() {
    const indicator = document.querySelector(".scroll-indicator");
    if (!indicator) return;

    let isHidden = false;

    window.addEventListener(
      "scroll",
      function () {
        const scrollY = window.pageYOffset;

        if (scrollY > 100 && !isHidden) {
          indicator.style.opacity = "0";
          indicator.style.transform = "translateX(-50%) translateY(20px)";
          indicator.style.pointerEvents = "none";
          isHidden = true;
        } else if (scrollY <= 100 && isHidden) {
          indicator.style.opacity = "1";
          indicator.style.transform = "translateX(-50%) translateY(0)";
          indicator.style.pointerEvents = "all";
          isHidden = false;
        }
      },
      { passive: true },
    );
  }

  // ============================================
  // PROGRESS BAR DE SCROLL (para futura implementación)
  // ============================================

  function initScrollProgress() {
    const progressBar = document.querySelector(".scroll-progress");
    if (!progressBar) return;

    window.addEventListener(
      "scroll",
      function () {
        const scrollTop = window.pageYOffset;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = progress + "%";
      },
      { passive: true },
    );
  }

  // ============================================
  // INICIALIZAR
  // ============================================

  initSmoothScroll();
  initActiveSectionDetection();
  initScrollIndicator();
  initScrollProgress();

  console.log("🔄 Scroll y navegación inicializados");
});
