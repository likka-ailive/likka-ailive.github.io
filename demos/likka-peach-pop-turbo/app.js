(() => {
  const W = 1920;
  const H = 1080;
  const DUR = 15.0;
  const BPM = 132;
  const BEAT = 60 / BPM; // ~0.4545s

  const PAL = {
    ink: '#18110f',
    inkSoft: '#2b1e19',
    cream: '#fff7ee',
    apricot: '#ffd3a8',
    peach: '#ff9b54',
    tangerine: '#ff5a26',
    coral: '#ff2e63',
    mint: '#25d9b8',
    gold: '#ffc94a',
  };

  const FONT_DISPLAY = '"Arial Black", "Impact", "Segoe UI", sans-serif';
  const FONT_MONO = '"Consolas", "Courier New", monospace';

  const canvas = document.getElementById('stage');
  const ctx = canvas.getContext('2d');

  // Offscreen buffers for true chromatic split & anime impact frames
  const buf = document.createElement('canvas');
  buf.width = W;
  buf.height = H;
  const bctx = buf.getContext('2d');

  const chBuf = document.createElement('canvas');
  chBuf.width = W;
  chBuf.height = H;
  const chCtx = chBuf.getContext('2d');

  // ---------------- Math, Speed-Ramps & Beat Engine ----------------
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const eo = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const eo5 = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 5);
  const ei = (t) => Math.pow(clamp(t, 0, 1), 3);
  const ei4 = (t) => Math.pow(clamp(t, 0, 1), 4);
  const eio = (t) => {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };
  const backOut = (t, s = 1.9) => {
    t = clamp(t, 0, 1) - 1;
    return 1 + (s + 1) * t * t * t + s * t * t;
  };
  // Aggressive anime speed-ramp: explosive entry -> slow-mo hover -> rapid whip-out
  const speedRamp = (p) => {
    if (p < 0.25) return eo5(p / 0.25) * 0.45;
    if (p < 0.8) return 0.45 + ((p - 0.25) / 0.55) * 0.18;
    return 0.63 + ei4((p - 0.8) / 0.2) * 0.37;
  };

  // 132 BPM beat pulse (1.0 right on beat, fast exponential decay)
  const beatPulse = (t, decay = 14) => {
    const phase = (t % BEAT) / BEAT;
    return Math.exp(-phase * decay);
  };

  const mulberry = (seed) => {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  const CUTS = [
    { id: 1, t0: 0.0, t1: 1.0, label: 'SEQ.01 // IMPACT' },
    { id: 2, t0: 1.0, t1: 2.0, label: 'SEQ.02 // PORTHOLE' },
    { id: 3, t0: 2.0, t1: 3.1, label: 'SEQ.03 // HYPER SLIDE' },
    { id: 4, t0: 3.1, t1: 4.0, label: 'SEQ.04 // TRIPTYCH' },
    { id: 5, t0: 4.0, t1: 5.1, label: 'SEQ.05 // RING LEAP' },
    { id: 6, t0: 5.1, t1: 6.0, label: 'SEQ.06 // VAULT SLAM' },
    { id: 7, t0: 6.0, t1: 7.0, label: 'SEQ.07 // STROBE FLIP' },
    { id: 8, t0: 7.0, t1: 8.0, label: 'SEQ.08 // BEAT BARRAGE' },
    { id: 9, t0: 8.0, t1: 9.0, label: 'SEQ.09 // HYPER GRID' },
    { id: 10, t0: 9.0, t1: 10.1, label: 'SEQ.10 // SHATTER DIVE' },
    { id: 11, t0: 10.1, t1: 11.1, label: 'SEQ.11 // CAMPAIGN 01-04' },
    { id: 12, t0: 11.1, t1: 13.0, label: 'SEQ.12 // SHOCKWAVE' },
    { id: 13, t0: 13.0, t1: 15.0, label: 'SEQ.13 // NEON ID' },
  ];

  // ---------------- Asset Preloading & Tinted Silhouettes ----------------
  const ASSET_URLS = {
    bust: './assets/orig_bust.png',
    eye: './assets/eye_closeup.jpg',
    slide: './assets/pose_slide.png',
    vault: './assets/pose_vault.png',
    flip: './assets/pose_flip.png',
    dive: './assets/pose_dive.png',
    hero: './assets/pose_hero.png',
  };

  const IMG = {};
  const TINTS = {};

  function makeTinted(img, color) {
    const c = document.createElement('canvas');
    c.width = img.naturalWidth || img.width;
    c.height = img.naturalHeight || img.height;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = color;
    g.fillRect(0, 0, c.width, c.height);
    return c;
  }

  function getTint(key, color) {
    if (!TINTS[key]) TINTS[key] = {};
    if (!TINTS[key][color]) TINTS[key][color] = makeTinted(IMG[key], color);
    return TINTS[key][color];
  }

  function loadAllAssets() {
    return Promise.all(
      Object.entries(ASSET_URLS).map(
        ([k, url]) =>
          new Promise((resolve, reject) => {
            const im = new Image();
            im.onload = () => {
              IMG[k] = im;
              resolve();
            };
            im.onerror = () => reject(new Error(`Failed to load ${url}`));
            im.src = url;
          })
      )
    );
  }

  // ---------------- High-Energy Motion Graphics Primitives ----------------

  function fillBg(c, color) {
    c.fillStyle = color;
    c.fillRect(0, 0, W, H);
  }

  function drawMovingGrid(c, t, color = 'rgba(24,17,15,0.075)', step = 76, vx = 180, vy = 90) {
    const ox = (t * vx) % step;
    const oy = (t * vy) % step;
    c.save();
    c.strokeStyle = color;
    c.lineWidth = 1.6;
    c.beginPath();
    for (let x = ox - step; x <= W + step; x += step) {
      c.moveTo(x, 0);
      c.lineTo(x, H);
    }
    for (let y = oy - step; y <= H + step; y += step) {
      c.moveTo(0, y);
      c.lineTo(W, y);
    }
    c.stroke();
    c.restore();
  }

  function drawMarqueeTape(c, y, t, speed, bg, fg, text, angle = 0) {
    c.save();
    c.translate(W / 2, y);
    c.rotate(angle);
    c.fillStyle = bg;
    c.fillRect(-W * 0.75, -24, W * 1.5, 48);
    c.fillStyle = fg;
    c.font = `900 24px ${FONT_MONO}`;
    c.textBaseline = 'middle';
    const rep = `${text}   ///   `;
    const tw = c.measureText(rep).width;
    const offset = ((t * speed) % tw + tw) % tw;
    for (let x = -W * 0.75 - tw + offset; x < W * 0.75 + tw; x += tw) {
      c.fillText(rep, x, 1);
    }
    c.restore();
  }

  function drawFlyingChips(c, t, seed, count, colors, dirX = -1) {
    const rng = mulberry(seed);
    c.save();
    for (let i = 0; i < count; i++) {
      const spd = 480 + rng() * 1400;
      const baseX = rng() * W;
      const baseY = rng() * H;
      const x = ((baseX + t * spd * dirX) % (W + 240) + (W + 240)) % (W + 240) - 120;
      const y = baseY + Math.sin(t * 7 + i) * 28;
      const sz = 10 + rng() * 26;
      c.save();
      c.translate(x, y);
      c.rotate(t * (3 + rng() * 6) + i);
      c.fillStyle = colors[i % colors.length];
      c.globalAlpha = 0.55 + rng() * 0.4;
      const kind = i % 3;
      if (kind === 0) {
        c.fillRect(-sz, -sz * 0.25, sz * 2, sz * 0.5);
      } else if (kind === 1) {
        c.beginPath();
        c.moveTo(0, -sz);
        c.lineTo(sz * 0.9, sz * 0.7);
        c.lineTo(-sz * 0.9, sz * 0.7);
        c.closePath();
        c.fill();
      } else {
        c.strokeStyle = colors[i % colors.length];
        c.lineWidth = 3.5;
        c.beginPath();
        c.moveTo(-sz * 0.6, 0); c.lineTo(sz * 0.6, 0);
        c.moveTo(0, -sz * 0.6); c.lineTo(0, sz * 0.6);
        c.stroke();
      }
      c.restore();
    }
    c.restore();
  }

  function drawSunburst(c, cx, cy, rays, innerR, outerR, rot, color, alpha = 0.18) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.fillStyle = color;
    c.globalAlpha = alpha;
    const step = (Math.PI * 2) / rays;
    for (let i = 0; i < rays; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.42;
      c.beginPath();
      c.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
      c.lineTo(Math.cos(a0) * outerR, Math.sin(a0) * outerR);
      c.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
      c.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR);
      c.closePath();
      c.fill();
    }
    c.restore();
  }

  function drawPlus(c, x, y, r, color, lw = 3.5) {
    c.save();
    c.strokeStyle = color;
    c.lineWidth = lw;
    c.beginPath();
    c.moveTo(x - r, y); c.lineTo(x + r, y);
    c.moveTo(x, y - r); c.lineTo(x, y + r);
    c.stroke();
    c.restore();
  }

  function drawBarcode(c, x, y, w, h, seed, color) {
    const rng = mulberry(seed);
    c.save();
    c.fillStyle = color;
    let cur = 0;
    while (cur < w) {
      const bw = 2 + Math.floor(rng() * 8);
      const gap = 2 + Math.floor(rng() * 5);
      if (cur + bw <= w) c.fillRect(x + cur, y, bw, h);
      cur += bw + gap;
    }
    c.restore();
  }

  function drawHalftone(c, cx, cy, radius, spacing, color, alpha = 0.22) {
    c.save();
    c.fillStyle = color;
    c.globalAlpha = alpha;
    for (let y = -radius; y <= radius; y += spacing) {
      for (let x = -radius; x <= radius; x += spacing) {
        const d = Math.hypot(x, y);
        if (d < radius) {
          const r = (1 - d / radius) * (spacing * 0.37);
          c.beginPath();
          c.arc(cx + x, cy + y, r, 0, Math.PI * 2);
          c.fill();
        }
      }
    }
    c.restore();
  }

  function drawSpeedLines(c, cx, cy, count, innerR, outerR, rot, color, seed, width = 5) {
    const rng = mulberry(seed);
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.strokeStyle = color;
    c.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.08;
      const r0 = innerR + rng() * (outerR - innerR) * 0.3;
      const r1 = outerR * (0.75 + rng() * 0.45);
      c.lineWidth = width * (0.45 + rng() * 1.25);
      c.globalAlpha = 0.4 + rng() * 0.6;
      c.beginPath();
      c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      c.stroke();
    }
    c.restore();
  }

  function drawShutterFlash(c, localT, duration = 0.085, color = PAL.cream) {
    if (localT < 0 || localT > duration) return;
    const a = 1 - localT / duration;
    c.save();
    c.globalAlpha = a * 0.92;
    c.fillStyle = color;
    c.fillRect(0, 0, W, H);
    c.restore();
  }

  // Dramatic 1-frame high-contrast anime impact frame (black/white/tangerine burst!)
  function drawAnimeImpactFrame(c, cx, cy, accent = PAL.tangerine) {
    fillBg(c, PAL.ink);
    drawSunburst(c, cx, cy, 28, 80, 1400, 0.2, PAL.cream, 0.95);
    c.save();
    c.strokeStyle = accent;
    c.lineWidth = 22;
    c.beginPath();
    c.arc(cx, cy, 320, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }

  function drawSprite(c, key, cx, cy, targetH, opts = {}) {
    const im = opts.tint ? getTint(key, opts.tint) : IMG[key];
    if (!im) return;
    const aspect = im.width / im.height;
    const drawH = targetH;
    const drawW = targetH * aspect;

    c.save();
    c.translate(cx, cy);
    if (opts.rot) c.rotate(opts.rot);
    if (opts.shearX || opts.shearY) {
      c.transform(1, opts.shearY || 0, opts.shearX || 0, 1, 0, 0);
    }
    const sx = (opts.flipX ? -1 : 1) * (opts.scaleX || 1);
    const sy = opts.scaleY || 1;
    c.scale(sx, sy);

    if (opts.shadowColor && !opts.tint) {
      const sh = getTint(key, opts.shadowColor);
      c.save();
      c.globalAlpha = opts.shadowAlpha ?? 0.92;
      c.drawImage(sh, -drawW / 2 + (opts.shadowDx ?? 18), -drawH / 2 + (opts.shadowDy ?? 14), drawW, drawH);
      c.restore();
    }

    if (opts.stickerColor && !opts.tint) {
      const st = getTint(key, opts.stickerColor);
      const r = opts.stickerWidth || 8;
      for (const [ox, oy] of [[-r, 0], [r, 0], [0, -r], [0, r], [-r * 0.7, -r * 0.7], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7]]) {
        c.drawImage(st, -drawW / 2 + ox, -drawH / 2 + oy, drawW, drawH);
      }
    }

    if (opts.alpha !== undefined) c.globalAlpha = opts.alpha;
    c.drawImage(im, -drawW / 2, -drawH / 2, drawW, drawH);
    c.restore();
  }

  // Multi-frame velocity smear trail (gives still anime sprites intense sakuga motion!)
  function drawSmearTrail(c, key, cx, cy, targetH, dx, dy, colors, opts = {}) {
    for (let i = colors.length; i >= 1; i--) {
      const f = i / colors.length;
      drawSprite(c, key, cx - dx * f, cy - dy * f, targetH * (1 - f * 0.04), {
        ...opts,
        tint: colors[i - 1],
        alpha: (1 - f * 0.72) * 0.65,
        stickerColor: null,
        shadowColor: null,
      });
    }
  }

  // Directional chromatic split (Tangerine left + Mint right!)
  function drawWithChromaticSplit(c, splitPx, drawScene) {
    if (splitPx <= 0.8) {
      drawScene(c);
      return;
    }
    bctx.clearRect(0, 0, W, H);
    drawScene(bctx);
    c.drawImage(buf, 0, 0);

    // Tangerine left echo
    chCtx.clearRect(0, 0, W, H);
    chCtx.drawImage(buf, 0, 0);
    chCtx.globalCompositeOperation = 'source-atop';
    chCtx.fillStyle = PAL.tangerine;
    chCtx.fillRect(0, 0, W, H);
    chCtx.globalCompositeOperation = 'source-over';
    c.save();
    c.globalCompositeOperation = 'screen';
    c.globalAlpha = 0.34;
    c.drawImage(chBuf, -splitPx, -splitPx * 0.25);

    // Mint right echo
    chCtx.clearRect(0, 0, W, H);
    chCtx.drawImage(buf, 0, 0);
    chCtx.globalCompositeOperation = 'source-atop';
    chCtx.fillStyle = PAL.mint;
    chCtx.fillRect(0, 0, W, H);
    chCtx.globalCompositeOperation = 'source-over';
    c.drawImage(chBuf, splitPx, splitPx * 0.25);
    c.restore();
  }

  function drawUITicks(c, t, cut, lightBg = false) {
    const fg = lightBg ? PAL.ink : PAL.cream;
    const accent = lightBg ? PAL.tangerine : PAL.peach;
    const frm = Math.min(360, Math.floor(t * 24) + 1);
    const bp = beatPulse(t, 12);

    c.save();
    c.strokeStyle = fg;
    c.fillStyle = fg;
    c.lineWidth = 2.4;

    const m = 30 - bp * 6; // Viewfinder brackets pulse outward on every beat!
    const bl = 28;
    c.globalAlpha = 0.82;
    c.beginPath();
    c.moveTo(m, m + bl); c.lineTo(m, m); c.lineTo(m + bl, m);
    c.moveTo(W - m - bl, m); c.lineTo(W - m, m); c.lineTo(W - m, m + bl);
    c.moveTo(m, H - m - bl); c.lineTo(m, H - m); c.lineTo(m + bl, H - m);
    c.moveTo(W - m - bl, H - m); c.lineTo(W - m, H - m); c.lineTo(W - m, H - m - bl);
    c.stroke();

    c.font = `700 18px ${FONT_MONO}`;
    c.textBaseline = 'top';
    c.textAlign = 'left';
    c.globalAlpha = 0.9;
    c.fillText(`NEON // TURBO POP   CUT ${String(cut.id).padStart(2, '0')}/13`, 70, 34);

    c.fillStyle = accent;
    c.textAlign = 'right';
    c.fillText(`${cut.label}   ${t.toFixed(2)}s`, W - 70, 34);

    c.fillStyle = fg;
    c.textBaseline = 'bottom';
    c.textAlign = 'left';
    c.globalAlpha = 0.8;
    c.fillText(`FRM ${String(frm).padStart(3, '0')}/360 · 132BPM · 24FPS`, 70, H - 34);

    // Beat equalizer ticks bottom-right
    const eqX = W - 340;
    const eqY = H - 34;
    for (let i = 0; i < 6; i++) {
      const h = 6 + (bp * 22 + Math.abs(Math.sin(t * 18 + i * 1.1)) * 12);
      c.fillStyle = i % 2 === 0 ? accent : fg;
      c.fillRect(eqX + i * 11, eqY - h, 6, h);
    }

    const barW = 190;
    const barX = W - 70 - barW;
    const barY = H - 44;
    c.globalAlpha = 0.25;
    c.fillStyle = fg;
    c.fillRect(barX, barY, barW, 6);
    c.globalAlpha = 0.95;
    c.fillStyle = accent;
    c.fillRect(barX, barY, barW * (t / DUR), 6);
    c.restore();
  }

  // ---------------- 13 TURBO CUTS ----------------

  function renderCut01(c, p, localT, t) {
    // 0.00 - 1.00s: Explosive editorial opener + orbiting rings + L-I-K-K-A hammer punch
    const bp = beatPulse(t);
    fillBg(c, PAL.cream);
    drawMovingGrid(c, t, 'rgba(24,17,15,0.08)', 72, 240, 120);
    drawSunburst(c, W / 2, H / 2, 20, 120, 1250, t * 1.4, PAL.apricot, 0.32);
    drawHalftone(c, W / 2, H / 2, 540 + bp * 40, 26, PAL.peach, 0.25);

    // Whip-zoom out into Cut 02 at end
    const whipZ = 1 + ei4(seg(p, 0.85, 1.0)) * 2.2;
    c.save();
    c.translate(W / 2, H / 2);
    c.scale(whipZ, whipZ);
    c.translate(-W / 2, -H / 2);

    // Massive tangerine circle slams in with elastic overshoot & beat pump
    const circleS = backOut(seg(p, 0.0, 0.2), 2.1) * (1 + bp * 0.06);
    c.save();
    c.translate(W / 2, H / 2);
    c.scale(circleS, circleS);
    c.fillStyle = PAL.tangerine;
    c.beginPath();
    c.arc(0, 0, 350, 0, Math.PI * 2);
    c.fill();

    // Fast counter-rotating concentric editorial rings
    c.strokeStyle = PAL.ink;
    c.lineWidth = 12;
    c.beginPath();
    c.arc(0, 0, 392, p * 6.5, p * 6.5 + 2.7);
    c.stroke();
    c.beginPath();
    c.arc(0, 0, 392, p * 6.5 + Math.PI, p * 6.5 + Math.PI + 2.2);
    c.stroke();

    c.strokeStyle = PAL.coral;
    c.lineWidth = 7;
    c.setLineDash([34, 16]);
    c.beginPath();
    c.arc(0, 0, 442, -p * 5.0, Math.PI * 2 - p * 5.0);
    c.stroke();
    c.setLineDash([]);
    c.restore();

    // High-speed kinetic marquee tapes top & bottom
    const tapeSlide = eo5(seg(p, 0.04, 0.26));
    drawMarqueeTape(c, lerp(80, 155, tapeSlide), t, 760, PAL.ink, PAL.apricot, 'NEON // APRICOT POP // FULL SPEED', -0.015);
    drawMarqueeTape(c, lerp(H - 80, H - 155, tapeSlide), t, -760, PAL.ink, PAL.cream, 'EDITION 04 // STREETWEAR REVEAL // 132BPM', -0.015);

    drawFlyingChips(c, t, 101, 22, [PAL.tangerine, PAL.ink, PAL.peach], -1);

    // N-E-O-N letters slam in violently one by one
    const letters = ['N', 'E', 'O', 'N'];
    c.save();
    c.font = `900 285px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const startX = W / 2 - 360;
    const stepX = 240;
    letters.forEach((ch, idx) => {
      const lp = seg(p, 0.1 + idx * 0.1, 0.2 + idx * 0.1);
      if (lp <= 0) return;
      const sc = lerp(2.8, 1.0, eo5(lp)) * (1 + bp * 0.05);
      const rot = lerp((idx % 2 === 0 ? -0.22 : 0.22), 0, eo5(lp));
      c.save();
      c.translate(startX + idx * stepX, H / 2 + 12);
      c.rotate(rot);
      c.scale(sc, sc);
      c.fillStyle = PAL.ink;
      c.fillText(ch, 12, 12);
      c.fillStyle = idx === 2 ? PAL.gold : PAL.cream;
      c.fillText(ch, 0, 0);
      c.lineWidth = 9;
      c.strokeStyle = PAL.ink;
      c.strokeText(ch, 0, 0);
      c.restore();
    });
    c.restore();

    c.restore();
    drawShutterFlash(c, localT, 0.075, PAL.tangerine);
  }

  function renderCut02(c, p, localT, t) {
    // 1.00 - 2.00s: Porthole Eye Zoom + Anime Iris Gleam + 1-Frame Impact -> Violent Shatter!
    const shatterStart = 0.62;
    const shatterP = seg(p, shatterStart, 1.0);

    // 1-frame high-contrast anime impact frame right at shatter trigger!
    if (p >= shatterStart - 0.045 && p < shatterStart) {
      drawAnimeImpactFrame(c, W / 2, H / 2, PAL.tangerine);
      return;
    }

    fillBg(c, PAL.ink);
    drawMovingGrid(c, t, 'rgba(255,211,168,0.06)', 76, -260, 140);

    if (shatterP <= 0) {
      drawSpeedLines(c, W / 2, H / 2, 48, 360, 1080, t * 4.2, PAL.tangerine, 201, 5);

      const portholeR = lerp(470, 375, eo5(seg(p, 0, 0.2))) * (1 + beatPulse(t) * 0.045);
      c.save();
      c.beginPath();
      c.arc(W / 2, H / 2, portholeR, 0, Math.PI * 2);
      c.clip();

      const eyeImg = IMG.eye;
      // Sharp snap-zoom right before shatter
      const zoom = lerp(1.0, 1.38, eo(seg(p, 0, 0.58))) + ei(seg(p, 0.45, 0.58)) * 0.25;
      const panY = lerp(34, -26, eo5(seg(p, 0.05, 0.55)));
      const dw = 1040 * zoom;
      const dh = (dw * eyeImg.height) / eyeImg.width;
      c.drawImage(eyeImg, W / 2 - dw / 2 + 24, H / 2 - dh / 2 + panY, dw, dh);

      // Anime iris star-gleam flash!
      const gleamP = seg(p, 0.32, 0.56);
      if (gleamP > 0) {
        const gs = Math.sin(gleamP * Math.PI) * 190;
        c.save();
        c.translate(W / 2 + 12, H / 2 + 18);
        c.rotate(gleamP * 0.9);
        c.fillStyle = PAL.cream;
        c.globalAlpha = 0.92;
        c.beginPath();
        c.moveTo(0, -gs); c.lineTo(gs * 0.12, -gs * 0.12);
        c.lineTo(gs, 0); c.lineTo(gs * 0.12, gs * 0.12);
        c.lineTo(0, gs); c.lineTo(-gs * 0.12, gs * 0.12);
        c.lineTo(-gs, 0); c.lineTo(-gs * 0.12, -gs * 0.12);
        c.closePath();
        c.fill();
        c.restore();
      }
      c.restore();

      // Rotating HUD porthole rings
      c.strokeStyle = PAL.tangerine;
      c.lineWidth = 16;
      c.beginPath();
      c.arc(W / 2, H / 2, portholeR, 0, Math.PI * 2);
      c.stroke();

      c.strokeStyle = PAL.mint;
      c.lineWidth = 5;
      c.beginPath();
      c.arc(W / 2, H / 2, portholeR + 42, p * 7.5, p * 7.5 + Math.PI * 1.1);
      c.stroke();

      drawPlus(c, W / 2 - 510, H / 2, 22, PAL.cream, 4);
      drawPlus(c, W / 2 + 510, H / 2, 22, PAL.cream, 4);
    } else {
      // Explosive 56-shard radial glass blast + shockwave ring!
      c.save();
      c.strokeStyle = PAL.cream;
      c.lineWidth = 24 * (1 - shatterP);
      c.globalAlpha = 1 - shatterP;
      c.beginPath();
      c.arc(W / 2, H / 2, 220 + eo5(shatterP) * 1150, 0, Math.PI * 2);
      c.stroke();
      c.restore();

      drawSpeedLines(c, W / 2, H / 2, 64, 140, 1200, shatterP * 5, PAL.apricot, 209, 6);

      const rng = mulberry(202);
      for (let i = 0; i < 56; i++) {
        const a = (i / 56) * Math.PI * 2 + (rng() - 0.5) * 0.26;
        const dist = eo5(shatterP) * (280 + rng() * 1350);
        const sx = W / 2 + Math.cos(a) * dist;
        const sy = H / 2 + Math.sin(a) * dist;
        const sz = 55 + rng() * 190;
        c.save();
        c.translate(sx, sy);
        c.rotate(a + shatterP * (rng() - 0.5) * 8.0);
        c.fillStyle = [PAL.tangerine, PAL.apricot, PAL.cream, PAL.coral, PAL.mint][i % 5];
        c.beginPath();
        c.moveTo(-sz, -sz * 0.34);
        c.lineTo(sz * 0.9, 0);
        c.lineTo(-sz * 0.18, sz * 0.55);
        c.closePath();
        c.fill();
        c.restore();
      }
    }
    drawShutterFlash(c, localT, 0.075, PAL.cream);
  }

  function renderCut03(c, p, localT, t) {
    // 2.00 - 3.10s: Hyper Power-Slide across baseline with 4-layer velocity smear & whip-pan out!
    fillBg(c, PAL.ink);
    const whip = ei4(seg(p, 0.84, 1.0));
    const bp = beatPulse(t);

    c.save();
    c.translate(-whip * W * 1.25, 0);
    // Subtle dynamic camera tilt following slide momentum
    c.translate(W / 2, H / 2);
    c.rotate(lerp(-0.045, 0.025, speedRamp(p)));
    c.scale(1.06 + bp * 0.04, 1.06 + bp * 0.04);
    c.translate(-W / 2, -H / 2);

    drawMovingGrid(c, t, 'rgba(255,155,84,0.08)', 80, -900, 0);
    drawHalftone(c, W * 0.5, H * 0.45, 660, 28, PAL.tangerine, 0.18);

    // Enormous kinetic NEON typography with parallax drift
    const textX = W / 2 + lerp(160, -140, speedRamp(p));
    c.save();
    c.font = `900 440px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = 'rgba(255,90,38,0.22)';
    c.fillText('NEON', textX + 20, H * 0.42 + 16);
    c.lineWidth = 10;
    c.strokeStyle = PAL.cream;
    c.strokeText('NEON', textX, H * 0.42);
    c.restore();

    // Baseline glowing rail + sparks
    c.fillStyle = PAL.tangerine;
    c.fillRect(-150, H * 0.72, W + 300, 16);
    c.fillStyle = PAL.gold;
    c.fillRect(-150, H * 0.738, W + 300, 5);

    // Hyper-ramped slide motion: blasts in fast, slow-mo hero slide mid-screen, whips out!
    const rp = speedRamp(p);
    const charX = lerp(-360, W * 0.85, rp);
    const charY = H * 0.55;
    const velocity = p < 0.25 ? 1.0 : p > 0.8 ? 1.2 : 0.35;

    // Intense anime speed-streaks across entire frame
    for (let i = 0; i < 34; i++) {
      const sy = 90 + i * 28;
      const slen = 280 + ((i * 113) % 620);
      const sx = ((charX - slen - i * 95) % (W + 800) + (W + 800)) % (W + 800) - 400;
      c.fillStyle = [PAL.tangerine, PAL.apricot, PAL.cream, PAL.coral][i % 4];
      c.globalAlpha = i % 3 === 0 ? 0.85 : 0.42;
      c.fillRect(sx, sy, slen, i % 3 === 0 ? 7 : 3);
    }
    c.globalAlpha = 1;

    // 4-layer colored velocity smear trail!
    drawSmearTrail(c, 'slide', charX, charY, 555, 190 * velocity + 55, 0, [PAL.coral, PAL.tangerine, PAL.peach, PAL.cream], {
      rot: -0.05,
      shearX: -0.18 * velocity,
    });

    // Main hero sprite with dynamic velocity shear!
    drawSprite(c, 'slide', charX, charY, 555, {
      rot: lerp(-0.1, 0.03, rp),
      shearX: -0.16 * velocity,
      stickerColor: PAL.cream,
      stickerWidth: 8,
      shadowColor: PAL.tangerine,
      shadowDx: -20,
      shadowDy: 12,
    });

    // Kicked-up fiery sparks & flying letter debris
    const rng = mulberry(303);
    for (let i = 0; i < 42; i++) {
      const sp = (p * 2.6 + rng()) % 1;
      const px = charX + 200 - sp * (360 + rng() * 520);
      const py = H * 0.72 - Math.sin(sp * Math.PI) * (70 + rng() * 260);
      c.save();
      c.translate(px, py);
      c.rotate(sp * 10 + i);
      c.fillStyle = [PAL.gold, PAL.tangerine, PAL.cream, PAL.coral][i % 4];
      c.fillRect(-14, -4, 28, 8);
      c.restore();
    }

    drawFlyingChips(c, t, 309, 18, [PAL.cream, PAL.tangerine, PAL.gold], -1);
    c.restore();

    // Whip-pan speed-blur bars on exit
    if (whip > 0.05) {
      c.save();
      c.fillStyle = PAL.tangerine;
      c.globalAlpha = whip * 0.7;
      for (let i = 0; i < 8; i++) {
        c.fillRect(W * (1 - whip * 1.4), i * 140, W * 0.6, 55);
      }
      c.restore();
    }
    drawShutterFlash(c, localT, 0.075, PAL.cream);
  }

  function renderCut04(c, p, localT, t) {
    // 3.10 - 4.00s: Explosive Staggered Triptych with beat-pumping panels & racing vertical type!
    const bp = beatPulse(t);
    fillBg(c, PAL.ink);

    // Super-fast vertical scrolling background text
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate(-Math.PI / 2);
    c.font = `900 240px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = 'rgba(255,155,84,0.32)';
    const scroll = ((p * 1600) % 1400) - 700;
    c.fillText('PEACH PULSE   PEACH PULSE   PEACH PULSE', scroll, 0);
    c.restore();

    const panels = [
      { bg: PAL.tangerine, sprite: 'slide', ghost: PAL.ink, label: '01 // TAKEOFF', delay: 0.0, h: 520, dir: 1 },
      { bg: PAL.inkSoft, sprite: 'flip', ghost: PAL.tangerine, label: '02 // TUCK', delay: 0.1, h: 560, dir: -1 },
      { bg: PAL.apricot, sprite: 'vault', ghost: PAL.coral, label: '03 // LANDING', delay: 0.2, h: 545, dir: 1 },
    ];

    const pw = (W - 140) / 3;
    const gap = 28;
    panels.forEach((pn, i) => {
      const pp = backOut(seg(p, pn.delay, pn.delay + 0.28), 1.4);
      const x0 = 42 + i * (pw + gap);
      const y0 = 100;
      const ph = H - 200;

      c.save();
      // Alternating top-down / bottom-up panel slam!
      const slideY = pn.dir > 0 ? (1 - pp) * -H : (1 - pp) * H;
      c.translate(0, slideY);

      c.beginPath();
      c.rect(x0, y0, pw, ph);
      c.clip();

      c.fillStyle = pn.bg;
      c.fillRect(x0, y0, pw, ph);
      drawSunburst(c, x0 + pw / 2, y0 + ph * 0.48, 16, 40, 560, t * (2.5 * pn.dir), pn.ghost, 0.22);

      // Active stroboscopic zoom-pulse & double exposure
      const strobScale = 1 + bp * 0.1 + Math.sin(p * Math.PI * 4 + i * 2) * 0.04;
      const bob = Math.sin(p * Math.PI * 5 + i * 1.7) * 26;
      const rot = Math.sin(p * Math.PI * 3 + i) * 0.08;

      drawSmearTrail(c, pn.sprite, x0 + pw / 2, y0 + ph * 0.48 + bob, pn.h * strobScale, -24 * pn.dir, 28, [pn.ghost, PAL.cream], { rot });
      drawSprite(c, pn.sprite, x0 + pw / 2, y0 + ph * 0.48 + bob, pn.h * strobScale, {
        rot,
        stickerColor: PAL.cream,
        stickerWidth: 7,
      });

      const labelCol = i === 1 ? PAL.cream : PAL.ink;
      c.fillStyle = labelCol;
      c.font = `900 30px ${FONT_MONO}`;
      c.fillText(pn.label, x0 + 24, y0 + ph - 26);
      drawBarcode(c, x0 + pw - 165, y0 + ph - 54, 140, 32, 404 + i, labelCol);

      c.restore();

      c.save();
      c.translate(0, slideY);
      c.strokeStyle = PAL.cream;
      c.lineWidth = 5;
      c.strokeRect(x0, y0, pw, ph);
      c.restore();
    });

    drawShutterFlash(c, localT, 0.07, PAL.apricot);
  }

  function renderCut05(c, p, localT, t) {
    // 4.00 - 5.10s: Dual Counter-Rotating 3D Rings -> Explosive Snap-Zoom Portrait!
    const bp = beatPulse(t);
    const zoomStart = 0.58;

    if (p < zoomStart) {
      fillBg(c, PAL.ink);
      drawSpeedLines(c, W / 2, H / 2, 56, 220, 1150, t * 5.2, PAL.tangerine, 501, 5);
      drawHalftone(c, W / 2, H / 2, 600, 28, PAL.coral, 0.16);

      const ringText = 'NO BRAKES // NO LIMITS // NEON // ';
      const scatter = ei(seg(p, 0.36, zoomStart));

      const drawRing = (front, tiltAngle, rxBase, ryBase, dir, colFront, colBack, size) => {
        c.save();
        c.translate(W / 2, H / 2);
        c.rotate(tiltAngle);
        c.font = `900 ${size}px ${FONT_DISPLAY}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        for (let i = 0; i < ringText.length; i++) {
          const a = (i / ringText.length) * Math.PI * 2 + p * 5.4 * dir;
          const depth = Math.sin(a);
          if ((front && depth < 0) || (!front && depth >= 0)) continue;
          const rx = rxBase + scatter * 900;
          const ry = ryBase + scatter * 480;
          const px = Math.cos(a) * rx;
          const py = Math.sin(a) * ry;
          c.save();
          c.translate(px, py);
          const sc = 1 + depth * 0.45;
          c.scale(sc, sc);
          c.fillStyle = front ? colFront : colBack;
          c.globalAlpha = front ? 0.96 : 0.45;
          c.fillText(ringText[i], 0, 0);
          c.restore();
        }
        c.restore();
      };

      drawRing(false, -0.18, 520, 190, 1, PAL.cream, PAL.tangerine, 76);
      drawRing(false, 0.22, 620, 230, -0.8, PAL.apricot, PAL.coral, 52);

      // Leaping sprite with trail & energetic zoom toward lens
      const lp = eo(seg(p, 0, zoomStart));
      const leapH = lerp(420, 880, lp) * (1 + bp * 0.06);
      const lrot = lerp(-0.26, 0.24, lp);
      drawSmearTrail(c, 'vault', W / 2, lerp(H * 0.68, H * 0.46, lp), leapH, 0, -90, [PAL.coral, PAL.tangerine, PAL.apricot], { rot: lrot });
      drawSprite(c, 'vault', W / 2, lerp(H * 0.68, H * 0.46, lp), leapH, {
        rot: lrot,
        stickerColor: PAL.cream,
        stickerWidth: 9,
        shadowColor: PAL.tangerine,
        shadowDx: 18,
        shadowDy: 14,
      });

      drawRing(true, -0.18, 520, 190, 1, PAL.cream, PAL.tangerine, 76);
      drawRing(true, 0.22, 620, 230, -0.8, PAL.apricot, PAL.coral, 52);
    } else {
      // Violent snap-zoom onto her exact smiling portrait!
      const zp = seg(p, zoomStart, 1.0);
      const snap = backOut(seg(zp, 0, 0.42), 1.8);
      fillBg(c, PAL.apricot);
      drawSunburst(c, W / 2, H / 2, 24, 100, 1300, t * 2.8, PAL.peach, 0.42);
      drawSpeedLines(c, W / 2, H / 2, 62, 240, 1100, t * 5.0, PAL.tangerine, 505, 7);
      drawSpeedLines(c, W / 2, H / 2, 32, 280, 1050, -t * 4.0, PAL.cream, 506, 5);

      // Pulsing editorial halo
      c.fillStyle = PAL.cream;
      c.beginPath();
      c.arc(W / 2, H * 0.54, lerp(260, 445, snap) * (1 + bp * 0.05), 0, Math.PI * 2);
      c.fill();

      c.strokeStyle = PAL.tangerine;
      c.lineWidth = 10;
      c.setLineDash([36, 18]);
      c.beginPath();
      c.arc(W / 2, H * 0.54, 470, t * 4, t * 4 + Math.PI * 2);
      c.stroke();
      c.setLineDash([]);

      drawSprite(c, 'bust', W / 2, lerp(H * 0.72, H * 0.56, snap), lerp(760, 1220, snap) * (1 + bp * 0.04), {
        rot: lerp(-0.1, 0.02, snap),
        stickerColor: PAL.cream,
        stickerWidth: 11,
        shadowColor: PAL.tangerine,
        shadowDx: 22,
        shadowDy: 16,
      });

      drawFlyingChips(c, t, 555, 24, [PAL.tangerine, PAL.cream, PAL.coral], 1);
      drawShutterFlash(c, zp, 0.09, PAL.cream);
    }
    drawShutterFlash(c, localT, 0.075, PAL.tangerine);
  }

  function renderCut06(c, p, localT, t) {
    // 5.10 - 6.00s: Editorial JUMP Vault with 1-Frame Palm Impact, Wave-Rebound Letters & Flying Sparks!
    const hitT = 0.42;
    if (p >= hitT - 0.035 && p < hitT) {
      drawAnimeImpactFrame(c, W * 0.42, H * 0.52, PAL.tangerine);
      return;
    }

    fillBg(c, PAL.cream);
    drawMovingGrid(c, t, 'rgba(24,17,15,0.075)', 72, 320, 0);

    // Dynamic diagonal tangerine slash slamming down
    const slashW = 1 + beatPulse(t) * 0.12;
    c.save();
    c.translate(W * 0.52, H / 2);
    c.scale(slashW, 1);
    c.translate(-W * 0.52, -H / 2);
    c.fillStyle = PAL.tangerine;
    c.beginPath();
    c.moveTo(W * 0.58, 0);
    c.lineTo(W * 0.79, 0);
    c.lineTo(W * 0.44, H);
    c.lineTo(W * 0.23, H);
    c.closePath();
    c.fill();
    c.restore();

    // Individual letter wave-compression & elastic rebound under her palm!
    const word = ['J', 'U', 'M', 'P'];
    const baseXs = [W * 0.26, W * 0.42, W * 0.59, W * 0.75];
    c.save();
    c.font = `900 410px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    word.forEach((ch, idx) => {
      const delay = idx * 0.045;
      const dt = p - (hitT + delay);
      const squash = Math.exp(-Math.pow(dt * 8, 2));
      const bounce = dt > 0 ? Math.sin(dt * 34) * Math.exp(-dt * 8) * 0.14 : 0;
      const sy = 1 - squash * 0.34 + bounce;
      const sx = 1 + squash * 0.2 - bounce * 0.55;
      c.save();
      c.translate(baseXs[idx], H * 0.65);
      c.scale(sx, sy);
      c.fillStyle = PAL.ink;
      c.fillText(ch, 0, 0);
      c.restore();
    });
    c.restore();

    // Aggressive speed-ramped vault arc across JUMP
    const vp = speedRamp(p);
    const vx = lerp(W * 0.1, W * 0.92, vp);
    const vy = H * 0.45 - Math.sin(vp * Math.PI) * 235;
    const vrot = lerp(-0.28, 0.34, vp);

    drawSmearTrail(c, 'vault', vx, vy, 610, 120, -45, [PAL.coral, PAL.tangerine, PAL.apricot], { rot: vrot, shearX: -0.14 });
    drawSprite(c, 'vault', vx, vy, 610, {
      rot: vrot,
      shearX: -0.12,
      stickerColor: PAL.cream,
      stickerWidth: 10,
      shadowColor: PAL.ink,
      shadowDx: 18,
      shadowDy: 18,
      shadowAlpha: 0.38,
    });

    // Double shockwave + flying impact sparks right under her palm!
    if (p >= hitT) {
      const rp = seg(p, hitT, 0.88);
      for (let k = 0; k < 2; k++) {
        const rpk = clamp(rp * 1.2 - k * 0.15, 0, 1);
        c.save();
        c.strokeStyle = k === 0 ? PAL.tangerine : PAL.ink;
        c.lineWidth = 12 * (1 - rpk);
        c.globalAlpha = 1 - rpk;
        c.beginPath();
        c.ellipse(W * 0.36, H * 0.52, 70 + eo5(rpk) * 340, 26 + eo5(rpk) * 110, 0, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }
      const rng = mulberry(606);
      for (let i = 0; i < 20; i++) {
        const a = -Math.PI * rng();
        const d = eo5(rp) * (140 + rng() * 380);
        c.fillStyle = i % 2 === 0 ? PAL.tangerine : PAL.ink;
        c.globalAlpha = 1 - rp;
        c.fillRect(W * 0.36 + Math.cos(a) * d, H * 0.52 + Math.sin(a) * d, 18, 7);
      }
      c.globalAlpha = 1;
    }

    drawShutterFlash(c, localT, 0.07, PAL.ink);
  }

  function renderCut07(c, p, localT, t) {
    // 6.00 - 7.00s: Hyper Diagonal Strobe Backflip (5 gradient ghost echoes + pulsing stripe + 180° FLIP!)
    const bp = beatPulse(t);
    fillBg(c, PAL.apricot);
    drawMovingGrid(c, t, 'rgba(24,17,15,0.08)', 76, 360, -240);

    // Pulsing sharp black diagonal band
    const bandGrow = bp * 42;
    c.save();
    c.fillStyle = PAL.ink;
    c.beginPath();
    c.moveTo(0, H * 0.72 - bandGrow);
    c.lineTo(W, H * 0.02 - bandGrow);
    c.lineTo(W, H * 0.38 + bandGrow);
    c.lineTo(0, H * 1.08 + bandGrow);
    c.closePath();
    c.fill();
    c.restore();

    // Outlined giant FLIP rotating 180° with beat pulse
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate(lerp(0, Math.PI, eio(p)));
    const fsc = 1 + bp * 0.08;
    c.scale(fsc, fsc);
    c.font = `900 300px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.lineWidth = 11;
    c.strokeStyle = PAL.cream;
    c.strokeText('FLIP', 0, 0);
    c.restore();

    // 5-frame vivid stroboscopic ghost ribbon along diagonal arc
    const ghosts = [
      { offset: -0.22, tint: PAL.mint, alpha: 0.32 },
      { offset: -0.16, tint: PAL.coral, alpha: 0.48 },
      { offset: -0.1, tint: PAL.tangerine, alpha: 0.65 },
      { offset: -0.05, tint: PAL.gold, alpha: 0.8 },
      { offset: 0.0, tint: null, alpha: 1.0 },
    ];
    ghosts.forEach((g) => {
      const gp = clamp(p + g.offset, 0, 1);
      const rp = eio(gp);
      const gx = lerp(W * 0.16, W * 0.84, rp);
      const gy = lerp(H * 0.76, H * 0.24, rp) - Math.sin(rp * Math.PI) * 135;
      const grot = lerp(-0.5, Math.PI * 1.65, rp);
      drawSprite(c, 'flip', gx, gy, 550 * (1 + bp * 0.05), {
        rot: grot,
        tint: g.tint,
        alpha: g.alpha,
        stickerColor: g.tint ? null : PAL.cream,
        stickerWidth: 9,
      });
    });

    drawFlyingChips(c, t, 707, 20, [PAL.coral, PAL.cream, PAL.tangerine], 1);
    drawShutterFlash(c, localT, 0.075, PAL.tangerine);
  }

  function renderCut08(c, p, localT, t) {
    // 7.00 - 8.00s: Dutch-Tilted Beat Barrage (SWEET / FAST / BOLD / WARM) + alternating slide direction!
    const words = ['SWEET', 'FAST', 'BOLD', 'WARM'];
    const beatIdx = Math.min(3, Math.floor(p * 4));
    const beatP = (p * 4) % 1;
    const bgs = [PAL.ink, PAL.tangerine, PAL.cream, PAL.coral];
    const fgs = [PAL.apricot, PAL.cream, PAL.ink, PAL.cream];
    const tilt = beatIdx % 2 === 0 ? -0.065 : 0.065;

    fillBg(c, bgs[beatIdx]);
    drawSunburst(c, W / 2, H / 2, 22, 90, 1300, t * 4.5 + beatIdx, fgs[beatIdx], 0.16);
    drawHalftone(c, W / 2, H / 2, 700, 30, fgs[beatIdx], 0.18);

    // Dutch-tilted kinetic camera punch on every 0.25s word slam!
    const zoomPunch = lerp(1.16, 1.0, eo5(seg(beatP, 0, 0.45)));
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate(tilt);
    c.scale(zoomPunch, zoomPunch);
    c.translate(-W / 2, -H / 2);

    // Giant slamming word
    const wScale = lerp(1.85, 1.0, eo5(seg(beatP, 0, 0.35)));
    c.save();
    c.translate(W / 2, H * 0.36);
    c.scale(wScale, wScale);
    c.font = `900 375px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = beatIdx === 2 ? PAL.tangerine : PAL.ink;
    c.fillText(words[beatIdx], 14, 14);
    c.fillStyle = fgs[beatIdx];
    c.fillText(words[beatIdx], 0, 0);
    c.restore();

    // Foreground high-speed slide flipping direction per beat!
    const flipX = beatIdx % 2 === 1;
    const kx = flipX ? lerp(W * 0.85, W * 0.22, eo(beatP)) : lerp(W * 0.15, W * 0.78, eo(beatP));
    const dir = flipX ? -1 : 1;

    drawSmearTrail(c, 'slide', kx, H * 0.67, 610, 150 * dir, 0, [PAL.gold, PAL.cream], {
      flipX,
      shearX: -0.15 * dir,
    });
    drawSprite(c, 'slide', kx, H * 0.67, 610, {
      flipX,
      shearX: -0.14 * dir,
      stickerColor: PAL.cream,
      stickerWidth: 10,
      shadowColor: PAL.ink,
      shadowDx: -18 * dir,
      shadowDy: 14,
      shadowAlpha: 0.45,
    });

    // Intense foreground sparks
    const rng = mulberry(808 + beatIdx);
    for (let i = 0; i < 34; i++) {
      const px = kx - (100 + rng() * 520) * dir;
      const py = H * 0.74 + (rng() - 0.5) * 240;
      c.fillStyle = i % 2 === 0 ? PAL.gold : PAL.cream;
      c.fillRect(px, py, 28, 7);
    }

    c.restore();
    drawShutterFlash(c, beatP * 0.25, 0.06, PAL.cream);
  }

  function renderCut09(c, p, localT, t) {
    // 8.00 - 9.00s: High-Speed Scrolling 3D Wireframe Grid -> HARD FREEZE + Dual Laser Target Lock!
    fillBg(c, PAL.ink);
    const freezeT = 0.45;
    const isFrozen = p >= freezeT;
    const gridT = isFrozen ? freezeT : p;

    // 3D perspective wireframe grid flying rapidly toward camera before hard freeze!
    const tilt = lerp(0.1, 0.58, eo(seg(gridT, 0, freezeT)));
    const horizon = H * (0.12 + tilt * 0.26);
    c.save();
    c.strokeStyle = isFrozen ? PAL.tangerine : PAL.peach;
    c.lineWidth = 2.6;
    c.globalAlpha = 0.6;
    for (let i = -10; i <= 10; i++) {
      c.beginPath();
      c.moveTo(W / 2 + i * 85, horizon);
      c.lineTo(W / 2 + i * 285, H);
      c.stroke();
    }
    // Scrolling horizontal Z-depth lines
    const zScroll = (gridT * 8.5) % 1;
    for (let j = 0; j <= 12; j++) {
      const z = ((j + zScroll) / 12);
      const y = lerp(horizon, H, z * z);
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(W, y);
      c.stroke();
    }
    c.restore();

    // Wall-run dash up the grid -> instant mid-air freeze!
    const moveP = clamp(p / freezeT, 0, 1);
    const lx = lerp(W * 0.18, W * 0.5, eo5(moveP));
    const ly = lerp(H * 0.78, H * 0.47, eo5(moveP));

    if (!isFrozen) {
      drawSmearTrail(c, 'vault', lx, ly, 590, 110, 95, [PAL.coral, PAL.tangerine, PAL.apricot], { rot: -0.22 });
    }

    drawSprite(c, 'vault', lx, ly, 590, {
      rot: lerp(-0.26, -0.05, eo5(moveP)),
      stickerColor: PAL.cream,
      stickerWidth: 9,
      shadowColor: PAL.tangerine,
      shadowDx: 18,
      shadowDy: 14,
    });

    if (isFrozen) {
      const lockP = seg(p, freezeT, 1.0);
      const snap = eo5(seg(lockP, 0, 0.35));
      const r = lerp(560, 290, snap);

      // Laser scan sweep across frozen character!
      const scanY = lerp(ly - 300, ly + 300, (lockP * 2.2) % 1);
      c.save();
      c.fillStyle = PAL.mint;
      c.globalAlpha = 0.55;
      c.fillRect(lx - 320, scanY, 640, 6);
      c.restore();

      c.save();
      c.translate(lx, ly - 10);
      c.strokeStyle = PAL.tangerine;
      c.lineWidth = 12;
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.stroke();

      c.strokeStyle = PAL.mint;
      c.lineWidth = 5;
      c.setLineDash([24, 14]);
      c.beginPath();
      c.arc(0, 0, r + 28, lockP * 6, lockP * 6 + Math.PI * 2);
      c.stroke();
      c.setLineDash([]);

      for (let k = 0; k < 4; k++) {
        c.rotate(Math.PI / 2);
        c.beginPath();
        c.moveTo(r + 18, 0);
        c.lineTo(r + 82, 0);
        c.stroke();
      }

      c.fillStyle = PAL.mint;
      c.font = `900 30px ${FONT_MONO}`;
      c.fillText('TARGET LOCK // NEON-04', r + 48, -r + 30);
      c.fillStyle = PAL.cream;
      c.fillText('TURBO SYNC // 99.9%', r + 48, -r + 68);
      c.restore();

      drawShutterFlash(c, lockP, 0.08, PAL.mint);
    }

    drawShutterFlash(c, localT, 0.075, PAL.peach);
  }

  function renderCut10(c, p, localT, t) {
    // 9.00 - 10.10s: Explosive 3D Tunnel Dive shattering 4 N-E-O-N glass shutters + Sneaker Wipe!
    fillBg(c, PAL.ink);
    const letters = ['N', 'E', 'O', 'N'];
    const colors = [PAL.tangerine, PAL.apricot, PAL.cream, PAL.coral];

    const idx = Math.min(3, Math.floor(p * 4));
    const paneP = (p * 4) % 1;

    // Speed-tunnel lines rushing straight past the camera
    drawSpeedLines(c, W / 2, H / 2, 72, 160, 1250, t * 6.5, colors[idx], 1001 + idx, 7);

    // Giant revealed letter pulsing outward on every shatter beat!
    const letterScale = lerp(0.85, 1.35, eo(paneP));
    c.save();
    c.translate(W / 2, H / 2 + 20);
    c.scale(letterScale, letterScale);
    c.font = `900 680px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = colors[idx];
    c.globalAlpha = 0.34;
    c.fillText(letters[idx], 0, 0);
    c.restore();

    // Shattering flat-color glass shards blasting past camera
    const rng = mulberry(1010 + idx);
    for (let i = 0; i < 24; i++) {
      const sx = W / 2 + (rng() - 0.5) * 1200 * (0.25 + eo(paneP) * 1.65);
      const sy = H / 2 + (rng() - 0.5) * 860 * (0.25 + eo(paneP) * 1.65);
      c.save();
      c.translate(sx, sy);
      c.rotate(paneP * (rng() - 0.5) * 6.5);
      c.fillStyle = colors[(idx + i) % 4];
      c.globalAlpha = 1 - paneP * 0.6;
      c.beginPath();
      c.moveTo(-120, -52);
      c.lineTo(105, 16);
      c.lineTo(-26, 95);
      c.closePath();
      c.fill();
      c.restore();
    }

    // Dramatic wide-angle dive rocketing toward camera with shatter-beat zoom punch!
    const shatterKick = Math.exp(-paneP * 10) * 110;
    const diveH = lerp(520, 1420, ei(p)) + shatterKick;
    drawSmearTrail(c, 'dive', W / 2, lerp(H * 0.5, H * 0.58, p), diveH, 0, -55, [PAL.coral, PAL.tangerine], { rot: lerp(-0.1, 0.08, p) });
    drawSprite(c, 'dive', W / 2, lerp(H * 0.5, H * 0.58, p), diveH, {
      rot: lerp(-0.1, 0.08, p),
      stickerColor: PAL.cream,
      stickerWidth: 10,
      shadowColor: PAL.tangerine,
      shadowDx: 20,
      shadowDy: 16,
    });

    // Mini shutter flash on each of the 5 glass shatters!
    drawShutterFlash(c, paneP * 0.2, 0.045, colors[idx]);

    // Aggressive diagonal sneaker/tangerine wipe on final 0.15s
    const wipeP = seg(p, 0.85, 1.0);
    if (wipeP > 0) {
      c.save();
      c.translate(lerp(-W * 0.7, W * 0.55, eo5(wipeP)), H * 0.5);
      c.rotate(-0.22);
      c.fillStyle = PAL.tangerine;
      c.fillRect(-850, -750, 1700, 1500);
      c.fillStyle = PAL.cream;
      c.fillRect(-850, 220, 1700, 260);
      c.restore();
    }
  }

  function renderCut11(c, p, localT, t) {
    // 10.10 - 11.10s: High-Velocity Campaign Poster Montage (01–04) with zoom punches & spinning graphics!
    const idx = Math.min(3, Math.floor(p * 4));
    const beatP = (p * 4) % 1;
    const posters = [
      { bg: PAL.tangerine, fg: PAL.ink, accent: PAL.cream, num: '01', sprite: 'flip', title: 'AIRBORNE', h: 720, tilt: -0.04 },
      { bg: PAL.ink, fg: PAL.apricot, accent: PAL.tangerine, num: '02', sprite: 'slide', title: 'VELOCITY', h: 650, tilt: 0.04 },
      { bg: PAL.cream, fg: PAL.ink, accent: PAL.coral, num: '03', sprite: 'dive', title: 'IMPACT', h: 780, tilt: -0.04 },
      { bg: PAL.apricot, fg: PAL.ink, accent: PAL.tangerine, num: '04', sprite: 'hero', title: 'NEON', h: 900, tilt: 0.03 },
    ];
    const ps = posters[idx];
    fillBg(c, ps.bg);

    const punch = lerp(1.18, 1.0, eo5(seg(beatP, 0, 0.55)));
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate(ps.tilt);
    c.scale(punch, punch);
    c.translate(-W / 2, -H / 2);

    drawSunburst(c, W * 0.56, H * 0.52, 18, 80, 1100, t * 4 + idx, ps.accent, 0.25);

    // Sweeping diagonal slash
    const slOff = lerp(-120, 40, eo5(beatP));
    c.fillStyle = ps.accent;
    c.beginPath();
    c.moveTo(W * 0.44 + slOff, -100);
    c.lineTo(W * 0.68 + slOff, -100);
    c.lineTo(W * 0.36 + slOff, H + 100);
    c.lineTo(W * 0.14 + slOff, H + 100);
    c.closePath();
    c.fill();

    // Oversized slamming number 01-04
    c.save();
    c.font = `900 580px ${FONT_DISPLAY}`;
    c.textAlign = 'left';
    c.textBaseline = 'top';
    c.fillStyle = ps.fg;
    c.globalAlpha = 0.24;
    c.fillText(ps.num, 60 + lerp(-60, 0, eo5(beatP)), 35);
    c.restore();

    drawSmearTrail(c, ps.sprite, W * 0.56, H * 0.52, ps.h, -65, 25, [ps.fg, ps.accent], { rot: lerp(-0.1, 0.02, eo5(beatP)) });
    drawSprite(c, ps.sprite, W * 0.56, H * 0.52, ps.h, {
      rot: lerp(-0.1, 0.02, eo5(beatP)),
      stickerColor: PAL.cream,
      stickerWidth: 10,
      shadowColor: PAL.ink,
      shadowDx: 20,
      shadowDy: 16,
      shadowAlpha: 0.4,
    });

    c.fillStyle = ps.fg;
    c.font = `900 138px ${FONT_DISPLAY}`;
    c.fillText(ps.title, 85 + lerp(80, 0, eo5(beatP)), H - 130);
    drawBarcode(c, W - 445, H - 190, 345, 72, 1100 + idx, ps.fg);
    c.restore();

    drawShutterFlash(c, beatP * 0.25, 0.055, PAL.cream);
  }

  function renderCut12(c, p, localT, t) {
    // 11.10 - 13.00s: Hero Landing Peak! Slow-Mo Drop -> 2-Frame Anime Impact -> MASSIVE Shockwave Blast -> White-Out!
    const landT = 0.26;
    if (p >= landT - 0.04 && p < landT) {
      drawAnimeImpactFrame(c, W / 2, H * 0.54, PAL.coral);
      return;
    }

    fillBg(c, PAL.cream);
    drawMovingGrid(c, t, 'rgba(24,17,15,0.06)', 76, 0, -280);

    if (p < landT) {
      const fp = p / landT;
      drawSpeedLines(c, W / 2, H * 0.45, 42, 180, 980, t * 4, PAL.tangerine, 1201, 5);
      drawSmearTrail(c, 'flip', W / 2, lerp(H * 0.08, H * 0.48, ei(fp)), 590, 0, 140, [PAL.coral, PAL.tangerine], { rot: lerp(-0.8, 0.25, fp) });
      drawSprite(c, 'flip', W / 2, lerp(H * 0.08, H * 0.48, ei(fp)), 590, {
        rot: lerp(-0.8, 0.25, fp),
        stickerColor: PAL.cream,
        stickerWidth: 9,
      });
    } else {
      const lp = seg(p, landT, 1.0);
      const bp = beatPulse(t);

      // Dramatic shockwave zoom-in punch on landing!
      const camScale = lerp(1.18, 1.02, eo5(seg(lp, 0, 0.35))) + bp * 0.04;
      c.save();
      c.translate(W / 2, H / 2);
      c.scale(camScale, camScale);
      c.translate(-W / 2, -H / 2);

      drawSunburst(c, W / 2, H * 0.54, 28, 100, 1380, lp * 2.2, PAL.apricot, 0.42);

      // 7 concentric high-velocity shockwave rings!
      for (let i = 0; i < 7; i++) {
        const rp = clamp(lp * 1.65 - i * 0.08, 0, 1);
        if (rp <= 0) continue;
        c.save();
        c.strokeStyle = [PAL.tangerine, PAL.coral, PAL.peach, PAL.ink][i % 4];
        c.lineWidth = Math.max(2, (1 - rp) * 30);
        c.globalAlpha = (1 - rp) * 0.9;
        c.beginPath();
        c.arc(W / 2, H * 0.54, 130 + eo5(rp) * 1120, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }

      drawSpeedLines(c, W / 2, H * 0.54, 72, 230, 1200, lp * 2.6, PAL.tangerine, 1212, 6);

      // Exploding typography shards
      const shardChars = ['N', 'E', 'O', 'N', '04', 'POP', '★'];
      c.save();
      c.font = `900 108px ${FONT_DISPLAY}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      shardChars.forEach((ch, i) => {
        const a = (i / shardChars.length) * Math.PI * 2 + 0.35 + lp * 0.6;
        const dist = 250 + eo5(lp) * 780;
        c.save();
        c.translate(W / 2 + Math.cos(a) * dist, H * 0.54 + Math.sin(a) * dist * 0.65);
        c.rotate(a * 0.45 + lp * 2);
        c.fillStyle = i % 2 === 0 ? PAL.ink : PAL.tangerine;
        c.globalAlpha = clamp(1.15 - lp * 0.7, 0, 1);
        c.fillText(ch, 0, 0);
        c.restore();
      });
      c.restore();

      // Punchy elastic landing squash-and-stretch on hero stance!
      const bounce = Math.exp(-lp * 11) * Math.sin(lp * 32);
      drawSprite(c, 'hero', W / 2, H * 0.54, lerp(820, 910, eo(lp)), {
        scaleX: 1 + bounce * 0.14,
        scaleY: 1 - bounce * 0.14,
        stickerColor: PAL.cream,
        stickerWidth: 12,
        shadowColor: PAL.tangerine,
        shadowDx: 22,
        shadowDy: 16,
        shadowAlpha: 0.8,
      });

      drawFlyingChips(c, t, 1299, 26, [PAL.tangerine, PAL.coral, PAL.ink], 1);
      c.restore();

      drawShutterFlash(c, lp, 0.085, PAL.tangerine);

      // Blinding warm-cream overexposure into Cut 13
      const overP = ei(seg(p, 0.86, 1.0));
      if (overP > 0) {
        c.save();
        c.globalAlpha = overP;
        c.fillStyle = PAL.cream;
        c.fillRect(0, 0, W, H);
        c.restore();
      }
    }
  }

  function renderCut13(c, p, localT, t) {
    // 13.00 - 15.00s: Final Iconic Identity Card with Elastic Staggered Title Slam & Double Energy Pulse!
    fillBg(c, PAL.cream);
    drawMovingGrid(c, t, 'rgba(24,17,15,0.06)', 72, 90, 45);
    drawHalftone(c, W * 0.3, H * 0.52, 520, 26, PAL.apricot, 0.52);

    // Spinning geometric editorial emblem behind her
    const emP = backOut(seg(p, 0, 0.28), 1.6);
    c.save();
    c.translate(W * 0.3, H * 0.52);
    c.scale(emP, emP);

    c.fillStyle = 'rgba(255,211,168,0.52)';
    c.beginPath();
    c.arc(0, 0, 326, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = PAL.ink;
    c.lineWidth = 11;
    c.beginPath();
    c.arc(0, 0, 348, p * 2.2, p * 2.2 + 3.9);
    c.stroke();

    c.strokeStyle = PAL.tangerine;
    c.lineWidth = 6;
    c.setLineDash([22, 12]);
    c.beginPath();
    c.arc(0, 0, 392, -p * 2.6, Math.PI * 2 - p * 2.6);
    c.stroke();
    c.setLineDash([]);
    c.restore();

    // Right-side staggered elastic NEON lockup
    const baseX = W * 0.525;
    c.save();
    c.translate(baseX, H * 0.46);

    const subP = eo5(seg(p, 0.02, 0.28));
    c.globalAlpha = subP;
    c.fillStyle = PAL.tangerine;
    c.font = `900 28px ${FONT_MONO}`;
    c.fillText('APRICOT POP // CHARACTER REVEAL', 6 + (1 - subP) * 90, -155);

    // Staggered letter bounce for NEON!
    const titleLetters = ['N', 'E', 'O', 'N'];
    c.font = `900 250px ${FONT_DISPLAY}`;
    let curX = -10;
    titleLetters.forEach((ch, idx) => {
      const lp = backOut(seg(p, 0.04 + idx * 0.04, 0.22 + idx * 0.04), 1.5);
      const cw = c.measureText(ch).width;
      c.save();
      c.translate(curX + cw / 2, 48);
      c.scale(1, Math.max(0.01, lp));
      c.globalAlpha = clamp(lp, 0, 1);
      c.fillStyle = PAL.ink;
      c.fillText(ch, -cw / 2, 0);
      c.restore();
      curX += cw - 4;
    });

    const barP = eo5(seg(p, 0.14, 0.4));
    c.globalAlpha = 1;
    c.fillStyle = PAL.tangerine;
    c.fillRect(4, 88, 720 * barP, 11);

    c.fillStyle = PAL.inkSoft;
    c.font = `700 25px ${FONT_MONO}`;
    c.globalAlpha = barP;
    c.fillText('EDITION 04  ·  HONEY PEACH STREETWEAR  ·  132BPM', 6, 140);
    drawBarcode(c, 6, 180, 400, 58, 1313, PAL.ink);
    c.restore();

    // Full-body hero landing with crisp elastic pop-in & breeze hover
    const heroIn = backOut(seg(p, 0.0, 0.26), 1.3);
    const floatY = Math.sin(p * Math.PI * 3) * 8;
    drawSprite(c, 'hero', W * 0.3, H * 0.54 + floatY + (1 - heroIn) * 60, lerp(835, 875, eo(seg(p, 0, 0.45))), {
      stickerColor: PAL.cream,
      stickerWidth: 11,
      shadowColor: PAL.tangerine,
      shadowDx: 20,
      shadowDy: 15,
      shadowAlpha: 0.78,
    });

    // Portrait badge inset bottom-right
    const badgeP = backOut(seg(p, 0.16, 0.44), 1.8);
    c.save();
    c.translate(W - 190, H - 180);
    c.scale(badgeP, badgeP);
    c.beginPath();
    c.arc(0, 0, 88, 0, Math.PI * 2);
    c.fillStyle = PAL.apricot;
    c.fill();
    c.save();
    c.clip();
    drawSprite(c, 'bust', 0, 18, 214);
    c.restore();
    c.strokeStyle = PAL.ink;
    c.lineWidth = 6;
    c.stroke();
    c.restore();

    drawFlyingChips(c, t, 1319, 14, [PAL.tangerine, PAL.peach, PAL.ink], 1);

    // Double sweeping tangerine energy rings punctuating the finale
    for (let k = 0; k < 2; k++) {
      const pulseP = seg(p, 0.52 + k * 0.14, 0.86 + k * 0.14);
      if (pulseP > 0 && pulseP < 1) {
        c.save();
        c.strokeStyle = k === 0 ? PAL.tangerine : PAL.coral;
        c.lineWidth = 18 * (1 - pulseP);
        c.globalAlpha = (1 - pulseP) * 0.82;
        c.beginPath();
        c.arc(W * 0.3, H * 0.52, 220 + eo5(pulseP) * 1550, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }
    }

    drawShutterFlash(c, localT, 0.14, PAL.cream);
  }

  const CUT_FNS = [
    renderCut01, renderCut02, renderCut03, renderCut04, renderCut05,
    renderCut06, renderCut07, renderCut08, renderCut09, renderCut10,
    renderCut11, renderCut12, renderCut13,
  ];

  // ---------------- Deterministic Turbo Render Pipeline ----------------
  window.DUR = DUR;

  window.render = function render(t) {
    t = clamp(t, 0, DUR - 1e-4);
    const cut = CUTS.find((c) => t >= c.t0 && t < c.t1) || CUTS[CUTS.length - 1];
    const localT = t - cut.t0;
    const p = clamp(localT / (cut.t1 - cut.t0), 0, 1);
    const bp = beatPulse(t, 13);

    // Stronger cut-entry shake + continuous 132BPM kinetic camera pump!
    const entryImpulse = Math.exp(-localT * 16);
    const isEndHold = cut.id === 13;
    const shakePx = isEndHold ? entryImpulse * 12 : entryImpulse * 30 + bp * 5.5;
    const splitPx = isEndHold ? entryImpulse * 10 : entryImpulse * 22 + bp * 5.0;
    const beatZoom = isEndHold ? 1.0 : 1.0 + bp * 0.032 + entryImpulse * 0.045;

    ctx.clearRect(0, 0, W, H);
    drawWithChromaticSplit(ctx, splitPx, (targetCtx) => {
      targetCtx.save();
      // Global beat-locked zoom punch + micro camera shake
      const rng = mulberry(Math.floor(t * 24) + cut.id * 131);
      const dx = (rng() - 0.5) * 2 * shakePx;
      const dy = (rng() - 0.5) * 2 * shakePx;
      const rot = (rng() - 0.5) * 0.011 * (shakePx / 24);
      targetCtx.translate(W / 2 + dx, H / 2 + dy);
      targetCtx.rotate(rot);
      targetCtx.scale(beatZoom, beatZoom);
      targetCtx.translate(-W / 2, -H / 2);

      CUT_FNS[cut.id - 1](targetCtx, p, localT, t);
      targetCtx.restore();
    });

    const lightBg =
      cut.id === 1 ||
      (cut.id === 5 && p >= 0.58) ||
      cut.id === 6 ||
      cut.id === 7 ||
      (cut.id === 8 && Math.floor(p * 4) === 2) ||
      (cut.id === 11 && Math.floor(p * 4) >= 2) ||
      cut.id === 12 ||
      cut.id === 13;

    drawUITicks(ctx, t, cut, lightBg);
  };

  window.TEXTS = function TEXTS(t) {
    if (t >= 13.0) {
      return [{ id: 'title-neon', text: 'NEON', x0: 960, y0: 360, x1: 1780, y1: 580, pass: true }];
    }
    return [];
  };

  loadAllAssets()
    .then(() => {
      window.READY = true;
    })
    .catch((err) => {
      console.error(err);
    });
})();
