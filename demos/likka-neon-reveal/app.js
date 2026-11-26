(() => {
  const W = 1920;
  const H = 1080;
  const DUR = 13.0;

  const PAL = {
    bg: '#06070c',
    dark: '#0e111a',
    magenta: '#ff1e8a',
    cyan: '#00f5ff',
    lime: '#c8ff00',
    white: '#f7f9fc',
    silver: '#8b95a8',
  };

  const FONT_DISPLAY = '"Arial Black", "Impact", "Segoe UI", sans-serif';
  const FONT_MONO = '"Consolas", "Courier New", monospace';

  const canvas = document.getElementById('stage');
  const ctx = canvas.getContext('2d');

  // Offscreen buffer for RGB chromatic split effects
  const buf = document.createElement('canvas');
  buf.width = W;
  buf.height = H;
  const bctx = buf.getContext('2d');

  // Deterministic math & easing helpers
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const eo = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const ei = (t) => Math.pow(clamp(t, 0, 1), 3);
  const eio = (t) => {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };
  const backOut = (t, s = 1.7) => {
    t = clamp(t, 0, 1) - 1;
    return 1 + (s + 1) * t * t * t + s * t * t;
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
    { id: 1, t0: 0.0, t1: 1.0, label: 'IMPACT // LOGO' },
    { id: 2, t0: 1.0, t1: 2.0, label: 'PORTHOLE // EYE' },
    { id: 3, t0: 2.0, t1: 3.1, label: 'BASELINE // SLIDE' },
    { id: 4, t0: 3.1, t1: 4.0, label: 'TRIPTYCH // PULSE' },
    { id: 5, t0: 4.0, t1: 5.1, label: 'RING // LEAP' },
    { id: 6, t0: 5.1, t1: 6.0, label: 'EDITORIAL // DASH' },
    { id: 7, t0: 6.0, t1: 7.0, label: 'DIAGONAL // FLIP' },
    { id: 8, t0: 7.0, t1: 8.0, label: 'BARRAGE // NEON' },
    { id: 9, t0: 8.0, t1: 9.0, label: 'GRID // TARGET LOCK' },
    { id: 10, t0: 9.0, t1: 10.1, label: 'SHATTER // DIVE' },
    { id: 11, t0: 10.1, t1: 11.1, label: 'POSTERS // 01-04' },
    { id: 12, t0: 11.1, t1: 12.1, label: 'OVERDRIVE // STROBE' },
    { id: 13, t0: 12.1, t1: 13.0, label: 'LIKKA // REVEAL' },
  ];

  // ---------------- Graphic Primitives ----------------

  function fillBg(c, color) {
    c.fillStyle = color;
    c.fillRect(0, 0, W, H);
  }

  function drawBarcode(c, x, y, w, h, seed, color) {
    const rng = mulberry(seed);
    c.save();
    c.fillStyle = color;
    let cur = 0;
    while (cur < w) {
      const bw = 2 + Math.floor(rng() * 8);
      const gap = 2 + Math.floor(rng() * 5);
      if (cur + bw <= w) {
        c.fillRect(x + cur, y, bw, h);
      }
      cur += bw + gap;
    }
    c.restore();
  }

  function drawHalftone(c, cx, cy, radius, spacing, color, alpha = 0.25) {
    c.save();
    c.fillStyle = color;
    c.globalAlpha = alpha;
    for (let y = -radius; y <= radius; y += spacing) {
      for (let x = -radius; x <= radius; x += spacing) {
        const d = Math.hypot(x, y);
        if (d < radius) {
          const r = (1 - d / radius) * (spacing * 0.36);
          c.beginPath();
          c.arc(cx + x, cy + y, r, 0, Math.PI * 2);
          c.fill();
        }
      }
    }
    c.restore();
  }

  function drawSpeedLines(c, cx, cy, count, innerR, outerR, rot, color, seed, width = 4) {
    const rng = mulberry(seed);
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.strokeStyle = color;
    c.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.08;
      const r0 = innerR + rng() * (outerR - innerR) * 0.35;
      const r1 = outerR * (0.7 + rng() * 0.45);
      c.lineWidth = width * (0.4 + rng() * 1.1);
      c.globalAlpha = 0.35 + rng() * 0.65;
      c.beginPath();
      c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      c.stroke();
    }
    c.restore();
  }

  function drawShutterFlash(c, localT, duration = 0.09, color = PAL.white) {
    if (localT < 0 || localT > duration) return;
    const a = 1 - localT / duration;
    c.save();
    c.globalAlpha = a * 0.85;
    c.fillStyle = color;
    c.fillRect(0, 0, W, H);
    c.restore();
  }

  function drawUITicks(c, t, cut, lightBg = false) {
    const fg = lightBg ? PAL.bg : PAL.white;
    const accent = lightBg ? PAL.magenta : PAL.cyan;
    const frm = Math.min(312, Math.floor(t * 24) + 1);
    c.save();
    c.strokeStyle = fg;
    c.fillStyle = fg;
    c.lineWidth = 2;

    // Corner brackets
    const m = 34;
    const bl = 26;
    c.globalAlpha = 0.7;
    // TL
    c.beginPath();
    c.moveTo(m, m + bl); c.lineTo(m, m); c.lineTo(m + bl, m);
    // TR
    c.moveTo(W - m - bl, m); c.lineTo(W - m, m); c.lineTo(W - m, m + bl);
    // BL
    c.moveTo(m, H - m - bl); c.lineTo(m, H - m); c.lineTo(m + bl, H - m);
    // BR
    c.moveTo(W - m - bl, H - m); c.lineTo(W - m, H - m); c.lineTo(W - m, H - m - bl);
    c.stroke();

    // Top telemetry
    c.font = `700 18px ${FONT_MONO}`;
    c.textBaseline = 'top';
    c.textAlign = 'left';
    c.globalAlpha = 0.85;
    c.fillText(`NEON // LK-04   CUT ${String(cut.id).padStart(2, '0')}/13`, m + 38, m + 4);

    c.fillStyle = accent;
    c.textAlign = 'right';
    c.fillText(`${cut.label}   ${t.toFixed(2)}s`, W - m - 38, m + 4);

    // Bottom ticks + frame counter
    c.fillStyle = fg;
    c.textBaseline = 'bottom';
    c.textAlign = 'left';
    c.globalAlpha = 0.75;
    c.fillText(`FRM ${String(frm).padStart(3, '0')} · 24FPS · PURE JS`, m + 38, H - m - 4);

    // Bottom-right micro progress bar
    const barW = 240;
    const barX = W - m - 38 - barW;
    const barY = H - m - 14;
    c.globalAlpha = 0.25;
    c.fillRect(barX, barY, barW, 6);
    c.globalAlpha = 0.95;
    c.fillStyle = accent;
    c.fillRect(barX, barY, barW * (t / DUR), 6);

    c.restore();
  }

  function applyShake(c, seed, intensity) {
    if (intensity <= 0.1) return;
    const rng = mulberry(seed);
    const dx = (rng() - 0.5) * 2 * intensity;
    const dy = (rng() - 0.5) * 2 * intensity;
    const rot = (rng() - 0.5) * 0.008 * (intensity / 20);
    c.translate(W / 2 + dx, H / 2 + dy);
    c.rotate(rot);
    c.translate(-W / 2, -H / 2);
  }

  function drawWithSplit(c, splitPx, drawScene) {
    if (splitPx <= 0.5) {
      drawScene(c, 'normal');
      return;
    }
    bctx.clearRect(0, 0, W, H);
    drawScene(bctx, 'normal');
    c.drawImage(buf, 0, 0);

    c.save();
    c.globalCompositeOperation = 'screen';
    c.globalAlpha = 0.55;
    c.drawImage(buf, -splitPx, -splitPx * 0.25);
    c.drawImage(buf, splitPx, splitPx * 0.25);
    c.restore();
  }

  // ---------------- Character Art: LIKKA (Pure Vector) ----------------

  function drawLikkaEye(c, cx, cy, scale, p) {
    c.save();
    c.translate(cx, cy);
    c.scale(scale, scale);

    // Skin / shadow base
    c.fillStyle = '#131624';
    c.fillRect(-520, -520, 1040, 1040);

    // Bangs shadow diagonal
    c.fillStyle = '#090b12';
    c.beginPath();
    c.moveTo(-520, -520);
    c.lineTo(140, -520);
    c.lineTo(-180, 120);
    c.lineTo(-520, 40);
    c.closePath();
    c.fill();

    // Glance motion
    const glanceX = lerp(-24, 18, eo(seg(p, 0.15, 0.7)));
    const glanceY = lerp(16, -22, eo(seg(p, 0.2, 0.75)));

    // Sclera
    c.save();
    c.beginPath();
    c.moveTo(-280, 20);
    c.bezierCurveTo(-180, -140, 150, -145, 290, -10);
    c.bezierCurveTo(170, 125, -160, 130, -280, 20);
    c.closePath();
    c.fillStyle = PAL.white;
    c.fill();
    c.clip();

    // Upper eyelid shadow
    c.fillStyle = '#c4cde0';
    c.fillRect(-300, -160, 600, 115);

    // Iris
    const ix = glanceX;
    const iy = glanceY;
    const ir = 112;
    const grad = c.createRadialGradient(ix, iy - 20, 12, ix, iy, ir);
    grad.addColorStop(0, PAL.lime);
    grad.addColorStop(0.35, PAL.cyan);
    grad.addColorStop(0.85, '#0055aa');
    grad.addColorStop(1, '#060a18');
    c.fillStyle = grad;
    c.beginPath();
    c.arc(ix, iy, ir, 0, Math.PI * 2);
    c.fill();

    // Cyber iris ring
    c.strokeStyle = PAL.lime;
    c.lineWidth = 3;
    c.setLineDash([14, 10]);
    c.beginPath();
    c.arc(ix, iy, ir * 0.74, p * 2.5, p * 2.5 + Math.PI * 2);
    c.stroke();
    c.setLineDash([]);

    // Sharp slit pupil
    c.fillStyle = '#05060b';
    c.beginPath();
    c.ellipse(ix, iy, 20, 56, 0, 0, Math.PI * 2);
    c.fill();

    // Specular highlights
    c.fillStyle = PAL.white;
    c.beginPath();
    c.arc(ix - 42, iy - 42, 22, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(ix + 38, iy + 32, 10, 0, Math.PI * 2);
    c.fill();

    c.restore();

    // Crisp upper lash & neon magenta eyeliner wing
    c.strokeStyle = PAL.bg;
    c.lineWidth = 24;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-290, 24);
    c.bezierCurveTo(-180, -148, 155, -155, 315, -22);
    c.stroke();

    c.strokeStyle = PAL.magenta;
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(140, -108);
    c.quadraticCurveTo(260, -82, 345, -36);
    c.stroke();

    // Lower lash + under-eye cyber tick
    c.strokeStyle = PAL.bg;
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(-240, 42);
    c.quadraticCurveTo(10, 132, 260, 12);
    c.stroke();

    // Neon magenta & cyan bangs tips sweeping in
    c.fillStyle = PAL.magenta;
    c.beginPath();
    c.moveTo(-480, -340);
    c.quadraticCurveTo(-220, -180, -150, -35);
    c.quadraticCurveTo(-270, -110, -480, -210);
    c.closePath();
    c.fill();

    c.fillStyle = PAL.cyan;
    c.beginPath();
    c.moveTo(320, -380);
    c.quadraticCurveTo(210, -190, 220, -65);
    c.quadraticCurveTo(285, -180, 420, -320);
    c.closePath();
    c.fill();

    c.restore();
  }

  function drawLikkaBust(c, cx, cy, scale, p) {
    c.save();
    c.translate(cx, cy);
    c.scale(scale, scale);

    const sway = Math.sin(p * Math.PI * 2) * 8;

    // Back hair (deep indigo-obsidian + cyan tips)
    c.fillStyle = '#0e1326';
    c.beginPath();
    c.moveTo(-165, -120);
    c.quadraticCurveTo(-240, 120, -210 + sway, 310);
    c.lineTo(-105, 240);
    c.lineTo(115, 240);
    c.lineTo(220 + sway, 320);
    c.quadraticCurveTo(250, 110, 165, -120);
    c.closePath();
    c.fill();

    // Jacket shoulders & high cyber collar
    c.fillStyle = '#111522';
    c.beginPath();
    c.moveTo(-250, 380);
    c.lineTo(-190, 175);
    c.lineTo(-75, 135);
    c.lineTo(75, 135);
    c.lineTo(195, 175);
    c.lineTo(255, 380);
    c.closePath();
    c.fill();

    // Neon magenta collar piping
    c.strokeStyle = PAL.magenta;
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(-110, 150);
    c.lineTo(-75, 235);
    c.lineTo(75, 235);
    c.lineTo(110, 150);
    c.stroke();

    // Acid lime inner top V
    c.fillStyle = PAL.lime;
    c.beginPath();
    c.moveTo(-60, 235);
    c.lineTo(60, 235);
    c.lineTo(35, 380);
    c.lineTo(-35, 380);
    c.closePath();
    c.fill();

    // Neck
    c.fillStyle = '#f2dcd6';
    c.fillRect(-34, 80, 68, 95);

    // Face
    c.fillStyle = '#fceae4';
    c.beginPath();
    c.moveTo(-102, -65);
    c.lineTo(-96, 42);
    c.quadraticCurveTo(-75, 108, 0, 128);
    c.quadraticCurveTo(75, 108, 96, 42);
    c.lineTo(102, -65);
    c.quadraticCurveTo(0, -155, -102, -65);
    c.closePath();
    c.fill();

    // Cool anime eyes
    for (const dir of [-1, 1]) {
      const ex = dir * 44;
      const ey = 10;
      c.fillStyle = PAL.white;
      c.beginPath();
      c.ellipse(ex, ey, 24, 15, dir * -0.1, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = PAL.cyan;
      c.beginPath();
      c.arc(ex, ey, 13, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = PAL.bg;
      c.beginPath();
      c.arc(ex, ey, 6, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = PAL.white;
      c.beginPath();
      c.arc(ex - 4, ey - 4, 4, 0, Math.PI * 2);
      c.fill();

      // Upper lash
      c.strokeStyle = PAL.bg;
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(ex - dir * 28, ey - 4);
      c.quadraticCurveTo(ex, ey - 20, ex + dir * 26, ey - 6);
      c.stroke();
    }

    // Subtle confident smirk
    c.strokeStyle = '#995566';
    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(-16, 78);
    c.quadraticCurveTo(4, 84, 20, 74);
    c.stroke();

    // Front neon-magenta hair & choppy bangs
    c.fillStyle = PAL.magenta;
    c.beginPath();
    c.moveTo(-125, -40);
    c.quadraticCurveTo(-130, -185, 0, -190);
    c.quadraticCurveTo(130, -185, 125, -40);
    c.lineTo(95, 35);
    c.lineTo(68, -22);
    c.lineTo(35, 22);
    c.lineTo(8, -32);
    c.lineTo(-28, 28);
    c.lineTo(-55, -24);
    c.lineTo(-96, 32);
    c.closePath();
    c.fill();

    // Cyan hair streak + glowing X hairpin
    c.fillStyle = PAL.cyan;
    c.beginPath();
    c.moveTo(68, -110);
    c.lineTo(118, 45);
    c.lineTo(138, 20);
    c.lineTo(92, -125);
    c.closePath();
    c.fill();

    // Glowing hairpin
    c.strokeStyle = PAL.lime;
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(-88, -62); c.lineTo(-56, -42);
    c.moveTo(-88, -42); c.lineTo(-56, -62);
    c.stroke();

    c.restore();
  }

  /**
   * Articulated stylized vector anime action character for Likka.
   * Renders cleanly at any scale/rotation/tint (supports stroboscopic ghost frames).
   */
  function drawLikkaPose(c, pose, x, y, scale = 1, rot = 0, p = 0, tint = null) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.scale(scale, scale);

    const colBody = tint || '#111624';
    const colHair = tint || PAL.magenta;
    const colAccent = tint || PAL.cyan;
    const colShoe = tint || PAL.lime;
    const colSkin = tint || '#fceae4';

    // Pose joint presets (relative to pelvis at 0,0)
    const poses = {
      slide: {
        torso: [-25, -75], head: [-42, -128],
        armF: [55, -85], armB: [-88, -45],
        legF: [125, 25], legB: [-75, 55],
        hairTrail: [-135, -145],
      },
      takeoff: {
        torso: [12, -85], head: [22, -140],
        armF: [75, -120], armB: [-65, -40],
        legF: [55, 65], legB: [-65, 115],
        hairTrail: [-60, -155],
      },
      tuck: {
        torso: [18, -55], head: [32, -102],
        armF: [48, -22], armB: [-38, -20],
        legF: [55, 18], legB: [-22, 35],
        hairTrail: [-65, -118],
      },
      land: {
        torso: [-10, -68], head: [-6, -122],
        armF: [85, -35], armB: [-82, -52],
        legF: [75, 82], legB: [-72, 85],
        hairTrail: [-75, -145],
      },
      leap: {
        torso: [18, -88], head: [28, -142],
        armF: [92, -125], armB: [-85, -75],
        legF: [82, 48], legB: [-88, 95],
        hairTrail: [-85, -165],
      },
      vault: {
        torso: [35, -38], head: [78, -68],
        armF: [18, 45], armB: [88, -88],
        legF: [-110, -25], legB: [-95, 18],
        hairTrail: [-40, -105],
      },
      backflip: {
        torso: [-15, -78], head: [-28, -128],
        armF: [65, -110], armB: [-75, -90],
        legF: [55, 45], legB: [-35, 78],
        hairTrail: [45, -165],
      },
      kneeslide: {
        torso: [-18, -82], head: [-14, -138],
        armF: [88, -65], armB: [-88, -42],
        legF: [65, 65], legB: [-85, 75],
        hairTrail: [-95, -158],
      },
      wallrun: {
        torso: [28, -82], head: [42, -136],
        armF: [95, -95], armB: [-72, -45],
        legF: [75, 48], legB: [-68, 95],
        hairTrail: [-55, -155],
      },
      dive: {
        torso: [0, -35], head: [0, -85],
        armF: [88, 25], armB: [-88, 25],
        legF: [42, 95], legB: [-42, 95],
        hairTrail: [0, -155],
      },
      pockets: {
        torso: [0, -88], head: [0, -146],
        armF: [36, -12], armB: [-36, -12],
        legF: [32, 115], legB: [-32, 115],
        hairTrail: [-45, -148],
      },
      combat: {
        torso: [-8, -86], head: [-4, -142],
        armF: [84, -48], armB: [-78, -28],
        legF: [68, 108], legB: [-62, 112],
        hairTrail: [-88 + Math.sin(p * 12) * 14, -155],
      },
    };

    const j = poses[pose] || poses.combat;

    // Flowing hair trails (neon magenta + cyan twin-tails)
    c.fillStyle = colHair;
    c.beginPath();
    c.moveTo(j.head[0] - 12, j.head[1] - 10);
    c.quadraticCurveTo(j.hairTrail[0], j.hairTrail[1] - 28, j.hairTrail[0] - 45, j.hairTrail[1] + 22);
    c.quadraticCurveTo(j.head[0] - 35, j.head[1] + 15, j.head[0], j.head[1] + 8);
    c.closePath();
    c.fill();

    c.fillStyle = colAccent;
    c.beginPath();
    c.moveTo(j.head[0] + 8, j.head[1] - 14);
    c.quadraticCurveTo(j.hairTrail[0] + 28, j.hairTrail[1] + 12, j.hairTrail[0] - 18, j.hairTrail[1] + 46);
    c.quadraticCurveTo(j.head[0] - 10, j.head[1] + 12, j.head[0] + 12, j.head[1] + 5);
    c.closePath();
    c.fill();

    // Back leg
    c.strokeStyle = colBody;
    c.lineWidth = 28;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-8, 4);
    c.lineTo(j.legB[0] * 0.55, j.legB[1] * 0.52);
    c.lineTo(j.legB[0], j.legB[1]);
    c.stroke();

    // Front leg
    c.beginPath();
    c.moveTo(8, 4);
    c.lineTo(j.legF[0] * 0.55, j.legF[1] * 0.52);
    c.lineTo(j.legF[0], j.legF[1]);
    c.stroke();

    // Chunky neon platform sneakers
    for (const lg of [j.legB, j.legF]) {
      c.save();
      c.translate(lg[0], lg[1]);
      c.fillStyle = colBody;
      c.fillRect(-20, -10, 48, 22);
      c.fillStyle = colShoe;
      c.fillRect(-22, 10, 54, 12);
      c.restore();
    }

    // Back arm
    c.strokeStyle = colBody;
    c.lineWidth = 22;
    c.beginPath();
    c.moveTo(j.torso[0] * 0.8, j.torso[1] + 12);
    c.lineTo(j.armB[0], j.armB[1]);
    c.stroke();

    // Cropped techwear jacket torso
    c.fillStyle = colBody;
    c.beginPath();
    c.moveTo(j.torso[0] - 32, j.torso[1] - 12);
    c.lineTo(j.torso[0] + 32, j.torso[1] - 12);
    c.lineTo(26, 12);
    c.lineTo(-26, 12);
    c.closePath();
    c.fill();

    // Neon jacket piping & utility strap
    c.strokeStyle = colAccent;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(j.torso[0] - 24, j.torso[1] - 8);
    c.lineTo(18, 6);
    c.stroke();

    // Front arm
    c.strokeStyle = colBody;
    c.lineWidth = 22;
    c.beginPath();
    c.moveTo(j.torso[0] * 0.9, j.torso[1] + 8);
    c.lineTo(j.armF[0], j.armF[1]);
    c.stroke();

    // Head
    c.fillStyle = colSkin;
    c.beginPath();
    c.arc(j.head[0], j.head[1], 27, 0, Math.PI * 2);
    c.fill();

    // Hair cap + bangs
    c.fillStyle = colHair;
    c.beginPath();
    c.arc(j.head[0], j.head[1] - 4, 29, Math.PI * 0.92, Math.PI * 2.15);
    c.lineTo(j.head[0] + 14, j.head[1] + 6);
    c.lineTo(j.head[0] - 4, j.head[1] - 6);
    c.lineTo(j.head[0] - 22, j.head[1] + 8);
    c.closePath();
    c.fill();

    // Glowing eye slash
    if (!tint) {
      c.fillStyle = PAL.cyan;
      c.fillRect(j.head[0] + 4, j.head[1] - 2, 13, 5);
    }

    c.restore();
  }

  // ---------------- 13 Cuts ----------------

  function renderCut01(c, p, localT) {
    // 0.00 - 1.00s: Pure Neon Graphics Impact + L-I-K-K-A punch-in
    fillBg(c, PAL.bg);
    drawHalftone(c, W * 0.5, H * 0.5, 580, 26, PAL.cyan, 0.14);

    // Massive neon ring slam
    const ringS = backOut(seg(p, 0.0, 0.25), 1.4);
    c.save();
    c.translate(W / 2, H / 2);
    c.scale(ringS, ringS);
    c.strokeStyle = PAL.cyan;
    c.lineWidth = 34;
    c.beginPath();
    c.arc(0, 0, 390, 0, Math.PI * 2);
    c.stroke();

    c.strokeStyle = PAL.magenta;
    c.lineWidth = 10;
    c.beginPath();
    c.arc(0, 0, 435, -0.4, 2.2);
    c.stroke();
    c.restore();

    // Two crisp bars wipe across
    const wipe = eo(seg(p, 0.08, 0.35));
    c.fillStyle = PAL.white;
    c.fillRect(0, 210, W * wipe, 26);
    c.fillStyle = PAL.lime;
    c.fillRect(W * (1 - wipe), H - 236, W * wipe, 26);

    // Barcode strip flicker
    if (Math.floor(p * 24) % 2 === 0 || p > 0.3) {
      drawBarcode(c, 120, 120, 320, 62, 101 + Math.floor(p * 12), PAL.white);
    }

    // L-I-K-K-A letters punch in one by one (all in by 0.62s)
    const letters = ['L', 'I', 'K', 'K', 'A'];
    c.save();
    c.font = `900 250px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const startX = W / 2 - 420;
    const stepX = 210;
    letters.forEach((ch, idx) => {
      const lp = seg(p, 0.14 + idx * 0.085, 0.24 + idx * 0.085);
      if (lp <= 0) return;
      const sc = lerp(2.2, 1.0, eo(lp));
      c.save();
      c.translate(startX + idx * stepX, H / 2 + 12);
      c.scale(sc, sc);
      c.fillStyle = idx % 2 === 0 ? PAL.white : PAL.magenta;
      c.fillText(ch, 0, 0);
      c.restore();
    });
    c.restore();

    drawShutterFlash(c, localT, 0.08, PAL.cyan);
  }

  function renderCut02(c, p, localT) {
    // 1.00 - 2.00s: Porthole Eye Close-Up -> Shatter into shards
    fillBg(c, PAL.bg);
    const shatterP = seg(p, 0.65, 1.0);

    if (shatterP < 0.05) {
      // Porthole circle mask
      c.save();
      c.beginPath();
      c.arc(W / 2, H / 2, 370, 0, Math.PI * 2);
      c.clip();
      const eyeScale = lerp(0.95, 1.18, eo(seg(p, 0, 0.6)));
      drawLikkaEye(c, W / 2, H / 2, eyeScale, p);
      c.restore();

      // Porthole neon rim + target ticks
      c.strokeStyle = PAL.cyan;
      c.lineWidth = 14;
      c.beginPath();
      c.arc(W / 2, H / 2, 370, 0, Math.PI * 2);
      c.stroke();

      c.strokeStyle = PAL.magenta;
      c.lineWidth = 4;
      c.beginPath();
      c.arc(W / 2, H / 2, 410, p * 4, p * 4 + Math.PI * 1.2);
      c.stroke();
    } else {
      // Shatter into razor-sharp neon & flat-color shards
      const rng = mulberry(202);
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 + (rng() - 0.5) * 0.2;
        const dist = shatterP * (300 + rng() * 1100);
        const sx = W / 2 + Math.cos(a) * dist;
        const sy = H / 2 + Math.sin(a) * dist;
        const sz = 60 + rng() * 150;
        c.save();
        c.translate(sx, sy);
        c.rotate(a + shatterP * (rng() - 0.5) * 4);
        c.fillStyle = [PAL.cyan, PAL.magenta, PAL.white, PAL.lime][i % 4];
        c.beginPath();
        c.moveTo(-sz, -sz * 0.3);
        c.lineTo(sz * 0.8, 0);
        c.lineTo(-sz * 0.2, sz * 0.5);
        c.closePath();
        c.fill();
        c.restore();
      }
    }
    drawShutterFlash(c, localT, 0.08, PAL.magenta);
  }

  function renderCut03(c, p, localT) {
    // 2.00 - 3.10s: Obsidian frame with enormous LIKKA; she power-slides across baseline
    fillBg(c, PAL.bg);
    const whip = ei(seg(p, 0.85, 1.0));
    c.save();
    c.translate(-whip * W * 1.1, 0);

    // Enormous background typography
    c.save();
    c.font = `900 410px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.lineWidth = 8;
    c.strokeStyle = PAL.white;
    c.strokeText('LIKKA', W / 2, H * 0.44);
    c.fillStyle = 'rgba(0,245,255,0.12)';
    c.fillText('LIKKA', W / 2, H * 0.44);
    c.restore();

    // Baseline neon rail
    c.fillStyle = PAL.magenta;
    c.fillRect(0, H * 0.68, W, 10);

    // Power-slide character from left to right
    const charX = lerp(-240, W * 0.72, eo(seg(p, 0.0, 0.82)));
    const charY = H * 0.62;

    // Speed streaks behind her
    for (let i = 0; i < 16; i++) {
      const sy = charY - 80 + i * 11;
      const slen = 180 + ((i * 73) % 340);
      c.fillStyle = i % 2 === 0 ? PAL.cyan : PAL.magenta;
      c.fillRect(charX - slen - 60, sy, slen, 4);
    }

    drawLikkaPose(c, 'slide', charX, charY, 1.45, -0.06, p);

    // Sparks kicked up from sneakers
    const rng = mulberry(303);
    for (let i = 0; i < 22; i++) {
      const sp = (p * 1.8 + rng()) % 1;
      const px = charX + 110 - sp * (220 + rng() * 260);
      const py = charY + 45 - Math.sin(sp * Math.PI) * (60 + rng() * 140);
      c.fillStyle = i % 2 === 0 ? PAL.lime : PAL.cyan;
      c.fillRect(px, py, 14, 6);
    }

    c.restore();
    drawShutterFlash(c, localT, 0.07, PAL.white);
  }

  function renderCut04(c, p, localT) {
    // 3.10 - 4.00s: Split-screen triptych (takeoff, tuck, land) + scrolling NEON PULSE
    fillBg(c, PAL.bg);

    // Scrolling huge vertical text behind
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate(-Math.PI / 2);
    c.font = `900 240px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = 'rgba(0,245,255,0.22)';
    const scrollX = lerp(-480, 480, p);
    c.fillText('NEON PULSE   NEON PULSE', scrollX, 0);
    c.restore();

    const panels = [
      { bg: PAL.magenta, pose: 'takeoff', tint: PAL.bg, label: '01 // TAKEOFF', delay: 0.0 },
      { bg: PAL.bg, pose: 'tuck', tint: PAL.cyan, label: '02 // TUCK', delay: 0.14 },
      { bg: PAL.cyan, pose: 'land', tint: PAL.bg, label: '03 // LAND', delay: 0.28 },
    ];

    const pw = (W - 120) / 3;
    const gap = 24;
    panels.forEach((pn, i) => {
      const pp = eo(seg(p, pn.delay, pn.delay + 0.35));
      const x0 = 36 + i * (pw + gap);
      const y0 = 110;
      const ph = H - 220;

      c.save();
      c.beginPath();
      c.rect(x0, y0, pw, ph * pp);
      c.clip();

      c.fillStyle = pn.bg;
      c.fillRect(x0, y0, pw, ph);

      // Stroboscopic freeze pose
      const bob = Math.sin(p * Math.PI * 2 + i) * 18;
      drawLikkaPose(c, pn.pose, x0 + pw / 2, y0 + ph * 0.52 + bob, 1.55, 0, p, pn.tint);

      // Panel label
      c.fillStyle = pn.tint;
      c.font = `900 30px ${FONT_MONO}`;
      c.fillText(pn.label, x0 + 24, y0 + ph - 28);
      c.restore();

      c.strokeStyle = PAL.white;
      c.lineWidth = 4;
      c.strokeRect(x0, y0, pw, ph);
    });

    drawShutterFlash(c, localT, 0.07, PAL.cyan);
  }

  function renderCut05(c, p, localT) {
    // 4.00 - 5.10s: Leaps through rotating ring of typography -> snap-zoom on face
    fillBg(c, PAL.bg);
    const zoomP = eo(seg(p, 0.62, 1.0));

    if (zoomP < 0.35) {
      // Rotating ring of typography: NO SIGNAL // NO LIMITS // NEON
      const ringText = 'NO SIGNAL // NO LIMITS // NEON // ';
      c.save();
      c.translate(W / 2, H / 2);
      c.font = `900 68px ${FONT_DISPLAY}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      const scatter = eo(seg(p, 0.42, 0.72));
      for (let i = 0; i < ringText.length; i++) {
        const a = (i / ringText.length) * Math.PI * 2 + p * 2.8;
        const rx = 460 + scatter * 600;
        const ry = 210 + scatter * 320;
        const px = Math.cos(a) * rx;
        const py = Math.sin(a) * ry;
        const depth = Math.sin(a);
        c.save();
        c.translate(px, py);
        c.scale(1 + depth * 0.35, 1 + depth * 0.35);
        c.fillStyle = depth > 0 ? PAL.cyan : PAL.magenta;
        c.globalAlpha = 0.45 + (depth + 1) * 0.27;
        c.fillText(ringText[i], 0, 0);
        c.restore();
      }
      c.restore();

      // Likka leaping & spinning through the ring
      const leapS = lerp(0.85, 1.85, eo(seg(p, 0, 0.65)));
      drawLikkaPose(c, 'leap', W / 2, lerp(H * 0.65, H * 0.45, p), leapS, p * 0.7, p);
    } else {
      // Snap-zoom onto her confident face
      drawSpeedLines(c, W / 2, H / 2, 42, 220, 980, p * 3, PAL.cyan, 505, 5);
      const bustScale = lerp(1.1, 2.35, eo(seg(p, 0.65, 1.0)));
      drawLikkaBust(c, W / 2, H * 0.56, bustScale, p);
    }
    drawShutterFlash(c, localT, 0.08, PAL.lime);
  }

  function renderCut06(c, p, localT) {
    // 5.10 - 6.00s: White editorial card, huge black DASH + neon magenta slash; she vaults over D
    fillBg(c, PAL.white);

    // Neon magenta diagonal slash
    c.save();
    c.fillStyle = PAL.magenta;
    c.beginPath();
    c.moveTo(W * 0.62, 0);
    c.lineTo(W * 0.76, 0);
    c.lineTo(W * 0.42, H);
    c.lineTo(W * 0.28, H);
    c.closePath();
    c.fill();
    c.restore();

    // Spring compression of DASH under her hand
    const hit = Math.exp(-Math.pow((p - 0.45) * 7, 2));
    const sy = 1 - hit * 0.24;
    const sx = 1 + hit * 0.12;
    c.save();
    c.translate(W / 2, H * 0.6);
    c.scale(sx, sy);
    c.font = `900 380px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = PAL.bg;
    c.fillText('DASH', 0, 0);
    c.restore();

    // Vaulting Likka arcing over the word
    const vx = lerp(W * 0.16, W * 0.84, eio(p));
    const vy = H * 0.44 - Math.sin(p * Math.PI) * 230;
    const vrot = lerp(-0.5, 0.65, p);
    drawLikkaPose(c, 'vault', vx, vy, 1.55, vrot, p);

    drawShutterFlash(c, localT, 0.07, PAL.bg);
  }

  function renderCut07(c, p, localT) {
    // 6.00 - 7.00s: Electric-cyan field with black diagonal stripe; 3 stroboscopic ghost back-flips + rotating FLIP
    fillBg(c, PAL.cyan);

    // Black diagonal stripe
    c.save();
    c.fillStyle = PAL.bg;
    c.beginPath();
    c.moveTo(0, H * 0.75);
    c.lineTo(W, H * 0.05);
    c.lineTo(W, H * 0.35);
    c.lineTo(0, H * 1.05);
    c.closePath();
    c.fill();
    c.restore();

    // Outlined giant FLIP rotating 180 deg in sync
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate(lerp(0, Math.PI, eio(p)));
    c.font = `900 270px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.lineWidth = 9;
    c.strokeStyle = PAL.white;
    c.strokeText('FLIP', 0, 0);
    c.restore();

    // 3 stroboscopic ghost frames along diagonal
    const ghosts = [
      { offset: -0.14, tint: PAL.magenta, alpha: 0.45 },
      { offset: -0.07, tint: PAL.lime, alpha: 0.65 },
      { offset: 0.0, tint: null, alpha: 1.0 },
    ];
    ghosts.forEach((g) => {
      const gp = clamp(p + g.offset, 0, 1);
      const gx = lerp(W * 0.22, W * 0.78, gp);
      const gy = lerp(H * 0.72, H * 0.28, gp) - Math.sin(gp * Math.PI) * 120;
      const grot = lerp(0, -Math.PI * 2, gp);
      c.save();
      c.globalAlpha = g.alpha;
      drawLikkaPose(c, 'backflip', gx, gy, 1.45, grot, gp, g.tint);
      c.restore();
    });

    drawShutterFlash(c, localT, 0.07, PAL.magenta);
  }

  function renderCut08(c, p, localT) {
    // 7.00 - 8.00s: Kinetic type barrage: GLOW / FAST / SHARP / NEON + knee-slide
    const words = ['GLOW', 'FAST', 'SHARP', 'NEON'];
    const beatIdx = Math.min(3, Math.floor(p * 4));
    const beatP = (p * 4) % 1;
    const bgs = [PAL.bg, PAL.magenta, PAL.bg, PAL.cyan];
    const fgs = [PAL.cyan, PAL.white, PAL.lime, PAL.bg];

    fillBg(c, bgs[beatIdx]);
    drawHalftone(c, W / 2, H / 2, 650, 32, fgs[beatIdx], 0.16);

    // Slamming word
    const wScale = lerp(1.65, 1.0, eo(seg(beatP, 0, 0.35)));
    c.save();
    c.translate(W / 2, H * 0.42);
    c.scale(wScale, wScale);
    c.font = `900 360px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = fgs[beatIdx];
    c.fillText(words[beatIdx], 0, 0);
    c.restore();

    // Knee-sliding Likka across foreground
    const kx = lerp(W * 0.18, W * 0.85, p);
    drawLikkaPose(c, 'kneeslide', kx, H * 0.72, 1.7, 0.05, p);

    // Neon particles bursting from sneakers
    const rng = mulberry(808 + beatIdx);
    for (let i = 0; i < 24; i++) {
      const px = kx - 80 - rng() * 320;
      const py = H * 0.76 + (rng() - 0.5) * 140;
      c.fillStyle = i % 2 === 0 ? PAL.lime : PAL.white;
      c.fillRect(px, py, 16, 8);
    }

    drawShutterFlash(c, beatP * 0.25, 0.05, PAL.white);
  }

  function renderCut09(c, p, localT) {
    // 8.00 - 9.00s: Black frame, 3D tilting wireframe grid; wall-run -> freeze + Target Lock
    fillBg(c, PAL.bg);

    // 3D perspective wireframe grid
    const tilt = lerp(0.15, 0.55, eo(seg(p, 0, 0.5)));
    c.save();
    c.strokeStyle = PAL.cyan;
    c.lineWidth = 2;
    c.globalAlpha = 0.45;
    for (let i = -8; i <= 8; i++) {
      const xTop = W / 2 + i * 95;
      const xBot = W / 2 + i * 240;
      c.beginPath();
      c.moveTo(xTop, H * (0.15 + tilt * 0.2));
      c.lineTo(xBot, H);
      c.stroke();
    }
    for (let j = 0; j <= 10; j++) {
      const t = j / 10;
      const y = lerp(H * (0.15 + tilt * 0.2), H, t * t);
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(W, y);
      c.stroke();
    }
    c.restore();

    // Wall-run -> freeze at 0.48
    const moveP = clamp(p / 0.48, 0, 1);
    const lx = lerp(W * 0.25, W * 0.52, eo(moveP));
    const ly = lerp(H * 0.78, H * 0.48, eo(moveP));
    drawLikkaPose(c, 'wallrun', lx, ly, 1.55, -0.25 * eo(moveP), p);

    // Target lock stamp once frozen
    if (p >= 0.48) {
      const lockP = eo(seg(p, 0.48, 0.72));
      const r = lerp(420, 235, lockP);
      c.save();
      c.translate(lx, ly - 30);
      c.strokeStyle = PAL.magenta;
      c.lineWidth = 10;
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.stroke();

      // Crosshair brackets
      c.strokeStyle = PAL.lime;
      c.lineWidth = 4;
      for (let k = 0; k < 4; k++) {
        c.rotate(Math.PI / 2);
        c.beginPath();
        c.moveTo(r + 18, 0);
        c.lineTo(r + 58, 0);
        c.stroke();
      }

      c.fillStyle = PAL.lime;
      c.font = `900 28px ${FONT_MONO}`;
      c.fillText('TARGET LOCK // 99.8%', r + 30, -r + 20);
      c.restore();
    }

    drawShutterFlash(c, localT, 0.08, PAL.cyan);
  }

  function renderCut10(c, p, localT) {
    // 9.00 - 10.10s: Dives toward camera through 5 shattering panes revealing L-I-K-K-A; foreground sneaker wipe
    fillBg(c, PAL.bg);
    const letters = ['L', 'I', 'K', 'K', 'A'];
    const colors = [PAL.cyan, PAL.magenta, PAL.white, PAL.lime, PAL.cyan];

    // Reveal giant letter behind panes
    const idx = Math.min(4, Math.floor(p * 5));
    c.save();
    c.font = `900 620px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = colors[idx];
    c.globalAlpha = 0.28;
    c.fillText(letters[idx], W / 2, H / 2);
    c.restore();

    // Shattering pane shards
    const paneP = (p * 5) % 1;
    const rng = mulberry(1010 + idx);
    for (let i = 0; i < 14; i++) {
      const sx = W / 2 + (rng() - 0.5) * 900 * (0.3 + paneP * 1.4);
      const sy = H / 2 + (rng() - 0.5) * 700 * (0.3 + paneP * 1.4);
      c.save();
      c.translate(sx, sy);
      c.rotate(paneP * (rng() - 0.5) * 3);
      c.fillStyle = colors[(idx + i) % 5];
      c.globalAlpha = 1 - paneP * 0.7;
      c.beginPath();
      c.moveTo(-90, -40);
      c.lineTo(80, 10);
      c.lineTo(-20, 70);
      c.closePath();
      c.fill();
      c.restore();
    }

    // Diving Likka scaling toward camera
    const diveS = lerp(0.9, 2.7, ei(p));
    drawLikkaPose(c, 'dive', W / 2, H * 0.52, diveS, 0, p);

    // Foreground sneaker wipe in final 0.18s
    const wipeP = seg(p, 0.82, 1.0);
    if (wipeP > 0) {
      c.save();
      c.translate(lerp(-W * 0.6, W * 0.5, eo(wipeP)), H * 0.55);
      c.rotate(-0.18);
      c.fillStyle = PAL.bg;
      c.fillRect(-520, -240, 1040, 360);
      c.fillStyle = PAL.lime;
      c.fillRect(-540, 110, 1080, 120);
      c.restore();
    }
    drawShutterFlash(c, localT, 0.08, PAL.white);
  }

  function renderCut11(c, p, localT) {
    // 10.10 - 11.10s: Rapid-fire poster montage (01-04)
    const idx = Math.min(3, Math.floor(p * 4));
    const posters = [
      { bg: PAL.magenta, fg: PAL.bg, accent: PAL.white, num: '01', pose: 'backflip', title: 'AIRBORNE' },
      { bg: PAL.bg, fg: PAL.cyan, accent: PAL.magenta, num: '02', pose: 'slide', title: 'VELOCITY' },
      { bg: PAL.white, fg: PAL.bg, accent: PAL.cyan, num: '03', pose: 'land', title: 'IMPACT' },
      { bg: PAL.cyan, fg: PAL.bg, accent: PAL.lime, num: '04', pose: 'pockets', title: 'LIKKA' },
    ];
    const ps = posters[idx];
    fillBg(c, ps.bg);

    // Bold diagonal slash
    c.fillStyle = ps.accent;
    c.beginPath();
    c.moveTo(W * 0.48, 0);
    c.lineTo(W * 0.64, 0);
    c.lineTo(W * 0.36, H);
    c.lineTo(W * 0.2, H);
    c.closePath();
    c.fill();

    // Oversized number 01-04
    c.save();
    c.font = `900 540px ${FONT_DISPLAY}`;
    c.textAlign = 'left';
    c.textBaseline = 'top';
    c.fillStyle = ps.fg;
    c.globalAlpha = 0.22;
    c.fillText(ps.num, 70, 50);
    c.restore();

    // Character pose
    drawLikkaPose(c, ps.pose, W * 0.56, H * 0.54, 2.05, 0, p);

    // Title & barcode
    c.fillStyle = ps.fg;
    c.font = `900 130px ${FONT_DISPLAY}`;
    c.fillText(ps.title, 90, H - 140);
    drawBarcode(c, W - 440, H - 190, 340, 75, 1100 + idx, ps.fg);
  }

  function renderCut12(c, p, localT) {
    // 11.10 - 12.10s: High-frequency neon strobe & combat stance + OVERDRIVE
    const strobe = Math.floor(p * 12) % 3;
    const bg = strobe === 0 ? PAL.bg : strobe === 1 ? '#170616' : '#041720';
    fillBg(c, bg);

    // Concentric shockwave rings
    for (let i = 0; i < 4; i++) {
      const rp = (p * 2 + i * 0.25) % 1;
      c.save();
      c.strokeStyle = i % 2 === 0 ? PAL.magenta : PAL.cyan;
      c.lineWidth = 6;
      c.globalAlpha = 1 - rp;
      c.beginPath();
      c.arc(W / 2, H / 2, 120 + rp * 760, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }

    drawSpeedLines(c, W / 2, H / 2, 54, 260, 960, p * 4, PAL.lime, 1212, 4);

    // Giant OVERDRIVE banner
    c.save();
    c.font = `900 210px ${FONT_DISPLAY}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = PAL.white;
    c.globalAlpha = 0.16;
    c.fillText('OVERDRIVE', W / 2, H * 0.45);
    c.restore();

    drawLikkaPose(c, 'combat', W / 2, H * 0.54, 1.9, 0, p);
    drawShutterFlash(c, localT, 0.07, PAL.magenta);
  }

  function renderCut13(c, p, localT) {
    // 12.10 - 13.00s: Final Title Card Lockup: LIKKA // NEON CHARACTER REVEAL
    fillBg(c, PAL.bg);
    drawHalftone(c, W * 0.3, H * 0.5, 480, 28, PAL.magenta, 0.18);

    // Geometric emblem behind Likka bust
    const emp = eo(seg(p, 0, 0.35));
    c.save();
    c.translate(W * 0.32, H * 0.52);
    c.scale(emp, emp);
    c.shadowColor = PAL.cyan;
    c.shadowBlur = 28;
    c.strokeStyle = PAL.cyan;
    c.lineWidth = 10;
    c.beginPath();
    c.arc(0, 0, 290, 0, Math.PI * 2);
    c.stroke();

    c.shadowColor = PAL.magenta;
    c.shadowBlur = 24;
    c.strokeStyle = PAL.magenta;
    c.lineWidth = 6;
    c.strokeRect(-230, -230, 460, 460);
    c.restore();

    // Likka hero bust
    drawLikkaBust(c, W * 0.32, H * 0.56, lerp(1.05, 1.12, eo(p)), p);

    // Right-side clean typographic lockup
    const tp = eo(seg(p, 0.05, 0.4));
    c.save();
    c.translate(W * 0.54 + (1 - tp) * 80, H * 0.44);
    c.globalAlpha = tp;

    c.fillStyle = PAL.lime;
    c.font = `900 28px ${FONT_MONO}`;
    c.fillText('NEON // CHARACTER REVEAL', 0, -110);

    c.fillStyle = PAL.white;
    c.font = `900 220px ${FONT_DISPLAY}`;
    c.fillText('LIKKA', -8, 65);

    c.fillStyle = PAL.cyan;
    c.fillRect(0, 95, 620, 8);

    c.fillStyle = PAL.silver;
    c.font = `700 26px ${FONT_MONO}`;
    c.fillText('UNIT LK-04  ·  PURE JS  ·  ZERO ASSETS', 0, 145);

    drawBarcode(c, 0, 185, 380, 58, 1313, PAL.white);
    c.restore();

    drawShutterFlash(c, localT, 0.09, PAL.white);
  }

  const CUT_FNS = [
    renderCut01, renderCut02, renderCut03, renderCut04, renderCut05,
    renderCut06, renderCut07, renderCut08, renderCut09, renderCut10,
    renderCut11, renderCut12, renderCut13,
  ];

  // ---------------- Main Deterministic Render ----------------

  window.DUR = DUR;

  window.render = function render(t) {
    t = clamp(t, 0, DUR - 1e-4);
    const cut = CUTS.find((c) => t >= c.t0 && t < c.t1) || CUTS[CUTS.length - 1];
    const localT = t - cut.t0;
    const p = clamp(localT / (cut.t1 - cut.t0), 0, 1);

    // Impact camera shake & RGB split on cut entry
    const entryImpulse = Math.exp(-localT * 18);
    const shakePx = entryImpulse * 22;
    const splitPx = entryImpulse * 16 + (cut.id === 12 ? 7 : 0);

    ctx.clearRect(0, 0, W, H);
    drawWithSplit(ctx, splitPx, (targetCtx) => {
      targetCtx.save();
      applyShake(targetCtx, Math.floor(t * 24) + cut.id * 97, shakePx);
      CUT_FNS[cut.id - 1](targetCtx, p, localT);
      targetCtx.restore();
    });

    const lightBg = cut.id === 6 || (cut.id === 11 && Math.floor(p * 4) === 2);
    drawUITicks(ctx, t, cut, lightBg);
  };

  window.TEXTS = function TEXTS(t) {
    // Kinetic motion-graphics labels are stylistic/pass-through except final title card
    if (t >= 12.1) {
      return [
        { id: 'title-likka', text: 'LIKKA', x0: 1020, y0: 360, x1: 1750, y1: 560, pass: true },
      ];
    }
    return [];
  };

  window.READY = true;
})();
