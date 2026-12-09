(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initHeroShader(canvas, getTheme) {
    if (!canvas) return { setTheme() {} };
    let isDark = getTheme() === "dark";
    let isVisible = true;
    let rafId = 0;

    let mouseX = 0.62;
    let mouseY = 0.42;
    let targetX = 0.62;
    let targetY = 0.42;

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetY = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance"
    });

    if (gl) {
      const vertSrc = `#version 300 es
        in vec2 a_pos;
        out vec2 v_uv;
        void main() {
          v_uv = a_pos * 0.5 + 0.5;
          gl_Position = vec4(a_pos, 0.0, 1.0);
        }`;

      const fragSrc = `#version 300 es
        precision highp float;
        in vec2 v_uv;
        uniform vec2 u_res;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform float u_dark;
        out vec4 outColor;

        void main() {
          float aspect = u_res.x / max(u_res.y, 1.0);
          vec2 uv = (v_uv - 0.5) * vec2(aspect, 1.0);
          vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

          float t = u_time * 0.24;
          float wave1 = sin(uv.x * 2.1 + t + cos(uv.y * 1.7 - t * 0.8));
          float wave2 = cos(uv.y * 2.4 - t * 0.7 + sin(uv.x * 1.5 + t * 0.6));
          float wave3 = sin((uv.x + uv.y) * 1.8 + t * 0.5);
          float field = (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.20) * 0.5 + 0.5;

          float distM = length(uv - m);
          float lampGlow = exp(-distM * distM * 2.35);
          float rightGlow = exp(-length(uv - vec2(0.32 * aspect, 0.06)) * 1.35);

          vec3 darkBase = vec3(0.047, 0.039, 0.035);
          vec3 darkMist = vec3(0.115, 0.082, 0.056);
          vec3 darkAmber = vec3(0.914, 0.706, 0.486);

          vec3 lightBase = vec3(0.965, 0.953, 0.925);
          vec3 lightMist = vec3(0.915, 0.875, 0.815);
          vec3 lightAmber = vec3(0.765, 0.365, 0.195);

          vec3 colDark = mix(darkBase, darkMist, field * 0.72);
          colDark += darkAmber * (lampGlow * 0.22 + rightGlow * 0.16 * (0.65 + 0.35 * field));

          vec3 colLight = mix(lightBase, lightMist, field * 0.65);
          colLight = mix(colLight, lightAmber, lampGlow * 0.14 + rightGlow * 0.09 * field);

          // Left-side vignette for crisp editorial typography contrast
          float leftScrim = smoothstep(-0.55 * aspect, 0.25 * aspect, uv.x);
          colDark = mix(darkBase * 0.94, colDark, 0.38 + 0.62 * leftScrim);

          vec3 finalCol = mix(colLight, colDark, u_dark);
          outColor = vec4(finalCol, 1.0);
        }`;

      const compile = (type, src) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, vertSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
      const prog = vs && fs ? gl.createProgram() : null;

      if (prog) {
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
      }

      if (prog && gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const locPos = gl.getAttribLocation(prog, "a_pos");
        const locRes = gl.getUniformLocation(prog, "u_res");
        const locTime = gl.getUniformLocation(prog, "u_time");
        const locMouse = gl.getUniformLocation(prog, "u_mouse");
        const locDark = gl.getUniformLocation(prog, "u_dark");

        let darkMix = isDark ? 1.0 : 0.0;
        const start = performance.now();

        const resizeGL = () => {
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          const w = Math.max(2, Math.floor(canvas.clientWidth * dpr));
          const h = Math.max(2, Math.floor(canvas.clientHeight * dpr));
          if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
          }
          gl.viewport(0, 0, canvas.width, canvas.height);
        };

        const renderGL = (now) => {
          if (!isVisible) return;
          resizeGL();
          mouseX += (targetX - mouseX) * 0.06;
          mouseY += (targetY - mouseY) * 0.06;
          darkMix += ((isDark ? 1.0 : 0.0) - darkMix) * 0.08;

          gl.useProgram(prog);
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.enableVertexAttribArray(locPos);
          gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
          gl.uniform2f(locRes, canvas.width, canvas.height);
          gl.uniform1f(locTime, prefersReducedMotion.matches ? 2.4 : (now - start) / 1000);
          gl.uniform2f(locMouse, mouseX, mouseY);
          gl.uniform1f(locDark, darkMix);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

          if (!prefersReducedMotion.matches) {
            rafId = requestAnimationFrame(renderGL);
          }
        };

        const observer = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
            if (isVisible) {
              cancelAnimationFrame(rafId);
              rafId = requestAnimationFrame(renderGL);
            } else {
              cancelAnimationFrame(rafId);
            }
          },
          { threshold: 0.01 }
        );
        observer.observe(canvas);
        canvas.setAttribute("data-renderer", "webgl2");
        rafId = requestAnimationFrame(renderGL);

        return {
          setTheme(dark) {
            isDark = dark;
            if (prefersReducedMotion.matches) requestAnimationFrame(renderGL);
          }
        };
      }
    }

    // 2D Canvas fallback if WebGL2 is unavailable
    const ctx = canvas.getContext("2d");
    if (!ctx) return { setTheme() {} };
    const start2d = performance.now();

    const draw2d = (now) => {
      if (!isVisible) return;
      const w = (canvas.width = Math.max(2, canvas.clientWidth));
      const h = (canvas.height = Math.max(2, canvas.clientHeight));
      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;

      ctx.fillStyle = isDark ? "#0c0a09" : "#f6f3ec";
      ctx.fillRect(0, 0, w, h);

      const t = prefersReducedMotion.matches ? 0 : (now - start2d) / 1000;
      const gx = w * (0.64 + Math.sin(t * 0.35) * 0.04) * 0.5 + w * mouseX * 0.5;
      const gy = h * (0.45 + Math.cos(t * 0.3) * 0.04) * 0.5 + h * (1 - mouseY) * 0.5;
      const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(w, h) * 0.55);
      grad.addColorStop(0, isDark ? "rgba(233, 180, 124, 0.24)" : "rgba(184, 82, 42, 0.16)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (!prefersReducedMotion.matches) {
        rafId = requestAnimationFrame(draw2d);
      }
    };

    const observer2d = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(draw2d);
      }
    });
    observer2d.observe(canvas);
    canvas.setAttribute("data-renderer", "2d");
    rafId = requestAnimationFrame(draw2d);

    return {
      setTheme(dark) {
        isDark = dark;
        if (prefersReducedMotion.matches) requestAnimationFrame(draw2d);
      }
    };
  }

  function initWorkflowCanvas(canvas, getLang, getTheme) {
    if (!canvas) return { refresh() {} };
    const ctx = canvas.getContext("2d");
    if (!ctx) return { refresh() {} };

    let isVisible = true;
    let rafId = 0;
    let hoveredId = null;
    let pointer = { x: -999, y: -999 };
    const start = performance.now();

    const labels = {
      zh: {
        input: "灵感 · 摄影与历史",
        mid0: "Gemini 4 Neon",
        mid1: "Codex · Three.js",
        mid2: "OpenMotion / Canvas",
        output: "17 件真实作品上线"
      },
      en: {
        input: "Curiosity · Photo & History",
        mid0: "Gemini 4 Neon",
        mid1: "Codex · Three.js",
        mid2: "OpenMotion / Canvas",
        output: "17 Shipped Works"
      }
    };

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    canvas.addEventListener("pointerleave", () => {
      hoveredId = null;
      pointer.x = -999;
      pointer.y = -999;
    });

    const cubicPoint = (p0, p1, p2, p3, u) => {
      const inv = 1 - u;
      return {
        x: inv * inv * inv * p0.x + 3 * inv * inv * u * p1.x + 3 * inv * u * u * p2.x + u * u * u * p3.x,
        y: inv * inv * inv * p0.y + 3 * inv * inv * u * p1.y + 3 * inv * u * u * p2.y + u * u * u * p3.y
      };
    };

    const drawRoundedRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
    };

    const draw = (now) => {
      if (!isVisible) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth || 800;
      const ch = canvas.clientHeight || 170;
      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cw, ch);

      const dark = getTheme() === "dark";
      const t = labels[getLang()] || labels.zh;
      const compact = cw < 620;
      const nodeW = compact ? Math.min(116, cw * 0.28) : Math.min(182, cw * 0.22);
      const nodeH = compact ? 32 : 36;

      const colL = compact ? 10 : 28;
      const colM = cw * 0.5 - nodeW * 0.5;
      const colR = cw - nodeW - (compact ? 10 : 28);

      const nodes = [
        { id: "in", x: colL, y: ch * 0.5 - nodeH * 0.5, label: t.input, role: "source" },
        { id: "m0", x: colM, y: ch * 0.2 - nodeH * 0.5, label: t.mid0, role: "agent" },
        { id: "m1", x: colM, y: ch * 0.5 - nodeH * 0.5, label: t.mid1, role: "agent" },
        { id: "m2", x: colM, y: ch * 0.8 - nodeH * 0.5, label: t.mid2, role: "agent" },
        { id: "out", x: colR, y: ch * 0.5 - nodeH * 0.5, label: t.output, role: "ship" }
      ];

      hoveredId = null;
      for (const n of nodes) {
        if (pointer.x >= n.x && pointer.x <= n.x + nodeW && pointer.y >= n.y && pointer.y <= n.y + nodeH) {
          hoveredId = n.id;
        }
      }

      const edges = [
        [nodes[0], nodes[1], 0.0],
        [nodes[0], nodes[2], 0.33],
        [nodes[0], nodes[3], 0.66],
        [nodes[1], nodes[4], 0.16],
        [nodes[2], nodes[4], 0.5],
        [nodes[3], nodes[4], 0.82]
      ];

      const accent = dark ? "#e9b47c" : "#b8522a";
      const lineIdle = dark ? "rgba(239, 231, 218, 0.16)" : "rgba(22, 20, 18, 0.16)";
      const lineActive = dark ? "rgba(233, 180, 124, 0.62)" : "rgba(184, 82, 42, 0.55)";
      const elapsed = prefersReducedMotion.matches ? 0.5 : (now - start) / 1000;

      for (const [from, to, offset] of edges) {
        const p0 = { x: from.x + nodeW, y: from.y + nodeH * 0.5 };
        const p3 = { x: to.x, y: to.y + nodeH * 0.5 };
        const dx = Math.max(38, Math.abs(p3.x - p0.x) * 0.55);
        const p1 = { x: p0.x + dx, y: p0.y };
        const p2 = { x: p3.x - dx, y: p3.y };
        const active = hoveredId && (hoveredId === from.id || hoveredId === to.id || hoveredId === "in" || hoveredId === "out");

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
        ctx.strokeStyle = active ? lineActive : lineIdle;
        ctx.lineWidth = active ? 1.8 : 1.15;
        ctx.stroke();

        // Luminous token packet
        const u = (elapsed * 0.42 + offset) % 1;
        const pt = cubicPoint(p0, p1, p2, p3, u);
        const fade = Math.sin(u * Math.PI);
        ctx.save();
        ctx.globalAlpha = fade * (active ? 1 : 0.85);
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, active ? 3.6 : 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (const n of nodes) {
        const isHov = hoveredId === n.id;
        drawRoundedRect(n.x, n.y, nodeW, nodeH, 999);
        ctx.fillStyle = dark ? (isHov ? "#221d19" : "#181411") : isHov ? "#fff8f3" : "#ffffff";
        ctx.fill();
        ctx.strokeStyle = isHov || n.role === "ship" ? accent : dark ? "rgba(239,231,218,0.18)" : "rgba(22,20,18,0.16)";
        ctx.lineWidth = isHov ? 1.5 : 1;
        ctx.stroke();

        // Status dot
        ctx.beginPath();
        ctx.arc(n.x + 13, n.y + nodeH * 0.5, 3, 0, Math.PI * 2);
        ctx.fillStyle = n.role === "ship" ? (dark ? "#5cd69a" : "#1f7a4c") : accent;
        ctx.fill();

        ctx.fillStyle = dark ? "#efe7da" : "#161412";
        ctx.font = `${compact ? 10 : 12}px "Plus Jakarta Sans", "PingFang SC", sans-serif`;
        ctx.textBaseline = "middle";
        ctx.fillText(n.label, n.x + 23, n.y + nodeH * 0.5 + 0.5, nodeW - 30);
      }

      ctx.restore();
      if (!prefersReducedMotion.matches) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);
    rafId = requestAnimationFrame(draw);

    return {
      refresh() {
        if (prefersReducedMotion.matches) requestAnimationFrame(draw);
      }
    };
  }

  window.LIKKA_MOTION = { initHeroShader, initWorkflowCanvas };
})();
