/**
 * ============================================
 * MUSIC.JS - Reproductor de música
 * Invitación de Boda - Edwin & Vasti
 * ============================================
 */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // ============================================
  // ELEMENTOS DEL DOM
  // ============================================

  const audio = document.getElementById("audio");
  const musicBtn = document.getElementById("mpBtn");
  const iconPlay = document.getElementById("mpIconPlay");
  const iconPause = document.getElementById("mpIconPause");
  const player = document.getElementById("musicPlayer");
  const progressBar = document.getElementById("mpProgressBar");
  const progressContainer = document.getElementById("mpProgress");

  // ============================================
  // ESTADO
  // ============================================

  let isPlaying = false;
  let isUserInteracted = false;

  // ============================================
  // FUNCIONES DE CONTROL
  // ============================================

  function togglePlay() {
    if (audio.paused) {
      playAudio();
    } else {
      pauseAudio();
    }
  }

  function playAudio() {
    audio
      .play()
      .then(function () {
        isPlaying = true;
        updateUI(true);
        console.log("🎵 Reproduciendo: Vamos Bien - Majo y Dan");
      })
      .catch(function (error) {
        console.warn("⚠️ Error al reproducir:", error.message);
        // Mostrar mensaje para que el usuario interactúe
        if (error.name === "NotAllowedError") {
          console.info(
            "💡 El navegador requiere interacción del usuario para reproducir audio.",
          );
        }
      });
  }

  function pauseAudio() {
    audio.pause();
    isPlaying = false;
    updateUI(false);
    console.log("⏸️ Música pausada");
  }

  // ============================================
  // ACTUALIZAR INTERFAZ
  // ============================================

  function updateUI(playing) {
    if (playing) {
      player.classList.add("playing");
      iconPlay.style.display = "none";
      iconPause.style.display = "block";
      musicBtn.setAttribute("aria-label", "Pausar canción");
    } else {
      player.classList.remove("playing");
      iconPlay.style.display = "block";
      iconPause.style.display = "none";
      musicBtn.setAttribute("aria-label", "Reproducir canción");
    }
  }

  // ============================================
  // BARRA DE PROGRESO
  // ============================================

  function updateProgress() {
    if (!progressBar || !audio.duration) return;

    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = progress + "%";

    // Actualizar aria-valuenow
    if (progressContainer) {
      progressContainer.setAttribute("aria-valuenow", Math.round(progress));
    }
  }

  function setProgress(e) {
    if (!progressContainer || !audio.duration) return;

    const rect = progressContainer.getBoundingClientRect();
    const clickX = (e.clientX || e.pageX) - rect.left;
    const percent = Math.max(0, Math.min(1, clickX / rect.width));
    audio.currentTime = percent * audio.duration;
  }

  // ============================================
  // EVENT LISTENERS
  // ============================================

  // Botón de reproducción
  musicBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    isUserInteracted = true;
    togglePlay();
  });

  // Eventos del audio
  audio.addEventListener("play", function () {
    isPlaying = true;
    updateUI(true);
  });

  audio.addEventListener("pause", function () {
    isPlaying = false;
    updateUI(false);
  });

  audio.addEventListener("ended", function () {
    isPlaying = false;
    updateUI(false);
    // Reiniciar para loop manual (por si el atributo loop falla)
    if (audio.loop) {
      audio.currentTime = 0;
      audio.play().catch(function () {});
    }
  });

  audio.addEventListener("timeupdate", updateProgress);

  audio.addEventListener("loadedmetadata", function () {
    console.log(`🎵 Duración: ${Math.round(audio.duration)} segundos`);
  });

  // Click en la barra de progreso
  if (progressContainer) {
    progressContainer.addEventListener("click", setProgress);

    // Soporte para touch en móviles
    progressContainer.addEventListener(
      "touchstart",
      function (e) {
        const touch = e.touches[0];
        const fakeEvent = { clientX: touch.clientX };
        setProgress(fakeEvent);
      },
      { passive: true },
    );
  }

  // ============================================
  // CONTROL POR TECLADO (Espacio)
  // ============================================

  document.addEventListener("keydown", function (e) {
    // Solo si no estamos en un input o textarea
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    if (e.key === " " || e.key === "Space") {
      e.preventDefault();
      isUserInteracted = true;
      togglePlay();
    }
  });

  // ============================================
  // AUTOPLAY (intento silencioso)
  // ============================================

  function tryAutoPlay() {
    // Intentar reproducir silenciosamente (muchos navegadores lo bloquean)
    audio.volume = 0.3;
    audio
      .play()
      .then(function () {
        isPlaying = true;
        updateUI(true);
        console.log("🎵 Autoplay exitoso");
      })
      .catch(function () {
        console.log(
          "ℹ️ Autoplay bloqueado - esperando interacción del usuario",
        );
        // Mostrar un indicador visual de que el usuario debe hacer clic
        musicBtn.classList.add("pulse-attention");
        setTimeout(function () {
          musicBtn.classList.remove("pulse-attention");
        }, 3000);
      });
  }

  // Intentar autoplay después de un breve retraso
  setTimeout(tryAutoPlay, 1000);

  // ============================================
  // INTERACCIÓN DEL USUARIO (cualquier clic en la página)
  // ============================================

  document.addEventListener(
    "click",
    function () {
      if (!isUserInteracted && audio.paused) {
        // Si el usuario hace clic en cualquier lugar y la música está pausada
        // y el autoplay falló, intentar reproducir
        isUserInteracted = true;
        if (!isPlaying) {
          playAudio();
        }
      }
    },
    { once: true },
  ); // Solo la primera vez

  // ============================================
  // VISIBILIDAD DE LA PÁGINA (pausar cuando no está visible)
  // ============================================

  document.addEventListener("visibilitychange", function () {
    if (document.hidden && isPlaying) {
      // Pausar cuando la pestaña no está visible (opcional)
      // pauseAudio();
    }
  });

  // ============================================
  // LIMPIEZA
  // ============================================

  window.addEventListener("beforeunload", function () {
    audio.pause();
    audio.src = "";
  });

  // ============================================
  // EXPORTAR PARA DEBUG
  // ============================================

  window.__music = {
    audio: audio,
    player: player,
    toggle: togglePlay,
    play: playAudio,
    pause: pauseAudio,
    isPlaying: function () {
      return isPlaying;
    },
  };

  console.log("🎵 Reproductor de música listo");
  console.log("🎵 Canción: Vamos Bien - Majo y Dan");
  console.log("💡 Presiona la tecla ESPACIO para reproducir/pausar");
});
