/**
 * PORTAFOLIO DE PROYECTOS - LÓGICA DE INTERACTIVIDAD & EXPERIENCIA MOBILE
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. COMPARADOR INTERACTIVO ANTES / DESPUÉS (PROBAKTRONIC APP)
  // =========================================================================
  const baContainer = document.getElementById('probakBaContainer');
  const baBefore = document.getElementById('probakBeforeLayer');
  const baHandle = document.getElementById('probakHandle');

  if (baContainer && baBefore && baHandle) {
    let isDragging = false;

    const setSliderPosition = (x) => {
      const rect = baContainer.getBoundingClientRect();
      let offsetX = x - rect.left;
      if (offsetX < 0) offsetX = 0;
      if (offsetX > rect.width) offsetX = rect.width;
      
      const percentage = (offsetX / rect.width) * 100;
      baBefore.style.width = `${percentage}%`;
      baHandle.style.left = `${percentage}%`;
    };

    // Mouse events
    baContainer.addEventListener('mousedown', (e) => {
      isDragging = true;
      setSliderPosition(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setSliderPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch events for Mobile
    baContainer.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches.length > 0) {
        setSliderPosition(e.touches[0].clientX);
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      if (e.touches.length > 0) {
        setSliderPosition(e.touches[0].clientX);
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  // =========================================================================
  // 2. REPRODUCTOR INTERACTIVO ESTILO TIKTOK / REELS (INJECTRONIC)
  // =========================================================================
  const videoPlayer = document.getElementById('injectronicVideoPlayer');
  const playIndicator = document.getElementById('injectronicPlayIndicator');
  const btnLike = document.getElementById('btnLikeInjectronic');
  const likeCounter = document.getElementById('likeCounterInjectronic');
  const btnSound = document.getElementById('btnSoundInjectronic');
  const heartsContainer = document.getElementById('heartsContainer');
  const audioWave = document.querySelector('.audio-wave-anim');

  let isPlaying = false;
  let isMuted = false;
  let isLiked = false;
  let likeCountVal = 1830;
  let lastTap = 0;

  if (videoPlayer) {
    // Toggle Play/Pause on single tap
    const togglePlayback = () => {
      isPlaying = !isPlaying;
      videoPlayer.classList.toggle('is-playing', isPlaying);
      
      if (audioWave) {
        audioWave.style.opacity = isPlaying ? '1' : '0.2';
      }
      
      if (isPlaying) {
        showToast('▶ Reproduciendo video de Injectronic');
      }
    };

    // Spawn floating heart animation
    const spawnHeart = (x, y) => {
      const heart = document.createElement('div');
      heart.className = 'burst-heart';
      heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      heartsContainer.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 900);
    };

    // Double tap detector for mobile & desktop
    videoPlayer.addEventListener('click', (e) => {
      // Don't trigger if clicked on sidebar buttons
      if (e.target.closest('.tiktok-actions-sidebar') || e.target.closest('.creator-badge')) {
        return;
      }

      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;

      if (tapLength < 300 && tapLength > 0) {
        // Double tap -> Like with Heart animation
        const rect = videoPlayer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;
        spawnHeart(clickX, clickY);

        if (!isLiked && btnLike) {
          btnLike.click();
        }
      } else {
        // Single tap -> Toggle Playback
        togglePlayback();
      }
      lastTap = currentTime;
    });

    // Like Button Toggle
    if (btnLike) {
      btnLike.addEventListener('click', (e) => {
        e.stopPropagation();
        isLiked = !isLiked;
        btnLike.classList.toggle('liked', isLiked);
        if (isLiked) {
          likeCountVal += 1;
          likeCounter.textContent = (likeCountVal / 1000).toFixed(1) + 'k';
          showToast('❤️ ¡Te gustó el video de Injectronic!');
        } else {
          likeCountVal -= 1;
          likeCounter.textContent = (likeCountVal / 1000).toFixed(1) + 'k';
        }
      });
    }

    // Sound Button Toggle
    if (btnSound) {
      btnSound.addEventListener('click', (e) => {
        e.stopPropagation();
        isMuted = !isMuted;
        btnSound.innerHTML = isMuted 
          ? '<i class="fa-solid fa-volume-xmark"></i>' 
          : '<i class="fa-solid fa-volume-high"></i>';
        showToast(isMuted ? '🔇 Audio silenciado' : '🔊 Audio activado');
      });
    }

    // Comments button
    const btnComments = document.getElementById('btnCommentsInjectronic');
    if (btnComments) {
      btnComments.addEventListener('click', (e) => {
        e.stopPropagation();
        showToast('💬 84 comentarios de clientes y técnicos automotrices');
      });
    }
  }

  // =========================================================================
  // 3. FILTRADO DE CASOS DE ESTUDIO (TABS)
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseBlocks = document.querySelectorAll('.case-study-block');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter blocks
      caseBlocks.forEach(block => {
        const category = block.getAttribute('data-category');
        if (filter === 'all' || filter === category) {
          block.style.display = 'block';
          block.style.animation = 'fadeIn 0.4s ease';
        } else {
          block.style.display = 'none';
        }
      });
    });
  });

  // =========================================================================
  // 4. LIGHTBOX MODAL PARA IMÁGENES Y FLYERS
  // =========================================================================
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const openLightboxBtns = document.querySelectorAll('.open-lightbox');

  const openModal = (src, title) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = title || 'Vista previa';
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openLightboxBtns.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const imgSrc = el.getAttribute('data-img') || el.getAttribute('src');
      const imgTitle = el.getAttribute('data-title') || el.getAttribute('alt') || 'Imagen del Portafolio';
      openModal(imgSrc, imgTitle);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeModal);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeModal();
    }
  });

  // =========================================================================
  // 5. NAVEGACIÓN MÓVIL (DRAWER)
  // =========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const toggleDrawer = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => toggleDrawer(true));
  }
  if (drawerClose) {
    drawerClose.addEventListener('click', () => toggleDrawer(false));
  }
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  // =========================================================================
  // 6. COMPARTIR PORTAFOLIO (WEB SHARE API + COPIAR ENLACE)
  // =========================================================================
  const shareButtons = [
    document.getElementById('btnShareHeader'),
    document.getElementById('btnShareMain'),
    document.getElementById('btnShareMobile')
  ];

  const shareData = {
    title: 'Portafolio de Proyectos | Branding · Contenido · Soluciones Digitales',
    text: 'Revisa este portafolio digital interactivo con casos de éxito en desarrollo de apps, páginas web, branding y producción audiovisual.',
    url: window.location.href
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        showToast('🚀 ¡Portafolio compartido!');
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyToClipboard();
        }
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => {
        showToast('🔗 ¡Enlace del portafolio copiado al portapapeles!');
      })
      .catch(() => {
        showToast('📲 Copia la URL del navegador para compartir');
      });
  };

  shareButtons.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', handleShare);
    }
  });

  // Share buttons inside video mockups
  const videoShareBtns = document.querySelectorAll('.btn-share-video');
  videoShareBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const vTitle = btn.getAttribute('data-share-title') || 'Video del Portafolio';
      if (navigator.share) {
        navigator.share({
          title: vTitle,
          text: `Mira este video de ${vTitle} en el portafolio digital`,
          url: window.location.href
        }).catch(() => {});
      } else {
        showToast(`📲 Enlace del video de ${vTitle} listo para compartir`);
      }
    });
  });

  // =========================================================================
  // 7. TOAST NOTIFICATION UTILITY
  // =========================================================================
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimeout;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
});
