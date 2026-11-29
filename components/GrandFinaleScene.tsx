"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, forwardRef } from "react";

export interface SculptureState {
  formIndex: number;
  formName: string;
  discoveredCount: number;
  overdrive: boolean;
}

export interface GrandFinaleSceneHandle {
  morphNext: () => void;
}

interface GrandFinaleSceneProps {
  revealProgress?: number;
  onStateChange?: (state: SculptureState) => void;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

type Face = [number, number, number];

const FORM_NAMES = ["Geodesic Core", "Toroidal Lattice", "Crystalline Prism"] as const;

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function buildSubdividedIcosahedron(): { dirs: Vec3[]; faces: Face[]; edges: [number, number][] } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const baseVerts: Vec3[] = [
    [-1, phi, 0],
    [1, phi, 0],
    [-1, -phi, 0],
    [1, -phi, 0],
    [0, -1, phi],
    [0, 1, phi],
    [0, -1, -phi],
    [0, 1, -phi],
    [phi, 0, -1],
    [phi, 0, 1],
    [-phi, 0, -1],
    [-phi, 0, 1],
  ].map(([x, y, z]) => normalize({ x, y, z }));

  const baseFaces: Face[] = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];

  const verts = [...baseVerts];
  const midCache = new Map<string, number>();

  const getMidpoint = (i1: number, i2: number): number => {
    const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
    const cached = midCache.get(key);
    if (cached !== undefined) return cached;
    const v1 = verts[i1];
    const v2 = verts[i2];
    const mid = normalize({
      x: (v1.x + v2.x) * 0.5,
      y: (v1.y + v2.y) * 0.5,
      z: (v1.z + v2.z) * 0.5,
    });
    const idx = verts.length;
    verts.push(mid);
    midCache.set(key, idx);
    return idx;
  };

  const faces: Face[] = [];
  for (const [a, b, c] of baseFaces) {
    const ab = getMidpoint(a, b);
    const bc = getMidpoint(b, c);
    const ca = getMidpoint(c, a);
    faces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
  }

  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];
  for (const [a, b, c] of faces) {
    const pairs: [number, number][] = [
      [a, b],
      [b, c],
      [c, a],
    ];
    for (const [u, v] of pairs) {
      const key = u < v ? `${u}_${v}` : `${v}_${u}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push([u, v]);
      }
    }
  }

  return { dirs: verts, faces, edges };
}

function buildForms(dirs: Vec3[]): [Vec3[], Vec3[], Vec3[]] {
  // Form 0: Sculpted geodesic sphere with subtle latitude facets
  const geodesic = dirs.map((d) => ({ ...d }));

  // Form 1: Twisted toroidal lattice projection
  const toroidal = dirs.map((d) => {
    const theta = Math.atan2(d.z, d.x);
    const phi = Math.asin(Math.max(-1, Math.min(1, d.y)));
    const pinch = 0.72 + 0.36 * Math.cos(phi * 2);
    const twist = 0.24 * Math.sin(theta * 3 + phi * 2);
    return {
      x: (d.x * pinch + Math.cos(theta) * twist) * 1.05,
      y: (d.y * 0.78 + 0.22 * Math.sin(theta * 2)) * 1.08,
      z: (d.z * pinch + Math.sin(theta) * twist) * 1.05,
    };
  });

  // Form 2: Elongated L1 crystalline octahedron
  const crystal = dirs.map((d) => {
    const l1 = Math.abs(d.x) + Math.abs(d.y) * 0.68 + Math.abs(d.z) || 1;
    const scale = 1.24 / l1;
    return {
      x: d.x * scale,
      y: d.y * scale * 1.08,
      z: d.z * scale,
    };
  });

  return [geodesic, toroidal, crystal];
}

function parseRgb(cssColor: string, fallback: [number, number, number]): [number, number, number] {
  const trimmed = cssColor.trim();
  if (trimmed.startsWith("#")) {
    const hex = trimmed.slice(1);
    if (hex.length === 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
  }
  const match = trimmed.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (match) {
    return [Number(match[1]), Number(match[2]), Number(match[3])];
  }
  return fallback;
}

function rgba(rgb: [number, number, number], alpha: number): string {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

export const GrandFinaleScene = forwardRef<GrandFinaleSceneHandle, GrandFinaleSceneProps>(
  function GrandFinaleScene({ onStateChange }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const morphActionRef = useRef<(() => void) | null>(null);

    useImperativeHandle(ref, () => ({
      morphNext: () => {
        morphActionRef.current?.();
      },
    }));

    const emitState = useCallback(
      (state: SculptureState) => {
        onStateChange?.(state);
      },
      [onStateChange]
    );

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { dirs, faces } = buildSubdividedIcosahedron();
      const forms = buildForms(dirs);

      // Build orbital motes deterministically
      const motes = Array.from({ length: 34 }, (_, idx) => {
        const a = idx * 2.3999632; // golden angle
        const r = 1.45 + ((idx * 17) % 10) * 0.14;
        const y = ((idx % 11) - 5) * 0.24;
        return {
          baseAngle: a,
          radius: r,
          y,
          speed: 0.14 + (idx % 5) * 0.045,
          size: 1 + (idx % 3) * 0.55,
          accent: idx % 4 === 0,
        };
      });

      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      let reducedMotion = motionQuery.matches;

      let palette = {
        accent: [124, 146, 232] as [number, number, number],
        primary: [232, 226, 214] as [number, number, number],
        tertiary: [118, 112, 102] as [number, number, number],
        bg: [12, 11, 9] as [number, number, number],
        isDark: true,
      };

      const readThemePalette = () => {
        const root = document.documentElement;
        const styles = window.getComputedStyle(root);
        const isDark = root.classList.contains("dark");
        palette = {
          accent: parseRgb(styles.getPropertyValue("--accent"), isDark ? [124, 146, 232] : [79, 107, 237]),
          primary: parseRgb(styles.getPropertyValue("--text-primary"), isDark ? [232, 226, 214] : [28, 26, 23]),
          tertiary: parseRgb(styles.getPropertyValue("--text-tertiary"), isDark ? [118, 112, 102] : [139, 132, 122]),
          bg: parseRgb(styles.getPropertyValue("--footer-bg"), isDark ? [12, 11, 9] : [235, 228, 213]),
          isDark,
        };
      };

      readThemePalette();

      let width = 0;
      let height = 0;
      let dpr = 1;

      const resizeCanvas = () => {
        const parent = canvas.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      };

      resizeCanvas();

      // Interactive physics state
      let rotX = 0.28;
      let rotY = -0.45;
      let velX = 0;
      let velY = 0.0042;
      let pointerParallaxX = 0;
      let pointerParallaxY = 0;
      let smoothParallaxX = 0;
      let smoothParallaxY = 0;

      let fromForm = 0;
      let toForm = 0;
      let morphT = 1;
      let waveT = 1;
      const discovered = new Set<number>([0]);
      let lastOverdrive = false;
      let isInView = false;

      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let lastPointerX = 0;
      let lastPointerY = 0;
      let dragDistance = 0;

      const light1 = normalize({ x: 0.54, y: -0.64, z: 0.55 });
      const light2 = normalize({ x: -0.62, y: 0.45, z: 0.36 });

      const morphNext = () => {
        fromForm = toForm;
        toForm = (toForm + 1) % FORM_NAMES.length;
        morphT = reducedMotion ? 1 : 0;
        waveT = 0;
        discovered.add(toForm);
        velY += 0.036;
        velX -= 0.012;
        emitState({
          formIndex: toForm,
          formName: FORM_NAMES[toForm],
          discoveredCount: discovered.size,
          overdrive: lastOverdrive,
        });
        if (reducedMotion) {
          renderFrame(performance.now());
        }
      };

      morphActionRef.current = morphNext;

      const onPointerMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        pointerParallaxX = Math.max(-1, Math.min(1, nx));
        pointerParallaxY = Math.max(-1, Math.min(1, ny));

        if (isDragging) {
          const dx = e.clientX - lastPointerX;
          const dy = e.clientY - lastPointerY;
          dragDistance += Math.hypot(dx, dy);
          rotY += dx * 0.0085;
          rotX += dy * 0.0085;
          velY = dx * 0.0042;
          velX = dy * 0.0042;
          lastPointerX = e.clientX;
          lastPointerY = e.clientY;
        }
      };

      const onPointerDown = (e: MouseEvent) => {
        if (e.button !== 0) return;
        const target = e.target as Element | null;
        if (target?.closest("a, button")) return;
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        dragDistance = 0;
      };

      const onPointerUp = (e: MouseEvent) => {
        if (!isDragging) return;
        isDragging = false;
        const totalDist = Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY);
        if (dragDistance < 6 && totalDist < 6) {
          morphNext();
        }
      };

      const onTouchStart = (e: TouchEvent) => {
        const target = e.target as Element | null;
        if (target?.closest("a, button") || e.touches.length !== 1) return;
        const touch = e.touches[0];
        isDragging = true;
        dragStartX = touch.clientX;
        dragStartY = touch.clientY;
        lastPointerX = touch.clientX;
        lastPointerY = touch.clientY;
        dragDistance = 0;
      };

      const onTouchMove = (e: TouchEvent) => {
        if (!isDragging || e.touches.length !== 1) return;
        const touch = e.touches[0];
        const dx = touch.clientX - lastPointerX;
        const dy = touch.clientY - lastPointerY;
        dragDistance += Math.hypot(dx, dy);
        // Spin primarily along horizontal movement so vertical scroll stays smooth
        if (Math.abs(dx) > Math.abs(dy) * 0.65) {
          rotY += dx * 0.01;
          velY = dx * 0.005;
        }
        lastPointerX = touch.clientX;
        lastPointerY = touch.clientY;
      };

      const onTouchEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        if (dragDistance < 8) {
          morphNext();
        }
      };

      const onKeyDown = (e: KeyboardEvent) => {
        if (!isInView || e.code !== "Space") return;
        const activeTag = document.activeElement?.tagName;
        if (
          activeTag === "INPUT" ||
          activeTag === "TEXTAREA" ||
          activeTag === "BUTTON" ||
          activeTag === "A"
        ) {
          return;
        }
        e.preventDefault();
        morphNext();
      };

      const footerRoot = canvas.closest("footer");
      footerRoot?.addEventListener("mousemove", onPointerMove);
      footerRoot?.addEventListener("mousedown", onPointerDown);
      window.addEventListener("mouseup", onPointerUp);
      footerRoot?.addEventListener("touchstart", onTouchStart, { passive: true });
      footerRoot?.addEventListener("touchmove", onTouchMove, { passive: true });
      footerRoot?.addEventListener("touchend", onTouchEnd);
      window.addEventListener("keydown", onKeyDown);

      const renderFrame = (now: number) => {
        if (width <= 0 || height <= 0) return;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);

        const isDesktop = width >= 768;
        const cx = isDesktop ? width * 0.72 : width * 0.56;
        const cy = isDesktop ? height * 0.49 : height * 0.34;
        const baseScale = isDesktop
          ? Math.min(width * 0.185, height * 0.29, 215)
          : Math.min(width * 0.3, height * 0.21, 134);

        // Ambient radial studio halo anchored behind the 3D sculpture
        const haloRadius = baseScale * 1.95;
        const halo = ctx.createRadialGradient(cx, cy, baseScale * 0.1, cx, cy, haloRadius);
        halo.addColorStop(0, rgba(palette.accent, palette.isDark ? 0.18 : 0.15));
        halo.addColorStop(0.5, rgba(palette.accent, palette.isDark ? 0.05 : 0.04));
        halo.addColorStop(1, rgba(palette.accent, 0));
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);

        // Smooth morph interpolation (easeInOutCubic)
        const easeMorph =
          morphT < 0.5
            ? 4 * morphT * morphT * morphT
            : 1 - Math.pow(-2 * morphT + 2, 3) / 2;

        const rx = rotX + smoothParallaxY * 0.24;
        const ry = rotY + smoothParallaxX * 0.32;
        const cosX = Math.cos(rx);
        const sinX = Math.sin(rx);
        const cosY = Math.cos(ry);
        const sinY = Math.sin(ry);

        const focalLength = 4.2;
        const breathe = reducedMotion ? 1 : 1 + 0.018 * Math.sin(now * 0.0014);
        const overdriveBoost = Math.min(1, Math.hypot(velX, velY) * 14);

        const project = (v: Vec3) => {
          // Rotate around Y then X
          const x1 = v.x * cosY + v.z * sinY;
          const z1 = -v.x * sinY + v.z * cosY;
          const y2 = v.y * cosX - z1 * sinX;
          const z2 = v.y * sinX + z1 * cosX;

          const perspective = focalLength / Math.max(1.2, focalLength - z2);
          return {
            x: cx + x1 * baseScale * breathe * perspective,
            y: cy + y2 * baseScale * breathe * perspective,
            z: z2,
            wx: x1,
            wy: y2,
            wz: z2,
          };
        };

        // Expanding resonance wave on morph
        if (waveT < 1) {
          const waveRadius = baseScale * (0.8 + waveT * 1.45);
          ctx.beginPath();
          ctx.arc(cx, cy, waveRadius, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(palette.accent, (1 - waveT) * 0.42);
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        // Compute morphed and projected vertices
        const sourceVerts = forms[fromForm];
        const targetVerts = forms[toForm];
        const projected = sourceVerts.map((vA, i) => {
          const vB = targetVerts[i];
          const v = {
            x: vA.x + (vB.x - vA.x) * easeMorph,
            y: vA.y + (vB.y - vA.y) * easeMorph,
            z: vA.z + (vB.z - vA.z) * easeMorph,
          };
          return project(v);
        });

        // Sort triangular facets back-to-front
        const sortedFaces = faces
          .map(([i0, i1, i2]) => {
            const p0 = projected[i0];
            const p1 = projected[i1];
            const p2 = projected[i2];
            const avgZ = (p0.z + p1.z + p2.z) / 3;

            const ux = p1.wx - p0.wx;
            const uy = p1.wy - p0.wy;
            const uz = p1.wz - p0.wz;
            const vx = p2.wx - p0.wx;
            const vy = p2.wy - p0.wy;
            const vz = p2.wz - p0.wz;

            const nx = uy * vz - uz * vy;
            const ny = uz * vx - ux * vz;
            const nz = ux * vy - uy * vx;
            const nLen = Math.hypot(nx, ny, nz) || 1;
            const n = { x: nx / nLen, y: ny / nLen, z: nz / nLen };

            return { p0, p1, p2, avgZ, n };
          })
          .sort((a, b) => a.avgZ - b.avgZ);

        // Draw background orbital motes (behind sculpture center)
        const timeSec = now * 0.001;
        for (const mote of motes) {
          const angle = mote.baseAngle + (reducedMotion ? 0 : timeSec * mote.speed);
          const mv = {
            x: Math.cos(angle) * mote.radius,
            y: mote.y + (reducedMotion ? 0 : Math.sin(timeSec + mote.baseAngle) * 0.08),
            z: Math.sin(angle) * mote.radius,
          };
          const mp = project(mv);
          if (mp.z >= 0) continue;
          const depthAlpha = Math.max(0.08, Math.min(0.45, (mp.z + 2) * 0.16));
          ctx.beginPath();
          ctx.arc(mp.x, mp.y, mote.size, 0, Math.PI * 2);
          ctx.fillStyle = mote.accent
            ? rgba(palette.accent, depthAlpha * 1.2)
            : rgba(palette.primary, depthAlpha);
          ctx.fill();
        }

        // Draw nested 3D orbital gimbal rings (back half, then front half)
        const ringConfigs = [
          { radius: 1.32, tiltX: 0.42, tiltZ: 0.25, alpha: 0.34, accent: true },
          { radius: 1.54, tiltX: -0.68, tiltZ: -0.35, alpha: 0.2, accent: false },
        ];

        const drawRingHalf = (frontHalf: boolean) => {
          for (let rIdx = 0; rIdx < ringConfigs.length; rIdx++) {
            const cfg = ringConfigs[rIdx];
            const spinOffset = reducedMotion ? 0 : timeSec * (rIdx === 0 ? 0.22 : -0.15);
            const steps = 64;
            let drawing = false;
            ctx.beginPath();
            for (let s = 0; s <= steps; s++) {
              const a = (s / steps) * Math.PI * 2 + spinOffset;
              const rx0 = Math.cos(a) * cfg.radius;
              const rz0 = Math.sin(a) * cfg.radius;
              // Tilt ring locally
              const ry1 = -rz0 * Math.sin(cfg.tiltX);
              const rz1 = rz0 * Math.cos(cfg.tiltX);
              const rx2 = rx0 * Math.cos(cfg.tiltZ) - ry1 * Math.sin(cfg.tiltZ);
              const ry2 = rx0 * Math.sin(cfg.tiltZ) + ry1 * Math.cos(cfg.tiltZ);

              const p = project({ x: rx2, y: ry2, z: rz1 });
              const isFront = p.z >= 0;
              if (isFront === frontHalf) {
                if (!drawing) {
                  ctx.moveTo(p.x, p.y);
                  drawing = true;
                } else {
                  ctx.lineTo(p.x, p.y);
                }
              } else {
                drawing = false;
              }
            }
            ctx.strokeStyle = cfg.accent
              ? rgba(palette.accent, frontHalf ? cfg.alpha + overdriveBoost * 0.2 : cfg.alpha * 0.38)
              : rgba(palette.primary, frontHalf ? cfg.alpha : cfg.alpha * 0.35);
            ctx.lineWidth = frontHalf ? 1.15 : 0.75;
            ctx.stroke();
          }
        };

        drawRingHalf(false);

        // Draw depth-sorted architectural facets
        for (const face of sortedFaces) {
          const { p0, p1, p2, n } = face;
          const isFront = n.z > -0.05;

          const diff1 = Math.max(0, n.x * light1.x + n.y * light1.y + n.z * light1.z);
          const diff2 = Math.max(0, n.x * light2.x + n.y * light2.y + n.z * light2.z);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.closePath();

          if (isFront) {
            const fillR = Math.round(
              palette.bg[0] * (1 - diff1 * 0.65) +
                palette.accent[0] * (diff1 * 0.62 + overdriveBoost * 0.18) +
                palette.primary[0] * diff2 * 0.22
            );
            const fillG = Math.round(
              palette.bg[1] * (1 - diff1 * 0.65) +
                palette.accent[1] * (diff1 * 0.62 + overdriveBoost * 0.18) +
                palette.primary[1] * diff2 * 0.22
            );
            const fillB = Math.round(
              palette.bg[2] * (1 - diff1 * 0.65) +
                palette.accent[2] * (diff1 * 0.62 + overdriveBoost * 0.18) +
                palette.primary[2] * diff2 * 0.22
            );

            const facetOpacity = palette.isDark
              ? 0.28 + diff1 * 0.44
              : 0.18 + diff1 * 0.38;

            ctx.fillStyle = `rgba(${Math.min(255, fillR)}, ${Math.min(255, fillG)}, ${Math.min(255, fillB)}, ${facetOpacity.toFixed(3)})`;
            ctx.fill();

            ctx.strokeStyle = rgba(
              palette.accent,
              (palette.isDark ? 0.24 : 0.34) + diff1 * 0.48 + overdriveBoost * 0.16
            );
            ctx.lineWidth = 0.85;
            ctx.stroke();
          } else {
            ctx.strokeStyle = rgba(palette.tertiary, palette.isDark ? 0.09 : 0.14);
            ctx.lineWidth = 0.55;
            ctx.stroke();
          }
        }

        drawRingHalf(true);

        // Foreground orbital motes
        for (const mote of motes) {
          const angle = mote.baseAngle + (reducedMotion ? 0 : timeSec * mote.speed);
          const mv = {
            x: Math.cos(angle) * mote.radius,
            y: mote.y + (reducedMotion ? 0 : Math.sin(timeSec + mote.baseAngle) * 0.08),
            z: Math.sin(angle) * mote.radius,
          };
          const mp = project(mv);
          if (mp.z < 0) continue;
          const depthAlpha = Math.max(0.18, Math.min(0.75, 0.25 + mp.z * 0.25));
          ctx.beginPath();
          ctx.arc(mp.x, mp.y, mote.size, 0, Math.PI * 2);
          ctx.fillStyle = mote.accent
            ? rgba(palette.accent, depthAlpha)
            : rgba(palette.primary, depthAlpha * 0.65);
          ctx.fill();
        }

        ctx.restore();
      };

      // Observe theme class changes to re-read tokens live
      const themeObserver = new MutationObserver(() => {
        readThemePalette();
        if (reducedMotion) renderFrame(performance.now());
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });

      const resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
        if (reducedMotion) renderFrame(performance.now());
      });
      if (canvas.parentElement) {
        resizeObserver.observe(canvas.parentElement);
      }

      const io = new IntersectionObserver(
        (entries) => {
          isInView = entries[0]?.isIntersecting ?? false;
        },
        { threshold: 0.02 }
      );
      io.observe(canvas);

      const onMotionChange = () => {
        reducedMotion = motionQuery.matches;
        if (reducedMotion) {
          renderFrame(performance.now());
        }
      };
      motionQuery.addEventListener("change", onMotionChange);

      // Render immediately so canvas never shows blank during scroll reveal
      renderFrame(performance.now());

      let rafId = 0;
      let lastTime = performance.now();

      const tick = (now: number) => {
        const dt = Math.min((now - lastTime) / 16.667, 2.2);
        lastTime = now;

        if (isInView && !reducedMotion) {
          smoothParallaxX += (pointerParallaxX - smoothParallaxX) * 0.07 * dt;
          smoothParallaxY += (pointerParallaxY - smoothParallaxY) * 0.07 * dt;

          if (!isDragging) {
            rotY += velY * dt;
            rotX += velX * dt;
            // Relax back toward calm ambient drift
            velY += (0.0042 - velY) * 0.028 * dt;
            velX *= Math.pow(0.95, dt);
          }

          if (morphT < 1) {
            morphT = Math.min(1, morphT + 0.024 * dt);
          }
          if (waveT < 1) {
            waveT = Math.min(1, waveT + 0.022 * dt);
          }

          const speed = Math.hypot(velX, velY);
          const nowOverdrive = speed > 0.032;
          if (nowOverdrive !== lastOverdrive) {
            lastOverdrive = nowOverdrive;
            emitState({
              formIndex: toForm,
              formName: FORM_NAMES[toForm],
              discoveredCount: discovered.size,
              overdrive: nowOverdrive,
            });
          }

          renderFrame(now);
        }

        rafId = window.requestAnimationFrame(tick);
      };

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }

      return () => {
        window.cancelAnimationFrame(rafId);
        themeObserver.disconnect();
        resizeObserver.disconnect();
        io.disconnect();
        motionQuery.removeEventListener("change", onMotionChange);
        footerRoot?.removeEventListener("mousemove", onPointerMove);
        footerRoot?.removeEventListener("mousedown", onPointerDown);
        window.removeEventListener("mouseup", onPointerUp);
        footerRoot?.removeEventListener("touchstart", onTouchStart);
        footerRoot?.removeEventListener("touchmove", onTouchMove);
        footerRoot?.removeEventListener("touchend", onTouchEnd);
        window.removeEventListener("keydown", onKeyDown);
      };
    }, [emitState]);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none block h-full w-full touch-pan-y select-none"
      />
    );
  }
);
