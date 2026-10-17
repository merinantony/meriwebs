/* ==========================================================================
   DAVID HECKHOFF INSPIRED PORTFOLIO INTERACTIVE ENGINE
   Canvas WebGL Particles | 3D Card Tilt | Command Palette | Audio Synth
   ========================================================================== */

(function () {
  'use strict';

  // --- 1. State Management ---
  const state = {
    audioEnabled: false,
    audioCtx: null,
    particleSpeed: 1,
    particleDensity: 80,
    activeFilter: 'all',
    currentTheme: 'cyan',
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0
  };

  // --- 2. Audio Synthesizer (Web Audio API) ---
  function playSynthSound(freq = 440, type = 'sine', duration = 0.08) {
    if (!state.audioEnabled) return;
    try {
      if (!state.audioCtx) {
        state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (state.audioCtx.state === 'suspended') {
        state.audioCtx.resume();
      }
      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.05, state.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, state.audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(state.audioCtx.destination);

      osc.start();
      osc.stop(state.audioCtx.currentTime + duration);
    } catch (e) {
      console.warn('Audio feedback error:', e);
    }
  }

  // --- 3. Butterfly Cursor ---
  function initButterflyCursor() {
    const butterfly = document.getElementById('butterfly-cursor');
    const trailContainer = document.getElementById('cursor-trail-container');

    if (!butterfly) return;

    let posX = window.innerWidth / 2;
    let posY = window.innerHeight / 2;
    let smoothX = posX;
    let smoothY = posY;
    let lastX = posX;
    let lastY = posY;
    let trailCount = 0;

    // Trail colors: alternating blue and purple
    const trailColors = [
      'rgba(26, 58, 255, 0.7)',
      'rgba(123, 47, 255, 0.7)',
      'rgba(70, 100, 255, 0.6)',
      'rgba(155, 79, 255, 0.6)',
      'rgba(26, 58, 255, 0.5)',
    ];

    window.addEventListener('mousemove', (e) => {
      posX = e.clientX;
      posY = e.clientY;
      state.mouseX = posX;
      state.mouseY = posY;

      // Spawn trail particles when moving
      const dx = posX - lastX;
      const dy = posY - lastY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 8 && trailContainer) {
        trailCount++;
        const dot = document.createElement('div');
        const size = Math.random() * 8 + 4;
        const color = trailColors[trailCount % trailColors.length];
        dot.className = 'cursor-trail-dot';
        dot.style.cssText = `
          left: ${posX}px;
          top: ${posY}px;
          width: ${size}px;
          height: ${size}px;
          background: ${color};
          box-shadow: 0 0 ${size * 2}px ${color};
        `;
        trailContainer.appendChild(dot);
        lastX = posX;
        lastY = posY;

        // Auto-remove after animation
        setTimeout(() => dot.remove(), 700);
      }
    });

    // Smooth follow animation
    function animateCursor() {
      smoothX += (posX - smoothX) * 0.12;
      smoothY += (posY - smoothY) * 0.12;

      butterfly.style.left = `${smoothX}px`;
      butterfly.style.top  = `${smoothY}px`;

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect: speed up wing flap
    const svg = butterfly.querySelector('.butterfly-svg');
    document.querySelectorAll('a, button, .project-card-3d, .skill-card, .filter-btn').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (svg) svg.style.animationDuration = '0.2s';
        butterfly.style.filter = 'drop-shadow(0 0 12px rgba(123,47,255,0.9)) drop-shadow(0 0 6px rgba(26,58,255,0.8))';
        playSynthSound(600, 'triangle', 0.05);
      });
      el.addEventListener('mouseleave', () => {
        if (svg) svg.style.animationDuration = '0.5s';
        butterfly.style.filter = 'drop-shadow(0 0 6px rgba(123,47,255,0.5)) drop-shadow(0 0 3px rgba(26,58,255,0.4))';
      });
    });
  }



  // --- 4. Hero Background Canvas Particle Matrix ---
  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      createParticles();
    }

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1;
        this.alpha = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx * state.particleSpeed;
        this.y += this.vy * state.particleSpeed;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse Repulsion
        const dx = state.mouseX - this.x;
        const dy = state.mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          const force = (120 - dist) / 120;
          this.x -= (dx / dist) * force * 3;
          this.y -= (dy / dist) * force * 3;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '0, 240, 255'}, ${this.alpha})`;
        ctx.fill();
      }
    }

    function createParticles() {
      particles = [];
      const count = Math.floor((width * height) / 15000);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Connect lines
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const opacity = 1 - dist / 110;
            ctx.strokeStyle = `rgba(${getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '0, 240, 255'}, ${opacity * 0.15})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    animate();
  }

  // --- 5. Interactive Playground Canvas ---
  function initPlaygroundCanvas() {
    const canvas = document.getElementById('playground-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = canvas.parentElement.clientWidth;
    let height = canvas.height = canvas.parentElement.clientHeight;

    let time = 0;
    let waveSpeed = 0.02;
    let waveFreq = 0.01;

    const speedSlider = document.getElementById('slider-speed');
    const waveSlider = document.getElementById('slider-wave');

    if (speedSlider) {
      speedSlider.addEventListener('input', (e) => {
        waveSpeed = parseFloat(e.target.value);
      });
    }
    if (waveSlider) {
      waveSlider.addEventListener('input', (e) => {
        waveFreq = parseFloat(e.target.value);
      });
    }

    function draw() {
      ctx.fillStyle = '#05070a';
      ctx.fillRect(0, 0, width, height);

      time += waveSpeed;

      const accentRGB = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '0, 240, 255';

      ctx.lineWidth = 2;
      ctx.strokeStyle = `rgba(${accentRGB}, 0.7)`;

      const cols = 24;
      const rows = 14;
      const spacingX = width / cols;
      const spacingY = height / rows;

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * spacingX;
          const y = j * spacingY;

          const distMouse = Math.hypot(x - state.mouseX, y - state.mouseY);
          const mouseEffect = Math.sin(distMouse * 0.02 - time * 2) * 15;

          const offsetZ = Math.sin(i * waveFreq * 10 + time) * Math.cos(j * waveFreq * 10 + time) * 20 + mouseEffect;

          ctx.beginPath();
          ctx.arc(x, y + offsetZ, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = distMouse < 150 ? `rgba(${accentRGB}, 0.9)` : `rgba(255, 255, 255, 0.2)`;
          ctx.fill();
        }
      }

      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    });

    draw();
  }

  // --- 6. 3D Card Tilt Effect ---
  function init3DTiltCards() {
    const cards = document.querySelectorAll('.project-card-3d');

    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    });
  }

  // --- 7. Typewriter Effect ---
  function initTypewriter() {
    const textEl = document.getElementById('typing-text');
    if (!textEl) return;

    const roles = [
      'Full-Stack Developer',
      '3D WebGL Technologist',
      'AI Platform Architect',
      'UI/UX Craftsman'
    ];

    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function type() {
      const currentRole = roles[roleIdx];

      if (isDeleting) {
        textEl.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
      } else {
        textEl.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
      }

      let speed = isDeleting ? 40 : 80;

      if (!isDeleting && charIdx === currentRole.length) {
        speed = 2000; // Pause at end
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        speed = 500;
      }

      setTimeout(type, speed);
    }

    type();
  }

  // --- 8. Category Filtering ---
  function initFilterTabs() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card-perspective');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const cat = btn.getAttribute('data-filter');
        playSynthSound(500, 'sine', 0.05);

        projectCards.forEach((card) => {
          const cardCat = card.getAttribute('data-category');
          if (cat === 'all' || cardCat === cat) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.4s ease forwards';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // --- 9. Command Palette Modal (⌘K) ---
  function initCommandPalette() {
    const overlay = document.getElementById('cmd-palette');
    const input = document.getElementById('cmd-input');
    const triggers = document.querySelectorAll('.trigger-cmd');

    if (!overlay) return;

    function openCmd() {
      overlay.classList.add('active');
      if (input) {
        input.value = '';
        input.focus();
      }
      playSynthSound(800, 'triangle', 0.08);
    }

    function closeCmd() {
      overlay.classList.remove('active');
    }

    triggers.forEach((btn) => btn.addEventListener('click', openCmd));

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay.classList.contains('active')) closeCmd();
        else openCmd();
      }
      if (e.key === 'Escape') closeCmd();
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeCmd();
    });

    // Option clicks inside command palette
    const cmdItems = document.querySelectorAll('.cmd-option-item');
    cmdItems.forEach((item) => {
      item.addEventListener('click', () => {
        const action = item.getAttribute('data-action');
        closeCmd();
        executeCmdAction(action);
      });
    });
  }

  function executeCmdAction(action) {
    if (!action) return;

    if (action.startsWith('theme-')) {
      const themeName = action.replace('theme-', '');
      document.documentElement.setAttribute('data-theme', themeName);
      showToast(`Switched accent theme to ${themeName.toUpperCase()}`);
      playSynthSound(700, 'sine', 0.1);
    } else if (action === 'toggle-audio') {
      state.audioEnabled = !state.audioEnabled;
      const audioIcon = document.getElementById('audio-icon');
      if (audioIcon) {
        audioIcon.className = state.audioEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
      }
      showToast(state.audioEnabled ? 'Sound FX Enabled 🔊' : 'Sound FX Muted 🔇');
    } else if (action.startsWith('nav-')) {
      const secId = action.replace('nav-', '');
      const target = document.getElementById(secId);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // --- 10. Live Timezone Clock & HUD Stats ---
  function initClock() {
    const clockEl = document.getElementById('hud-time');
    if (!clockEl) return;

    function update() {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      clockEl.textContent = `${timeStr} IST`;
    }

    setInterval(update, 1000);
    update();
  }

  // --- 11. Toast Notification ---
  function showToast(message) {
    let toast = document.getElementById('cyber-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cyber-toast';
      toast.className = 'cyber-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-bolt text-warning"></i> <span>${message}</span>`;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // --- 12. Audio Toggle Button ---
  function initAudioToggle() {
    const toggleBtn = document.getElementById('audio-toggle-btn');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      state.audioEnabled = !state.audioEnabled;
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.className = state.audioEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
      }
      showToast(state.audioEnabled ? 'Sound FX Active' : 'Sound FX Muted');
      if (state.audioEnabled) playSynthSound(880, 'sine', 0.1);
    });
  }

  // --- 13. Mobile Drawer Navigation ---
  function initMobileNav() {
    const toggle = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-drawer');

    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      drawer.classList.toggle('active');
    });

    drawer.querySelectorAll('.nav-link-item').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('active');
      });
    });
  }

  // --- 14. Contact Form Simulation ---
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('⚡ Message sent successfully! I will respond shortly.');
      form.reset();
      playSynthSound(900, 'sine', 0.15);
    });
  }

  // --- Initialize All Components ---
  document.addEventListener('DOMContentLoaded', () => {
    initButterflyCursor();
    initHeroCanvas();
    initPlaygroundCanvas();
    init3DTiltCards();
    initTypewriter();
    initFilterTabs();
    initCommandPalette();
    initClock();
    initAudioToggle();
    initMobileNav();
    initContactForm();
  });
})();
