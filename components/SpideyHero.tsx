"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { siteConfig } from "@/config/site";

export interface SpideyHeroProps {
  email?: string;
  imageSrc?: string;
  caption?: string;
}

interface Particle {
  nx: number;
  ny: number;
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

interface ColorBucket {
  darkColor: string;
  lightColor: string;
  particles: Particle[];
}

const SAMPLE_SIZE = 320;
const SAMPLE_STEP = 3;
const DARK_PIXEL_THRESHOLD = 35;
const SENSE_BURST_MS = 850;
const COPIED_RESET_MS = 2500;
const POST_COPY_RESET_INDEX = 1;

const QUIP_MESSAGES = [
  "Hey! Watch the mask 👋",
  "Whoa, my Spider-Sense is tingling... ⚡",
  "Seriously, stop poking the web-head 🕷️",
  "Don't make me web your cursor 🕸️",
  "OK, fine, you can stop now 😅",
  "OK, let's connect 🤝",
] as const;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function isOuterBackgroundPixel(
  data: Uint8ClampedArray,
  pixelIdx: number
): boolean {
  const offset = pixelIdx * 4;
  const r = data[offset];
  const g = data[offset + 1];
  const b = data[offset + 2];
  const a = data[offset + 3];
  if (a < 128) return true;
  return (
    Math.abs(r - 30) <= 14 &&
    Math.abs(g - 18) <= 14 &&
    Math.abs(b - 22) <= 14
  );
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document === "undefined") return false;

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();

  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  } finally {
    textarea.remove();
  }
  return ok;
}

