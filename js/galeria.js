/**
 * ============================================
 * GALERIA.JS - Carrusel y Lightbox
 * Invitación de Boda - Edwin & Vasti
 * ============================================
 */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // ============================================
  // ELEMENTOS DEL DOM
  // ============================================

  const track = document.getElementById("cTrack");
  const slides = track ? track.querySelectorAll(".c-slide") : [];
  const dotsContainer = document.getElementById("cDots");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lbImg");
  const lbClose = document.getElementById("lbClose");

  // ============================================
  // VARIABLES DE ESTADO
  // ============================================

  let currentIndex = 0;
  let totalSlides = slides.length;
  let autoPlayInterval = null;
  let isTransitioning = false;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchDiffX = 0;

  // ============================================
  // FUNCIONES DEL CARRUSEL
  // ============================================

  function goToSlide(index) {
    if (isTransitioning) return;
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;

    isTransitioning = true;
    currentIndex = index;

    // Mover el track
    track.style.transform = "translateX(-" + currentIndex * 100 + "%)";

    // Actualizar dots
    updateDots();

    // Permitir transición después de 0.6s
    setTimeout(function () {
      isTransitioning = false;
    }, 600);
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // ============================================
  // DOTS (indicadores)
  // ============================================

  function createDots() {
    if (!dotsContainer || totalSlides === 0) return;

    dotsContainer.innerHTML = "";

    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement("button");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Ir a foto " + (i + 1));
      dot.setAttribute("data-index", i);

      if (i === 0) {
        dot.classList.add("active");
        dot.setAttribute("aria-selected", "true");
      }

      dot.addEventListener("click", function () {
        goToSlide(parseInt(this.getAttribute("data-index")));
      });

      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll("button");
    dots.forEach(function (dot, i) {
      const isActive = i === currentIndex;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-selected", isActive);
    });
  }

  // ============================================
  // AUTOPLAY
  // ============================================

  function startAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(function () {
      if (!isTransitioning) {
        nextSlide();
      }
    }, 5000);
  }

  function stopAutoPlay() {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
      autoPlayInterval = null;
    }
  }

  // ============================================
  // LIGHTBOX
  // ============================================

  function openLightbox(imgSrc, altText) {
    if (!lightbox || !lightboxImg) return;

    lightboxImg.src = imgSrc;
    lightboxImg.alt = altText || "Imagen ampliada";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    stopAutoPlay();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    lightboxImg.src = "";
    startAutoPlay();
  }

  // Eventos para abrir lightbox al hacer clic en las imágenes
  function initLightboxClicks() {
    slides.forEach(function (slide) {
      const img = slide.querySelector("img");
      if (img) {
        img.addEventListener("click", function () {
          openLightbox(this.src, this.alt);
        });

        // Hacer accesible con teclado
        img.setAttribute("tabindex", "0");
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", "Ampliar imagen");

        img.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(this.src, this.alt);
          }
        });
      }
    });
  }

  // ============================================
  // EVENTOS TOUCH (para móviles)
  // ============================================

  function initTouchEvents() {
    if (!track) return;

    track.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchDiffX = 0;
        stopAutoPlay();
      },
      { passive: true },
    );

    track.addEventListener(
      "touchmove",
      function (e) {
        touchDiffX = touchStartX - e.touches[0].clientX;
        // Si es un movimiento horizontal significativo, prevenir scroll vertical
        const diffY = Math.abs(touchStartY - e.touches[0].clientY);
        if (Math.abs(touchDiffX) > diffY && Math.abs(touchDiffX) > 10) {
          e.preventDefault();
        }
      },
      { passive: false },
    );

    track.addEventListener(
      "touchend",
      function () {
        const threshold = 40;
        if (Math.abs(touchDiffX) > threshold) {
          if (touchDiffX > 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        }
        startAutoPlay();
      },
      { passive: true },
    );
  }

  // ============================================
  // EVENTOS DEL CARRUSEL
  // ============================================

  // Botones
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      stopAutoPlay();
      prevSlide();
      setTimeout(startAutoPlay, 3000);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      stopAutoPlay();
      nextSlide();
      setTimeout(startAutoPlay, 3000);
    });
  }

  // Control por teclado
  document.addEventListener("keydown", function (e) {
    // Solo si el carrusel está enfocado o visible
    const carousel = document.querySelector(".carousel");
    if (!carousel || !carousel.contains(document.activeElement)) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    }
  });

  // Pausar autoplay al hacer hover
  const carousel = document.querySelector(".carousel");
  if (carousel) {
    carousel.addEventListener("mouseenter", stopAutoPlay);
    carousel.addEventListener("mouseleave", startAutoPlay);
  }

  // ============================================
  // EVENTOS DEL LIGHTBOX
  // ============================================

  if (lbClose) {
    lbClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    // Cerrar al hacer clic en el fondo
    lightbox.addEventListener("click", function (e) {
      if (e.target === this) {
        closeLightbox();
      }
    });

    // Cerrar con tecla ESC
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  // ============================================
  // INICIALIZAR
  // ============================================

  function init() {
    if (totalSlides === 0) {
      console.warn("⚠️ No se encontraron imágenes en la galería");
      return;
    }

    createDots();
    initLightboxClicks();
    initTouchEvents();

    // Posicionar en el primer slide
    track.style.transform = "translateX(0%)";

    // Iniciar autoplay después de 3 segundos
    setTimeout(startAutoPlay, 3000);

    console.log(`🖼️ Galería inicializada con ${totalSlides} imágenes`);
  }

  init();

  // ============================================
  // EXPORTAR PARA DEBUG
  // ============================================

  window.__gallery = {
    goTo: goToSlide,
    next: nextSlide,
    prev: prevSlide,
    currentIndex: function () {
      return currentIndex;
    },
    totalSlides: totalSlides,
  };
});
