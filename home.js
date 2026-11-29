(() => {
  'use strict';

  const form = document.getElementById('route-launcher-form');
  const input = document.getElementById('missing-path-input');
  const badge = document.getElementById('recovery-badge');
  const summary = document.getElementById('recovery-summary');

  try {
    const raw = localStorage.getItem('ayush404_the_line_v1');
    if (raw) {
      const state = JSON.parse(raw);
      if (state && state.completedStages && state.completedStages.includes(9)) {
        const eggs = Array.isArray(state.easterEggs) ? state.easterEggs.length : 0;
        summary.textContent = `Discoveries logged: ${eggs} / 7.`;
        badge.hidden = false;
      }
    }
  } catch {
    // Storage unavailable; ignore gracefully
  }

  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let path = input.value.trim() || '/station/forgotten-relay';
      if (!path.startsWith('/')) {
        path = '/' + path;
      }
      if (path === '/') {
        path = '/station/forgotten-relay';
      }
      window.location.href = path;
    });
  }

  // =========================================================================
  // LIVE MATRIX TRANSMISSION CANVAS (HOMEPAGE BACKGROUND)
  // =========================================================================
  const canvas = document.getElementById('matrix-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const CHARS = '01010123456789ABCDEF•—:+~//';
  const TOKENS = ['0317', '03:17', 'SIGNAL LOST', 'SIGNAL DETECTED', 'RELAY-09', 'STILL HERE'];
  const MOTION_QUERY = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let streams = [];
  let rafId = null;
  let lastFrameTime = 0;
  let glitchTicks = 0;

  function makeStream(x, startRandomY) {
    const fontSize = Math.random() < 0.22 ? 15 : Math.random() < 0.5 ? 13 : 11;
    return {
      x,
      y: startRandomY ? Math.random() * height : -Math.random() * 260,
      fontSize,
      speed: 0.45 + Math.random() * 1.15,
      boost: 0,
      isAmber: Math.random() < 0.16,
      alpha: 0.28 + Math.random() * 0.42,
      token: null,
      tokenIdx: 0
    };
  }

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colSpacing = width < 520 ? 22 : 20;
    const targetCount = Math.max(12, Math.floor(width / colSpacing));

    if (streams.length === 0) {
      for (let i = 0; i < targetCount; i++) {
        streams.push(makeStream(i * colSpacing + 4, true));
      }
    } else if (streams.length < targetCount) {
      for (let i = streams.length; i < targetCount; i++) {
        streams.push(makeStream(i * colSpacing + 4, true));
      }
    } else if (streams.length > targetCount) {
      streams.length = targetCount;
    }

    // Re-align x positions cleanly on resize without resetting y
    for (let i = 0; i < streams.length; i++) {
      streams[i].x = i * colSpacing + 4;
    }
  }

  function nextChar(stream) {
    if (!stream.token && Math.random() < 0.0045) {
      stream.token = TOKENS[Math.floor(Math.random() * TOKENS.length)];
      stream.tokenIdx = 0;
    }
    if (stream.token) {
      const ch = stream.token[stream.tokenIdx];
      stream.tokenIdx += 1;
      if (stream.tokenIdx >= stream.token.length) {
        stream.token = null;
      }
      return ch;
    }
    return CHARS[Math.floor(Math.random() * CHARS.length)];
  }

  function drawStaticFrame() {
    ctx.fillStyle = '#090a09';
    ctx.fillRect(0, 0, width, height);
    ctx.textBaseline = 'top';
    for (let i = 0; i < streams.length; i++) {
      const s = streams[i];
      ctx.font = `${s.fontSize}px "IBM Plex Mono", monospace`;
      const rows = 5;
      for (let r = 0; r < rows; r++) {
        const py = (s.y - r * (s.fontSize + 4) + height) % height;
        ctx.fillStyle = s.isAmber
          ? `rgba(201, 140, 56, ${0.14 - r * 0.02})`
          : `rgba(78, 163, 107, ${0.18 - r * 0.03})`;
        ctx.fillText(CHARS[(i + r) % CHARS.length], s.x, py);
      }
    }
  }

  function renderFrame(timestamp) {
    if (document.hidden || (MOTION_QUERY && MOTION_QUERY.matches)) {
      rafId = null;
      return;
    }

    // Throttle to ~30 fps for low CPU/battery impact on mobile & desktop
    if (timestamp - lastFrameTime < 33) {
      rafId = requestAnimationFrame(renderFrame);
      return;
    }
    lastFrameTime = timestamp;

    // Subtle fading trail
    ctx.fillStyle = 'rgba(9, 10, 9, 0.11)';
    ctx.fillRect(0, 0, width, height);
    ctx.textBaseline = 'top';

    // Rare subtle transmission interference line
    if (glitchTicks <= 0 && Math.random() < 0.008) {
      glitchTicks = 3;
    }
    if (glitchTicks > 0) {
      glitchTicks -= 1;
      const gy = Math.random() * height;
      ctx.fillStyle = 'rgba(201, 140, 56, 0.06)';
      ctx.fillRect(0, gy, width, 2);
    }

    for (let i = 0; i < streams.length; i++) {
      const s = streams[i];

      // Occasional brief acceleration
      if (s.boost <= 0 && Math.random() < 0.003) {
        s.boost = 18;
      }
      const step = (s.speed + (s.boost > 0 ? 1.15 : 0)) * s.fontSize * 0.58;
      if (s.boost > 0) s.boost -= 1;

      // Occasional character flicker/dropout
      if (Math.random() > 0.07) {
        const ch = nextChar(s);
        const isBrightHead = Math.random() < 0.14;
        ctx.font = `${s.fontSize}px "IBM Plex Mono", monospace`;

        if (isBrightHead) {
          ctx.fillStyle = s.isAmber
            ? `rgba(215, 180, 106, ${Math.min(0.85, s.alpha + 0.25)})`
            : `rgba(120, 209, 150, ${Math.min(0.85, s.alpha + 0.25)})`;
        } else {
          ctx.fillStyle = s.isAmber
            ? `rgba(184, 146, 74, ${s.alpha * 0.65})`
            : `rgba(78, 163, 107, ${s.alpha * 0.72})`;
        }

        ctx.fillText(ch, s.x, s.y);
      }

      s.y += step;
      if (s.y > height + 40 && Math.random() > 0.92) {
        const reset = makeStream(s.x, false);
        reset.y = -20;
        streams[i] = reset;
      }
    }

    rafId = requestAnimationFrame(renderFrame);
  }

  function startAnimation() {
    if (MOTION_QUERY && MOTION_QUERY.matches) {
      drawStaticFrame();
      return;
    }
    if (!rafId && !document.hidden) {
      lastFrameTime = 0;
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  resizeCanvas();
  startAnimation();

  window.addEventListener('resize', () => {
    resizeCanvas();
    if (MOTION_QUERY && MOTION_QUERY.matches) {
      drawStaticFrame();
    }
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      startAnimation();
    }
  });

  if (MOTION_QUERY && MOTION_QUERY.addEventListener) {
    MOTION_QUERY.addEventListener('change', () => {
      if (MOTION_QUERY.matches) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        drawStaticFrame();
      } else {
        startAnimation();
      }
    });
  }
})();