export function SpideyHero({
  email = siteConfig.socials.email,
  imageSrc = "/images/spidey-head.png",
  caption = "Your friendly neighborhood dev",
}: SpideyHeroProps) {
  const [clickCount, setClickCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isSenseBurst, setIsSenseBurst] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const quipBtnRef = useRef<HTMLButtonElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const stageSizeRef = useRef(360);
  const isDarkRef = useRef(true);
  const triggerBurstRef = useRef<
    ((cx: number, cy: number, strength?: number) => void) | null
  >(null);

  const senseTimeoutRef = useRef<number | null>(null);
  const copiedTimeoutRef = useRef<number | null>(null);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (senseTimeoutRef.current !== null) {
        window.clearTimeout(senseTimeoutRef.current);
      }
      if (copiedTimeoutRef.current !== null) {
        window.clearTimeout(copiedTimeoutRef.current);
      }
    };
  }, []);

  // Interactive Canvas Particle Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isCancelled = false;
    let isInView = true;
    let rafId = 0;
    let baseBuckets: ColorBucket[] = [];
    let blueLayerBuckets: ColorBucket[] = [];

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    const syncTheme = () => {
      isDarkRef.current = document.documentElement.classList.contains("dark");
    };
    syncTheme();

    const repositionBuckets = (buckets: ColorBucket[], size: number) => {
      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b].particles;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const prevOx = p.ox;
          const prevOy = p.oy;
          p.ox = p.nx * size;
          p.oy = p.ny * size;
          p.x += p.ox - prevOx;
          p.y += p.oy - prevOy;
        }
      }
    };

    const syncCanvasSize = () => {
      const rect = stage.getBoundingClientRect();
      const size = Math.max(200, Math.round(rect.width || 360));
      stageSizeRef.current = size;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(size * dpr);
      const targetH = Math.round(size * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      repositionBuckets(baseBuckets, size);
      repositionBuckets(blueLayerBuckets, size);
    };

    const drawBuckets = (buckets: ColorBucket[], scaleFactor: number) => {
      const isDark = isDarkRef.current;

      for (let b = 0; b < buckets.length; b++) {
        const bucket = buckets[b];
        if (bucket.particles.length === 0) continue;
        ctx.fillStyle = isDark ? bucket.darkColor : bucket.lightColor;
        ctx.beginPath();
        const list = bucket.particles;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const dx = p.x - p.ox;
          const dy = p.y - p.oy;
          const dispSq = dx * dx + dy * dy;
          const taper =
            dispSq > 16 ? Math.max(0.68, 1 - Math.sqrt(dispSq) * 0.008) : 1;
          const radius = p.r * scaleFactor * taper;
          ctx.moveTo(p.x + radius, p.y);
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const drawFrame = () => {
      const size = stageSizeRef.current;
      ctx.clearRect(0, 0, size, size);

      if (baseBuckets.length === 0 && blueLayerBuckets.length === 0) return;

      const scaleFactor = size / 300;
      // Render Spider-Man base mask (red, white eyes, dark eye rims & webs) first,
      // then layer the fine secondary-blue micro-particles on top.
      drawBuckets(baseBuckets, scaleFactor);
      drawBuckets(blueLayerBuckets, scaleFactor);
    };

    const burstBuckets = (
      buckets: ColorBucket[],
      cx: number,
      cy: number,
      maxDist: number,
      strength: number,
      layerMult: number
    ) => {
      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b].particles;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < maxDist) {
            const falloff = Math.pow(1 - dist / maxDist, 1.35);
            const impulse = (5.5 + falloff * 9.5) * strength * layerMult;
            p.vx += (dx / dist) * impulse;
            p.vy += (dy / dist) * impulse;
          }
        }
      }
    };

    triggerBurstRef.current = (cx: number, cy: number, strength = 1) => {
      if (reducedMotion) return;
      if (baseBuckets.length === 0 && blueLayerBuckets.length === 0) return;
      const size = stageSizeRef.current;
      const maxDist = size * 0.32;

      burstBuckets(baseBuckets, cx, cy, maxDist, strength, 1);
      burstBuckets(blueLayerBuckets, cx, cy, maxDist, strength, 1.28);
    };

    syncCanvasSize();

    // Sample /images/spidey-head.png on an offscreen canvas with border flood-fill
    const img = new window.Image();
    img.decoding = "async";

    img.onload = () => {
      if (isCancelled) return;

      const offscreen = document.createElement("canvas");
      offscreen.width = SAMPLE_SIZE;
      offscreen.height = SAMPLE_SIZE;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      const { data } = offCtx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);

      // Iterative BFS flood-fill from all 4 edges to mark only the outer background
      const totalPixels = SAMPLE_SIZE * SAMPLE_SIZE;
      const isOuterBg = new Uint8Array(totalPixels);
      const queue = new Int32Array(totalPixels);
      let head = 0;
      let tail = 0;

      const trySeed = (x: number, y: number) => {
        const idx = y * SAMPLE_SIZE + x;
        if (isOuterBg[idx] === 0 && isOuterBackgroundPixel(data, idx)) {
          isOuterBg[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < SAMPLE_SIZE; x++) {
        trySeed(x, 0);
        trySeed(x, SAMPLE_SIZE - 1);
      }
      for (let y = 0; y < SAMPLE_SIZE; y++) {
        trySeed(0, y);
        trySeed(SAMPLE_SIZE - 1, y);
      }

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % SAMPLE_SIZE;
        const y = (idx - x) / SAMPLE_SIZE;

        if (x + 1 < SAMPLE_SIZE) trySeed(x + 1, y);
        if (x - 1 >= 0) trySeed(x - 1, y);
        if (y + 1 < SAMPLE_SIZE) trySeed(x, y + 1);
        if (y - 1 >= 0) trySeed(x, y - 1);
      }

      const bucketMap = new Map<string, ColorBucket>();
      const bluePrimary: ColorBucket = {
        darkColor: "rgba(124, 146, 232, 0.78)",
        lightColor: "rgba(79, 107, 237, 0.78)",
        particles: [],
      };
      const blueHighlight: ColorBucket = {
        darkColor: "rgba(151, 170, 240, 0.88)",
        lightColor: "rgba(59, 86, 217, 0.88)",
        particles: [],
      };

      const size = stageSizeRef.current;
      const centerX = size * 0.5;
      const centerY = size * 0.48;

      const createAssembledParticle = (
        nx: number,
        ny: number,
        radius: number,
        hash1: number,
        hash2: number,
        spreadMult: number
      ): Particle => {
        const ox = nx * size;
        const oy = ny * size;

        if (reducedMotion) {
          return { nx, ny, ox, oy, x: ox, y: oy, vx: 0, vy: 0, r: radius };
        }

        const dx = ox - centerX;
        const dy = oy - centerY;
        const baseAngle =
          dx === 0 && dy === 0
            ? ((hash1 % 360) * Math.PI) / 180
            : Math.atan2(dy, dx);
        const swirlOffset = ((hash2 % 100) / 100 - 0.5) * 0.45;
        const angle = baseAngle + swirlOffset;
        const spread =
          (38 + (hash1 % 72)) * (size / 360) * spreadMult;

        return {
          nx,
          ny,
          ox,
          oy,
          x: ox + Math.cos(angle) * spread,
          y: oy + Math.sin(angle) * spread,
          vx: 0,
          vy: 0,
          r: radius,
        };
      };

      for (let y = 0; y < SAMPLE_SIZE; y += SAMPLE_STEP) {
        for (let x = 0; x < SAMPLE_SIZE; x += SAMPLE_STEP) {
          const pIdx = y * SAMPLE_SIZE + x;
          if (isOuterBg[pIdx] === 1) continue;

          const offset = pIdx * 4;
          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          const a = data[offset + 3];
          if (a < 128) continue;

          const isDarkPixel =
            r < DARK_PIXEL_THRESHOLD &&
            g < DARK_PIXEL_THRESHOLD &&
            b < DARK_PIXEL_THRESHOLD;

          if (isDarkPixel) {
            // Skip very dark outline pixels right against the outer background
            // while keeping interior black eye rims & web lines as interactive particles.
            let nearOuterBg = false;
            for (let dy = -3; dy <= 3 && !nearOuterBg; dy += 3) {
              const nyCheck = y + dy;
              if (nyCheck < 0 || nyCheck >= SAMPLE_SIZE) {
                nearOuterBg = true;
                break;
              }
              for (let dx = -3; dx <= 3; dx += 3) {
                const nxCheck = x + dx;
                if (nxCheck < 0 || nxCheck >= SAMPLE_SIZE) {
                  nearOuterBg = true;
                  break;
                }
                if (isOuterBg[nyCheck * SAMPLE_SIZE + nxCheck] === 1) {
                  nearOuterBg = true;
                  break;
                }
              }
            }
            if (nearOuterBg) continue;
          }

          // Deterministic sub-cell jitter to avoid grid moire
          const hash1 = ((x * 73856093) ^ (y * 19349663)) >>> 0;
          const hash2 = ((x * 83492791) ^ (y * 2971215073)) >>> 0;
          const jx = ((hash1 % 1000) / 1000 - 0.5) * 1.5;
          const jy = ((hash2 % 1000) / 1000 - 0.5) * 1.5;

          const nx = clamp((x + jx) / SAMPLE_SIZE, 0, 1);
          const ny = clamp((y + jy) / SAMPLE_SIZE, 0, 1);

          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const sizeVar = (hash1 % 100) / 100;
          const baseRadius = 0.82 + lum * 0.2 + sizeVar * 0.14;

          if (isDarkPixel) {
            const key = "dark_ink";
            let bucket = bucketMap.get(key);
            if (!bucket) {
              bucket = {
                darkColor: "rgb(6, 5, 5)",
                lightColor: "rgb(24, 21, 19)",
                particles: [],
              };
              bucketMap.set(key, bucket);
            }
            bucket.particles.push(
              createAssembledParticle(nx, ny, baseRadius, hash1, hash2, 1)
            );
            continue;
          }

          // Quantize RGB into buckets for fast batched Canvas fill calls
          const qr = Math.min(255, Math.round(r / 16) * 16);
          const qg = Math.min(255, Math.round(g / 16) * 16);
          const qb = Math.min(255, Math.round(b / 16) * 16);
          const key = `${qr}_${qg}_${qb}`;

          const isNeutralBright =
            qr > 165 && qg > 165 && qb > 165 && Math.abs(qr - qb) < 28;
          const isEyeMidGray =
            !isNeutralBright &&
            r > 90 &&
            g > 90 &&
            b > 90 &&
            Math.abs(r - b) < 35;
          const isRedMask = qr > qg + 24;

          let bucket = bucketMap.get(key);
          if (!bucket) {
            const darkR = isRedMask
              ? Math.min(255, Math.round(qr * 1.15))
              : isNeutralBright
                ? Math.min(255, Math.round(qr * 1.04))
                : qr;
            const darkG = isNeutralBright
              ? Math.min(255, Math.round(qg * 1.02))
              : qg;
            const darkB = isNeutralBright
              ? Math.min(255, Math.round(qb * 0.96))
              : qb;

            const lightR = isNeutralBright
              ? 250
              : isEyeMidGray
                ? qr
                : isRedMask
                  ? Math.max(0, Math.round(qr * 0.96))
                  : Math.max(0, Math.round(qr * 0.92));
            const lightG = isNeutralBright
              ? 248
              : isEyeMidGray
                ? qg
                : Math.max(0, Math.round(qg * 0.88));
            const lightB = isNeutralBright
              ? 244
              : isEyeMidGray
                ? qb
                : Math.max(0, Math.round(qb * 0.88));

            bucket = {
              darkColor: `rgb(${darkR}, ${darkG}, ${darkB})`,
              lightColor: `rgb(${lightR}, ${lightG}, ${lightB})`,
              particles: [],
            };
            bucketMap.set(key, bucket);
          }

          bucket.particles.push(
            createAssembledParticle(nx, ny, baseRadius, hash1, hash2, 1)
          );

          // Overlay sparse secondary-blue micro-particles on top of red mask areas
          if (isRedMask && (hash2 % 100) < 35) {
            const bx = ((hash2 % 100) / 100 - 0.5) * 2.2;
            const by = ((hash1 % 100) / 100 - 0.5) * 2.2;
            const bnx = clamp((x + bx) / SAMPLE_SIZE, 0, 1);
            const bny = clamp((y + by) / SAMPLE_SIZE, 0, 1);
            const blueRadius = 0.62 + sizeVar * 0.26;
            const targetBucket =
              (hash1 & 1) === 0 ? bluePrimary : blueHighlight;
            targetBucket.particles.push(
              createAssembledParticle(bnx, bny, blueRadius, hash1, hash2, 1.28)
            );
          }
        }
      }

      baseBuckets = Array.from(bucketMap.values());
      blueLayerBuckets = [bluePrimary, blueHighlight];
      drawFrame();
      setIsReady(true);
    };

    img.src = imageSrc;

    const themeObserver = new MutationObserver(() => {
      syncTheme();
      drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
      drawFrame();
    });
    resizeObserver.observe(stage);

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.02 }
    );
    io.observe(stage);

    const snapParticlesHome = (buckets: ColorBucket[]) => {
      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b].particles;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          p.x = p.ox;
          p.y = p.oy;
          p.vx = 0;
          p.vy = 0;
        }
      }
    };

    const onMotionChange = () => {
      reducedMotion = motionQuery.matches;
      if (reducedMotion) {
        snapParticlesHome(baseBuckets);
        snapParticlesHome(blueLayerBuckets);
        drawFrame();
      }
    };
    motionQuery.addEventListener("change", onMotionChange);

    const stepBuckets = (
      buckets: ColorBucket[],
      repulseRadius: number,
      repulseRadiusSq: number,
      stiffness: number,
      repulseMult: number,
      swirl: number,
      damping: number,
      dt: number
    ) => {
      const pointer = pointerRef.current;

      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b].particles;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];

          let ax = (p.ox - p.x) * stiffness;
          let ay = (p.oy - p.y) * stiffness;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < repulseRadiusSq) {
              const dist = Math.sqrt(distSq) || 0.001;
              const ratio = (repulseRadius - dist) / repulseRadius;
              const force = ratio * ratio * 8.5 * repulseMult;
              const nx = dx / dist;
              const ny = dy / dist;

              ax += (nx - ny * swirl) * force;
              ay += (ny + nx * swirl) * force;
            }
          }

          p.vx = (p.vx + ax * dt) * damping;
          p.vy = (p.vy + ay * dt) * damping;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
      }
    };

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2);
      lastTime = now;

      if (
        isInView &&
        !reducedMotion &&
        (baseBuckets.length > 0 || blueLayerBuckets.length > 0)
      ) {
        const size = stageSizeRef.current;
        const repulseRadius = size * 0.145;
        const repulseRadiusSq = repulseRadius * repulseRadius;

        stepBuckets(
          baseBuckets,
          repulseRadius,
          repulseRadiusSq,
          0.095,
          1,
          0.12,
          Math.pow(0.79, dt),
          dt
        );
        stepBuckets(
          blueLayerBuckets,
          repulseRadius,
          repulseRadiusSq,
          0.068,
          1.38,
          0.22,
          Math.pow(0.81, dt),
          dt
        );

        drawFrame();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      isCancelled = true;
      triggerBurstRef.current = null;
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      io.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [imageSrc]);

  const triggerSenseBurst = useCallback(() => {
    setIsSenseBurst(true);
    if (senseTimeoutRef.current !== null) {
      window.clearTimeout(senseTimeoutRef.current);
    }
    senseTimeoutRef.current = window.setTimeout(() => {
      setIsSenseBurst(false);
    }, SENSE_BURST_MS);
  }, []);

  const triggerPillPop = useCallback(() => {
    const btn = quipBtnRef.current;
    if (!btn) return;
    btn.classList.remove("hero-pill-enter", "spidey-pill-pop");
    void btn.offsetWidth;
    btn.classList.add("spidey-pill-pop");
  }, []);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    pointerRef.current.x = e.clientX - rect.left;
    pointerRef.current.y = e.clientY - rect.top;
    pointerRef.current.active = true;
  };

  const handleStagePointerEnter = () => {
    setIsHovered(true);
  };

  const handleStagePointerLeave = () => {
    setIsHovered(false);
    pointerRef.current.active = false;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") {
      pointerRef.current.active = false;
    }
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (stage) {
      const rect = stage.getBoundingClientRect();
      triggerBurstRef.current?.(e.clientX - rect.left, e.clientY - rect.top, 1.05);
    }

    triggerSenseBurst();
    triggerPillPop();

    if (clickCount < 5) {
      setClickCount((c) => c + 1);
    }
  };

  const handleQuipClick = async () => {
    const size = stageSizeRef.current;
    triggerBurstRef.current?.(size * 0.5, size * 0.48, 0.9);
    triggerSenseBurst();
    triggerPillPop();

    if (clickCount < 5) {
      setClickCount((c) => c + 1);
      return;
    }

    await copyTextToClipboard(email);
    setCopied(true);

    if (copiedTimeoutRef.current !== null) {
      window.clearTimeout(copiedTimeoutRef.current);
    }
    copiedTimeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      setClickCount(POST_COPY_RESET_INDEX);
      triggerPillPop();
    }, COPIED_RESET_MS);
  };

  const senseActive = isHovered || isSenseBurst;
  const activeMessage = QUIP_MESSAGES[Math.min(clickCount, 5)];

  return (
    <div className="relative mx-auto flex w-full max-w-[560px] flex-col items-center sm:min-h-[385px] sm:justify-center lg:mx-0">
      {/* Left-hand handwritten annotation (mobile top-left -> desktop left margin) */}
      <div
        className="hero-enter pointer-events-none mb-1 flex -rotate-3 select-none flex-col items-start self-start pl-1 sm:absolute sm:left-0 sm:top-[20%] sm:z-20 sm:mb-0 sm:max-w-[138px] sm:-rotate-4 sm:items-end sm:self-auto sm:pl-0 sm:text-right xl:max-w-[148px]"
        style={{ animationDelay: "360ms" }}
      >
        <span className="font-handwriting text-[1.45rem] font-medium leading-[1.05] tracking-[0.01em] text-[var(--accent)] sm:text-[1.55rem] xl:text-[1.68rem]">
          {caption}
        </span>
        {/* Desktop curved arrow pointing toward Spider-Man's cheek */}
        <svg
          viewBox="0 0 76 34"
          fill="none"
          aria-hidden="true"
          className="mt-1 hidden h-8 w-[72px] text-[var(--accent)] sm:block"
        >
          <path
            d="M 8 5 C 12 24, 38 28, 67 19"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M 59 14 L 68.5 18.8 L 61.5 26"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {/* Mobile curved arrow pointing down toward Spider-Man's head */}
        <svg
          viewBox="0 0 56 26"
          fill="none"
          aria-hidden="true"
          className="ml-6 mt-0.5 h-6 w-14 text-[var(--accent)] sm:hidden"
        >
          <path
            d="M 6 3 C 16 14, 30 16, 46 21"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M 41 14 L 47.5 21.5 L 38.5 23.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Interactive Particle Canvas Stage */}
      <div
        ref={stageRef}
        data-cursor="dot"
        onPointerMove={handleStagePointerMove}
        onPointerEnter={handleStagePointerEnter}
        onPointerLeave={handleStagePointerLeave}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerLeave}
        onClick={handleStageClick}
        className="relative aspect-square w-[300px] max-w-full select-none touch-manipulation sm:w-[355px] lg:w-[365px] xl:w-[405px]"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive particle Spider-Man mask — hover or tap to scatter particles and trigger Spider-Sense"
          className={`block h-full w-full transition-opacity duration-500 ease-out ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Spider-Sense Zigzag Overlay */}
        <svg
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          {/* Top-Left Spider-Sense Zigzag Waves */}
          <g
            className={`origin-[74px_64px] transition-all duration-200 ease-out ${
              senseActive
                ? isSenseBurst
                  ? "scale-110 opacity-100"
                  : "scale-100 opacity-95"
                : "scale-75 opacity-0"
            }`}
          >
            <g className={senseActive ? "spidey-sense-wiggle origin-[74px_64px]" : ""}>
              <path
                d="M 74 56 L 61 48 L 64 36 L 48 31 L 51 18 L 35 13"
                stroke="#FACC15"
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 77 53 L 66 44 L 69 33 L 54 27 L 57 15"
                stroke="#EF4444"
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <g
              className={senseActive ? "spidey-sense-wiggle origin-[88px_36px]" : ""}
              style={{ animationDelay: "60ms" }}
            >
              <path
                d="M 90 36 L 83 22 L 90 14 L 82 2 L 89 -6"
                stroke="#FACC15"
                strokeWidth={2.3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 94 34 L 89 20 L 95 12 L 89 0"
                stroke="#EF4444"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <g
              className={senseActive ? "spidey-sense-wiggle origin-[60px_84px]" : ""}
              style={{ animationDelay: "120ms" }}
            >
              <path
                d="M 61 84 L 46 80 L 42 69 L 27 67 L 23 56"
                stroke="#FACC15"
                strokeWidth={2.3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 59 89 L 45 86 L 40 75 L 26 73"
                stroke="#EF4444"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* Top-Right Spider-Sense Zigzag Waves */}
          <g
            className={`origin-[246px_64px] transition-all duration-200 ease-out ${
              senseActive
                ? isSenseBurst
                  ? "scale-110 opacity-100"
                  : "scale-100 opacity-95"
                : "scale-75 opacity-0"
            }`}
          >
            <g className={senseActive ? "spidey-sense-wiggle origin-[246px_64px]" : ""}>
              <path
                d="M 246 56 L 259 48 L 256 36 L 272 31 L 269 18 L 285 13"
                stroke="#FACC15"
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 243 53 L 254 44 L 251 33 L 266 27 L 263 15"
                stroke="#EF4444"
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <g
              className={senseActive ? "spidey-sense-wiggle origin-[232px_36px]" : ""}
              style={{ animationDelay: "60ms" }}
            >
              <path
                d="M 230 36 L 237 22 L 230 14 L 238 2 L 231 -6"
                stroke="#FACC15"
                strokeWidth={2.3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 226 34 L 231 20 L 225 12 L 231 0"
                stroke="#EF4444"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <g
              className={senseActive ? "spidey-sense-wiggle origin-[260px_84px]" : ""}
              style={{ animationDelay: "120ms" }}
            >
              <path
                d="M 259 84 L 274 80 L 278 69 L 293 67 L 297 56"
                stroke="#FACC15"
                strokeWidth={2.3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 261 89 L 275 86 L 280 75 L 294 73"
                stroke="#EF4444"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Right-Hand Interactive Speech Pill ("Quip Chip") */}
      <button
        ref={quipBtnRef}
        type="button"
        onClick={handleQuipClick}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) {
            e.currentTarget.classList.remove("hero-pill-enter", "spidey-pill-pop");
          }
        }}
        data-cursor="dot"
        aria-live="polite"
        className={`spidey-pill-rest hero-pill-enter relative mt-5 inline-flex max-w-[330px] items-center gap-2.5 rounded-full border-2 px-5 py-3 text-left font-sans text-[15px] font-semibold leading-snug tracking-[-0.01em] backdrop-blur-sm sm:absolute sm:right-0 sm:top-[58%] sm:z-20 sm:mt-0 sm:max-w-[252px] sm:px-5 sm:py-3 sm:text-[15.5px] xl:max-w-[280px] xl:px-6 xl:py-3.5 xl:text-[16px] ${
          copied
            ? "border-emerald-600 bg-emerald-500/15 text-emerald-800 shadow-[4px_5px_0px_rgba(16,185,129,0.35)] dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-300 dark:shadow-[4px_5px_0px_rgba(52,211,153,0.3)]"
            : "border-[#1C1A17] bg-[#F9F5EC]/95 text-[#1C1A17] shadow-[4px_5px_0px_#1C1A17] dark:border-[#E8E2D6]/85 dark:bg-[#1E1B18]/95 dark:text-[#E8E2D6] dark:shadow-[4px_5px_0px_rgba(232,226,214,0.26)]"
        }`}
      >
        {/* Subtle left-pointing comic speech tail on desktop */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -left-[8px] top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 rotate-45 border-b-2 border-l-2 sm:block ${
            copied
              ? "border-emerald-600 bg-[#D2E7D5] dark:border-emerald-400 dark:bg-[#133326]"
              : "border-[#1C1A17] bg-[#F9F5EC] dark:border-[#E8E2D6]/85 dark:bg-[#1E1B18]"
          }`}
        />

        {copied ? (
          <>
            <Check
              className="relative z-10 h-4 w-4 shrink-0"
              strokeWidth={2.6}
              aria-hidden="true"
            />
            <span className="relative z-10">Email copied! ✓</span>
          </>
        ) : (
          <span className="relative z-10">{activeMessage}</span>
        )}
      </button>
    </div>
  );
}
