import { useEffect, useRef } from 'react';

/**
 * ServicePhysicsVisual
 * 7 bespoke, real-time HTML5 Canvas engineering animations — one for each official Megakem service.
 * Designed for high-FPS, DPR-sharp rendering with pointer interactivity & zero external dependencies.
 *
 * Variants:
 * - 'waterproofing'   : Hydrophobic water-droplet beading & elastomeric barrier deflection
 * - 'fire-protection' : Intumescent thermal expansion barrier deflecting rising heat/embers
 * - 'concrete-repair' : Crystalline micro-crack self-healing & steel rebar anti-corrosion pulses
 * - 'retrofitting'    : High-tensile CFRP carbon-fiber weave & structural load redistribution
 * - 'flooring'        : Self-leveling epoxy/PU mirror-gloss pour & specular light sweep
 * - 'diagnostics'     : Live GPR radar & ultrasonic pulse-echo concrete rebar scanner
 * - 'geotechnical'    : Sub-surface soil strata & grout injection consolidation plumes
 */
export default function ServicePhysicsVisual({
  variant = 'waterproofing',
  className = '',
  interactive = true,
  compact = false,
}) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(10, Math.floor(rect.width));
      height = Math.max(10, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Pre-seeded particles per variant
    const drops = Array.from({ length: compact ? 28 : 54 }, () => ({
      x: Math.random() * 800,
      y: Math.random() * -300,
      vy: 2.2 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.4,
      r: 2 + Math.random() * 2.6,
      bounced: false,
      alpha: 0.6 + Math.random() * 0.4,
    }));

    const ripples = [];

    const embers = Array.from({ length: compact ? 24 : 48 }, () => ({
      x: Math.random() * 800,
      y: 200 + Math.random() * 250,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -(1.1 + Math.random() * 2.1),
      r: 1.5 + Math.random() * 2.5,
      heat: Math.random(),
    }));

    const rebarNodes = [
      { rx: 0.18, ry: 0.52, depth: '42mm' },
      { rx: 0.36, ry: 0.48, depth: '38mm' },
      { rx: 0.54, ry: 0.55, depth: '46mm' },
      { rx: 0.72, ry: 0.49, depth: '40mm' },
      { rx: 0.86, ry: 0.53, depth: '44mm' },
    ];

    const groutPlumes = [
      { rx: 0.25, ry: 0.62, phase: 0 },
      { rx: 0.5, ry: 0.54, phase: 2.1 },
      { rx: 0.75, ry: 0.66, phase: 4.2 },
    ];

    let t = 0;

    const drawGrid = (alpha = 0.06) => {
      ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
      ctx.lineWidth = 1;
      const step = compact ? 28 : 36;
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    };

    const drawWaterproofing = () => {
      // Deep hydro backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#041220');
      bg.addColorStop(0.62, '#07223a');
      bg.addColorStop(1, '#041423');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      drawGrid(0.055);

      const barrierY = height * 0.64;

      // Protected dry concrete slab below barrier
      ctx.fillStyle = 'rgba(13, 68, 108, 0.28)';
      ctx.fillRect(0, barrierY + 6, width, height - barrierY);

      // Subtle concrete aggregate dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      for (let i = 0; i < (compact ? 24 : 50); i += 1) {
        const ax = ((i * 97) % width);
        const ay = barrierY + 16 + ((i * 53) % Math.max(20, height - barrierY - 20));
        ctx.fillRect(ax, ay, 2, 2);
      }

      // Elastomeric Megakem Hydrophobic Membrane Wave
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, barrierY);
      for (let x = 0; x <= width; x += 12) {
        const wave = Math.sin(x * 0.018 + t * 2.1) * 3.2 + Math.cos(x * 0.032 - t * 1.4) * 1.8;
        ctx.lineTo(x, barrierY + wave);
      }
      ctx.lineWidth = 4;
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(0.5, '#bdd630');
      grad.addColorStop(1, '#38bdf8');
      ctx.strokeStyle = grad;
      ctx.shadowColor = 'rgba(189, 214, 48, 0.45)';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();

      // Secondary crystalline seal layer
      ctx.beginPath();
      ctx.moveTo(0, barrierY + 9);
      for (let x = 0; x <= width; x += 16) {
        ctx.lineTo(x, barrierY + 9 + Math.sin(x * 0.02 + t * 1.5) * 1.5);
      }
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Interactive cursor hydrophobic field ring
      const ptr = pointerRef.current;
      if (interactive && ptr.active) {
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, 44 + Math.sin(t * 4) * 4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(189, 214, 48, 0.35)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Falling & beading water droplets
      for (const d of drops) {
        if (d.x > width) d.x = Math.random() * width;
        d.x += d.vx;
        d.y += d.vy;
        if (d.bounced) {
          d.vy += 0.22; // gravity after bounce
          d.alpha -= 0.022;
        }

        // Cursor hydrophobic repulsion
        if (interactive && ptr.active) {
          const dx = d.x - ptr.x;
          const dy = d.y - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 56 && dist > 1) {
            d.vx += (dx / dist) * 0.45;
            d.vy += (dy / dist) * 0.35;
          }
        }

        const localBarrier =
          barrierY + Math.sin(d.x * 0.018 + t * 2.1) * 3.2 - d.r;

        if (!d.bounced && d.y >= localBarrier) {
          d.y = localBarrier;
          d.bounced = true;
          d.vy = -(1.4 + Math.random() * 2.2);
          d.vx = (Math.random() - 0.5) * 3.4;
          if (ripples.length < 18) {
            ripples.push({ x: d.x, y: barrierY, r: 2, alpha: 0.75 });
          }
        }

        if (d.alpha <= 0.04 || d.y > height || d.x < -20 || d.x > width + 20) {
          d.x = Math.random() * width;
          d.y = -10 - Math.random() * 80;
          d.vy = 2.2 + Math.random() * 2.6;
          d.vx = (Math.random() - 0.5) * 0.45;
          d.bounced = false;
          d.alpha = 0.65 + Math.random() * 0.35;
        }

        // Draw glossy water bead / streak
        ctx.save();
        ctx.fillStyle = `rgba(125, 211, 252, ${d.alpha})`;
        ctx.beginPath();
        if (!d.bounced) {
          ctx.ellipse(d.x, d.y, d.r * 0.72, d.r * 1.45, 0, 0, Math.PI * 2);
        } else {
          ctx.arc(d.x, d.y, d.r * 0.95, 0, Math.PI * 2);
        }
        ctx.fill();
        // Specular highlight dot
        ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(d.x - d.r * 0.25, d.y - d.r * 0.25, d.r * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Surface-tension ripples along barrier
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += 0.95;
        rp.alpha -= 0.028;
        if (rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r * 1.7, rp.r * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(189, 214, 48, ${rp.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      if (!compact) {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('HYDROPHOBIC ELASTOMERIC BARRIER  •  0.0% MOISTURE INGRESS', 16, height - 14);
      }
    };

    const drawFireProtection = () => {
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#041423');
      bg.addColorStop(0.45, '#071f36');
      bg.addColorStop(0.65, '#1e1416');
      bg.addColorStop(1, '#33140e');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      drawGrid(0.045);

      const barrierY = height * 0.48;
      const swell = 10 + Math.sin(t * 2.2) * 3.5;

      // Protected cool MEP zone above
      ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.fillRect(0, 0, width, barrierY - swell);

      // Vertical MEP cable riser / conduit penetrating through firestop seal
      const pipeX = width * 0.5;
      ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.fillRect(pipeX - 18, 0, 36, height);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1;
      ctx.strokeRect(pipeX - 18, 0, 36, height);

      // Intumescent expanding firestop seal collar
      const collarGrad = ctx.createLinearGradient(0, barrierY - swell, 0, barrierY + swell);
      collarGrad.addColorStop(0, '#bdd630');
      collarGrad.addColorStop(0.5, '#f59e0b');
      collarGrad.addColorStop(1, '#ef4444');
      ctx.fillStyle = collarGrad;
      ctx.beginPath();
      ctx.roundRect(14, barrierY - swell * 0.55, width - 28, swell * 1.1, 8);
      ctx.fill();

      // Expanding intumescent collar around pipe
      ctx.fillStyle = 'rgba(189, 214, 48, 0.9)';
      ctx.beginPath();
      ctx.roundRect(pipeX - 34, barrierY - swell * 0.95, 68, swell * 1.9, 10);
      ctx.fill();

      // Rising heat embers deflected below barrier
      for (const e of embers) {
        if (e.x > width) e.x = Math.random() * width;
        e.x += e.vx + Math.sin(t * 3 + e.heat * 6) * 0.4;
        e.y += e.vy;

        if (e.y <= barrierY + swell * 0.7) {
          // Deflected horizontally by intumescent seal
          e.vy = Math.abs(e.vy) * 0.35;
          e.vx = (e.x < width / 2 ? -1 : 1) * (1.8 + Math.random() * 1.8);
        }

        if (e.y > height + 10 || e.x < -10 || e.x > width + 10) {
          e.x = Math.random() * width;
          e.y = height + Math.random() * 25;
          e.vy = -(1.2 + Math.random() * 2.2);
          e.vx = (Math.random() - 0.5) * 0.9;
        }

        ctx.fillStyle = e.heat > 0.5 ? 'rgba(251, 146, 60, 0.85)' : 'rgba(239, 68, 68, 0.78)';
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!compact) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('PROTECTED COMPARTMENT  •  22°C SAFE ZONE', 16, 24);
        ctx.fillStyle = 'rgba(251, 146, 60, 0.85)';
        ctx.fillText('INTUMESCENT THERMAL CONTAINMENT  •  UP TO 240 MIN', 16, height - 14);
      }
    };

    const drawConcreteRepair = () => {
      ctx.fillStyle = '#051526';
      ctx.fillRect(0, 0, width, height);
      drawGrid(0.05);

      const healProgress = (Math.sin(t * 0.9) + 1) / 2; // 0 -> 1 cyclical crystalline heal

      // Embedded steel rebar bars
      const rebarYs = [height * 0.38, height * 0.68];
      rebarYs.forEach((ry, idx) => {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = compact ? 5 : 7;
        ctx.beginPath();
        ctx.moveTo(0, ry);
        ctx.lineTo(width, ry);
        ctx.stroke();

        // Anti-corrosion zinc-epoxy passivation pulse travelling along rebar
        const pulseX = ((t * 110 + idx * 180) % (width + 120)) - 60;
        const pGrad = ctx.createLinearGradient(pulseX - 55, ry, pulseX + 55, ry);
        pGrad.addColorStop(0, 'rgba(189, 214, 48, 0)');
        pGrad.addColorStop(0.5, 'rgba(189, 214, 48, 0.95)');
        pGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.strokeStyle = pGrad;
        ctx.lineWidth = compact ? 5 : 7;
        ctx.beginPath();
        ctx.moveTo(pulseX - 55, ry);
        ctx.lineTo(pulseX + 55, ry);
        ctx.stroke();
      });

      // Jagged structural micro-crack being sealed by crystalline repair mortar
      const pts = [
        [width * 0.34, 0],
        [width * 0.38, height * 0.2],
        [width * 0.35, height * 0.4],
        [width * 0.46, height * 0.56],
        [width * 0.52, height * 0.74],
        [width * 0.58, height],
      ];

      ctx.beginPath();
      pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.45)';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Crystalline healing overlay along crack
      ctx.save();
      ctx.beginPath();
      const maxIdx = Math.max(1, Math.floor(healProgress * (pts.length - 1)));
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i <= maxIdx; i += 1) {
        ctx.lineTo(pts[i][0], pts[i][1]);
      }
      ctx.strokeStyle = '#bdd630';
      ctx.lineWidth = 3.5;
      ctx.shadowColor = 'rgba(189, 214, 48, 0.7)';
      ctx.shadowBlur = 10;
      ctx.stroke();

      // Crystalline nodes growing along sealed path
      for (let i = 1; i <= maxIdx; i += 1) {
        const [cx, cy] = pts[i];
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(cx, cy, 4 + Math.sin(t * 4 + i) * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (!compact) {
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          `CRYSTALLINE CRACK SEALING & CATHODIC PASSIVATION  •  ${Math.round(healProgress * 100)}% SEALED`,
          16,
          height - 14
        );
      }
    };

    const drawRetrofitting = () => {
      ctx.fillStyle = '#041322';
      ctx.fillRect(0, 0, width, height);

      // Bidirectional CFRP carbon-fiber diagonal weave
      const spacing = compact ? 18 : 22;
      ctx.lineWidth = 1.2;
      for (let i = -height; i < width + height; i += spacing) {
        const wave = Math.sin(t * 1.8 + i * 0.03) * 0.14 + 0.16;
        ctx.strokeStyle = `rgba(148, 163, 184, ${wave})`;
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + height, height);
        ctx.stroke();

        ctx.strokeStyle = `rgba(56, 189, 248, ${wave * 0.85})`;
        ctx.beginPath();
        ctx.moveTo(i + height, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }

      // High-tensile load redistribution vectors streaming through CFRP wrap
      for (let lane = 0; lane < 5; lane += 1) {
        const yBase = height * (0.18 + lane * 0.16);
        const flowX = ((t * 120 + lane * 90) % (width + 140)) - 70;
        const grad = ctx.createLinearGradient(flowX - 65, yBase, flowX + 65, yBase);
        grad.addColorStop(0, 'rgba(189, 214, 48, 0)');
        grad.addColorStop(0.5, 'rgba(189, 214, 48, 0.92)');
        grad.addColorStop(1, 'rgba(189, 214, 48, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(flowX - 65, yBase);
        ctx.lineTo(flowX + 65, yBase);
        ctx.stroke();
      }

      if (!compact) {
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('CFRP CARBON-FIBER LAMINATE  •  TENSILE LOAD REDISTRIBUTION', 16, height - 14);
      }
    };

    const drawFlooring = () => {
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#041220');
      bg.addColorStop(0.45, '#0b2f52');
      bg.addColorStop(1, '#0d446c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Perspective seamless industrial epoxy grid
      const horizonY = height * 0.36;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i += 1) {
        ctx.beginPath();
        ctx.moveTo(width / 2 + i * 26, horizonY);
        ctx.lineTo(width / 2 + i * 115, height);
        ctx.stroke();
      }
      for (let r = 0; r < 6; r += 1) {
        const y = horizonY + Math.pow(r / 5, 1.65) * (height - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Self-leveling liquid polymer wave crest
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      for (let x = 0; x <= width; x += 14) {
        const amp = Math.max(1.5, 6 - (t % 4) * 1.2);
        ctx.lineTo(x, horizonY + Math.sin(x * 0.025 + t * 2.5) * amp);
      }
      ctx.strokeStyle = '#bdd630';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Mirror-gloss specular reflection sweep across floor
      const sweepX = ((t * 140) % (width + 260)) - 130;
      const sheen = ctx.createLinearGradient(sweepX - 90, horizonY, sweepX + 90, height);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
      sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.16)');
      sheen.addColorStop(1, 'rgba(189, 214, 48, 0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      if (!compact) {
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('SELF-LEVELING EPOXY / PU MATRIX  •  HIGH-ABRASION MIRROR FINISH', 16, height - 14);
      }
    };

    const drawDiagnostics = () => {
      ctx.fillStyle = '#041220';
      ctx.fillRect(0, 0, width, height);
      drawGrid(0.065);

      const scanX = ((t * 95) % (width + 80)) - 40;

      // Radar beam gradient
      const beam = ctx.createLinearGradient(scanX - 50, 0, scanX + 6, 0);
      beam.addColorStop(0, 'rgba(189, 214, 48, 0)');
      beam.addColorStop(0.85, 'rgba(189, 214, 48, 0.22)');
      beam.addColorStop(1, 'rgba(189, 214, 48, 0.95)');
      ctx.fillStyle = beam;
      ctx.fillRect(scanX - 50, 0, 56, height);

      // Rebar nodes illuminated as scanline passes
      rebarNodes.forEach((node) => {
        const nx = node.rx * width;
        const ny = node.ry * height;
        const dist = Math.abs(scanX - nx);
        const lit = Math.max(0, 1 - dist / 90);

        ctx.beginPath();
        ctx.arc(nx, ny, 5 + lit * 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(189, 214, 48, ${0.25 + lit * 0.75})`;
        ctx.fill();

        if (lit > 0.2) {
          ctx.beginPath();
          ctx.arc(nx, ny, 14 + (1 - lit) * 10, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${lit * 0.65})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          if (!compact) {
            ctx.fillStyle = `rgba(255, 255, 255, ${lit})`;
            ctx.font = '700 9px monospace';
            ctx.fillText(node.depth, nx - 12, ny - 14);
          }
        }
      });

      // Live ultrasonic pulse-echo waveform along bottom
      const waveY = height * 0.82;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 4) {
        const proximity = Math.exp(-Math.pow((x - scanX) / 38, 2));
        const y =
          waveY +
          Math.sin(x * 0.14 - t * 6) * (3 + proximity * 14) +
          Math.cos(x * 0.05) * 2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      if (!compact) {
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('GPR RADAR & ULTRASONIC PULSE-ECHO NDT SCANNER', 16, 22);
      }
    };

    const drawGeotechnical = () => {
      ctx.fillStyle = '#041220';
      ctx.fillRect(0, 0, width, height);

      // Sub-surface geological strata curves
      const strataColors = [
        'rgba(13, 68, 108, 0.26)',
        'rgba(25, 77, 160, 0.24)',
        'rgba(56, 189, 248, 0.14)',
        'rgba(189, 214, 48, 0.1)',
      ];
      strataColors.forEach((col, idx) => {
        const yBase = height * (0.28 + idx * 0.18);
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 16) {
          const y = yBase + Math.sin(x * 0.014 + idx * 1.4) * 10;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.fill();
      });

      // Vertical injection lances + expanding polyurethane/hydrogel grout consolidation plumes
      groutPlumes.forEach((p) => {
        const px = p.rx * width;
        const py = p.ry * height;

        // Lance pipe
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Expanding consolidation rings
        const cycle = (t * 0.7 + p.phase) % 2.4;
        const r = 8 + cycle * 24;
        const alpha = Math.max(0, 0.75 - cycle * 0.3);

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(189, 214, 48, ${alpha * 0.22})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(189, 214, 48, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Core nozzle dot
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#bdd630';
        ctx.fill();
      });

      if (!compact) {
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('POLYURETHANE & HYDROGEL GROUT INJECTION  •  SOIL CONSOLIDATION', 16, height - 14);
      }
    };

    const render = () => {
      t += 0.016;
      switch (variant) {
        case 'fire-protection':
          drawFireProtection();
          break;
        case 'concrete-repair':
          drawConcreteRepair();
          break;
        case 'retrofitting':
          drawRetrofitting();
          break;
        case 'flooring':
          drawFlooring();
          break;
        case 'diagnostics':
          drawDiagnostics();
          break;
        case 'geotechnical':
          drawGeotechnical();
          break;
        case 'waterproofing':
        default:
          drawWaterproofing();
          break;
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [variant, compact, interactive]);

  const handlePointerMove = (e) => {
    if (!interactive || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`block w-full h-full ${className}`}
    />
  );
}

/**
 * HydroWaveDivider
 * Architectural liquid-membrane wave transition between dark hydro sections and white editorial sections.
 */
export function HydroWaveDivider({ fill = '#ffffff', bg = '#041220', flip = false }) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-none select-none ${flip ? 'rotate-180' : ''}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="relative block w-full h-10 sm:h-14 lg:h-16"
      >
        <path
          d="M0,38 C240,74 480,4 720,36 C960,68 1200,12 1440,42 L1440,72 L0,72 Z"
          fill={fill}
          fillOpacity="0.35"
        />
        <path
          d="M0,48 C320,10 640,74 960,34 C1180,8 1340,36 1440,48 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
