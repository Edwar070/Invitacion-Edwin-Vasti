/**
 * ============================================
 * COUNTDOWN.JS - Versión optimizada para móvil
 * Invitación de Boda - Edwin & Vasti
 * ============================================
 */

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================
  // CONFIGURACIÓN
  // ============================================
  
  const TARGET_DATE = new Date('2026-12-21T17:00:00-04:00').getTime();
  
  const daysEl = document.getElementById('cDays');
  const hoursEl = document.getElementById('cHours');
  const minutesEl = document.getElementById('cMinutes');
  const secondsEl = document.getElementById('cSeconds');
  const dateLineEl = document.getElementById('dateLine');

  // ============================================
  // VARIABLES PARA CONTROLAR ANIMACIONES
  // ============================================
  
  let previousValues = {
    days: -1,
    hours: -1,
    minutes: -1,
    seconds: -1
  };

  let flipTimeout = null;

  // ============================================
  // FUNCIÓN PRINCIPAL OPTIMIZADA
  // ============================================
  
  function updateCountdown() {
    const now = Date.now();
    let diff = TARGET_DATE - now;

    if (diff < 0) {
      diff = 0;
      if (dateLineEl) {
        dateLineEl.textContent = '🎉 ¡Hoy es el gran día! 🎉';
      }
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Actualizar con animación solo si cambió el valor
    updateElement(daysEl, days, 'days');
    updateElement(hoursEl, hours, 'hours');
    updateElement(minutesEl, minutes, 'minutes');
    updateElement(secondsEl, seconds, 'seconds');

    // Actualizar fecha
    if (dateLineEl && diff > 0) {
      const date = new Date(TARGET_DATE);
      dateLineEl.textContent = date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  }

  // ============================================
  // FUNCIÓN DE ACTUALIZACIÓN CON FLIP
  // ============================================
  
  function updateElement(element, value, key) {
    if (!element) return;
    
    const currentValue = parseInt(element.textContent);
    
    // Si el valor cambió
    if (currentValue !== value) {
      // Actualizar el valor
      element.textContent = String(value).padStart(2, '0');
      
      // Aplicar animación flip solo si no es la primera carga
      if (previousValues[key] !== -1) {
        // Remover y agregar clase para reiniciar animación
        element.classList.remove('flip');
        // Forzar reflow para reiniciar la animación
        void element.offsetWidth;
        element.classList.add('flip');
        
        // Cambiar color temporalmente para feedback visual
        element.style.color = '#f9d976';
        clearTimeout(flipTimeout);
        flipTimeout = setTimeout(function() {
          element.style.color = '';
        }, 400);
      }
    }
    
    // Guardar valor actual
    previousValues[key] = value;
  }

  // ============================================
  // AJUSTAR TAMAÑO EN CELULAR (dinámico)
  // ============================================
  
  function adjustForMobile() {
    const isMobile = window.innerWidth < 768;
    const items = document.querySelectorAll('.c-item');
    
    if (isMobile) {
      // Ajustar para que quepa en una línea
      items.forEach(function(item) {
        const wrapper = item.querySelector('.c-number-wrapper');
        if (wrapper) {
          // Asegurar que no se desborde
          wrapper.style.padding = '0.4rem 0.2rem';
        }
      });
    } else {
      items.forEach(function(item) {
        const wrapper = item.querySelector('.c-number-wrapper');
        if (wrapper) {
          wrapper.style.padding = '';
        }
      });
    }
  }

  // ============================================
  // INICIALIZAR
  // ============================================
  
  // Actualizar inmediatamente
  updateCountdown();
  
  // Actualizar cada segundo
  const countdownInterval = setInterval(updateCountdown, 1000);

  // Ajustar al cargar y al cambiar tamaño
  adjustForMobile();
  window.addEventListener('resize', adjustForMobile);

  // ============================================
  // LIMPIEZA
  // ============================================
  
  window.addEventListener('beforeunload', function() {
    clearInterval(countdownInterval);
    clearTimeout(flipTimeout);
  });

  // ============================================
  // EXPORTAR PARA DEBUG
  // ============================================
  
  window.__countdown = {
    targetDate: new Date(TARGET_DATE),
    update: updateCountdown,
    interval: countdownInterval
  };

  console.log('⏰ Contador regresivo optimizado para móvil');
  console.log('📱 Tamaño de pantalla:', window.innerWidth + 'px');
});