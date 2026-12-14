"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/config/site";

export interface SpideyHeroProps {
  email?: string;
  imageSrc?: string;
  caption?: string;
  customAudio?: {
    tingleSrc?: string;
    copiedSrc?: string;
  };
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

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: typeof AudioContext;
}

const SAMPLE_SIZE = 320;
const SAMPLE_STEP = 3;
const DARK_PIXEL_THRESHOLD = 35;
const SENSE_BURST_MS = 850;
const COPIED_RESET_MS = 2500;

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
  customAudio,
}: SpideyHeroProps) {
  const tingleSrc = customAudio?.tingleSrc;
  const copiedSrc = customAudio?.copiedSrc;
  const uid = useId().replace(/:/g, "");
  const leftClipId = `${uid}-lens-left`;
  const rightClipId = `${uid}-lens-right`;

  const [clickCount, setClickCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isSenseBurst, setIsSenseBurst] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const quipBtnRef = useRef<HTMLButtonElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const stageSizeRef = useRef(300);
  const isDarkRef = useRef(true);
  const triggerBurstRef = useRef<((cx: number, cy: number, strength?: number) => void) | null>(
    null
  );

  const senseTimeoutRef = useRef<number | null>(null);
  const copiedTimeoutRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const Ctor =
        window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
      if (!Ctor) return null;
      audioCtxRef.current = new Ctor();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playTingleSound = useCallback(
    (step: number) => {
      if (isMuted) return;

      if (tingleSrc && typeof window !== "undefined") {
        const audio = new window.Audio(tingleSrc);
        audio.volume = 0.35;
        audio.play().catch(() => {});
        return;
      }

      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      // Crisp low-gain pop sweep
      const popOsc = ctx.createOscillator();
      const popGain = ctx.createGain();
      popOsc.type = "sine";
      popOsc.frequency.setValueAtTime(380 + step * 35, now);
      popOsc.frequency.exponentialRampToValueAtTime(740 + step * 45, now + 0.07);
      popGain.gain.setValueAtTime(0.001, now);
      popGain.gain.linearRampToValueAtTime(0.075, now + 0.012);
      popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
      popOsc.connect(popGain);
      popGain.connect(ctx.destination);
      popOsc.start(now);
      popOsc.stop(now + 0.09);

      // Subtle high-frequency Spider-Sense tingle shimmer
      const tingleOsc = ctx.createOscillator();
      const tingleGain = ctx.createGain();
      tingleOsc.type = "triangle";
      tingleOsc.frequency.setValueAtTime(1180 + step * 40, now + 0.015);
      tingleOsc.frequency.exponentialRampToValueAtTime(
        1560 + step * 55,
        now + 0.125
      );
      tingleGain.gain.setValueAtTime(0.0001, now + 0.015);
      tingleGain.gain.linearRampToValueAtTime(0.025, now + 0.032);
      tingleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      tingleOsc.connect(tingleGain);
      tingleGain.connect(ctx.destination);
      tingleOsc.start(now + 0.015);
      tingleOsc.stop(now + 0.135);
    },
    [tingleSrc, getAudioContext, isMuted]
  );

  const playCopiedSound = useCallback(() => {
    if (isMuted) return;

    if (copiedSrc && typeof window !== "undefined") {
      const audio = new window.Audio(copiedSrc);
      audio.volume = 0.35;
      audio.play().catch(() => {});
      return;
    }

    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [
      { freq: 1046.5, start: 0 },
      { freq: 1318.5, start: 0.065 },
    ];

    for (const note of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(note.freq, now + note.start);
      gain.gain.setValueAtTime(0.001, now + note.start);
      gain.gain.linearRampToValueAtTime(0.06, now + note.start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.start + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + note.start);
      osc.stop(now + note.start + 0.15);
    }
  }, [copiedSrc, getAudioContext, isMuted]);

  // Clean up timers and Web Audio resources on unmount
  useEffect(() => {
    return () => {
      if (senseTimeoutRef.current !== null) {
        window.clearTimeout(senseTimeoutRef.current);
      }
      if (copiedTimeoutRef.current !== null) {
        window.clearTimeout(copiedTimeoutRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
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
    let buckets: ColorBucket[] = [];

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    const syncTheme = () => {
      isDarkRef.current = document.documentElement.classList.contains("dark");
    };
    syncTheme();

    const syncCanvasSize = () => {
      const rect = stage.getBoundingClientRect();
      const size = Math.max(180, Math.round(rect.width || 300));
      stageSizeRef.current = size;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(size * dpr);
      const targetH = Math.round(size * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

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

    const drawFrame = () => {
      const size = stageSizeRef.current;
      ctx.clearRect(0, 0, size, size);

      if (buckets.length === 0) return;

      const isDark = isDarkRef.current;
      const scaleFactor = size / 300;

      for (let b = 0; b < buckets.length; b++) {
        const bucket = buckets[b];
        ctx.fillStyle = isDark ? bucket.darkColor : bucket.lightColor;
        ctx.beginPath();
        const list = bucket.particles;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const radius = p.r * scaleFactor;
          ctx.moveTo(p.x + radius, p.y);
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    triggerBurstRef.current = (cx: number, cy: number, strength = 1) => {
      if (reducedMotion || buckets.length === 0) return;
      const size = stageSizeRef.current;
      const maxDist = size * 0.48;

      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b].particles;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < maxDist) {
            const falloff = Math.pow(1 - dist / maxDist, 1.35);
            const impulse = (6.5 + falloff * 11) * strength;
            p.vx += (dx / dist) * impulse;
            p.vy += (dy / dist) * impulse;
          }
        }
      }
    };

    syncCanvasSize();

    // Sample /images/spidey-head.png on an offscreen canvas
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

      const bucketMap = new Map<string, ColorBucket>();
      const size = stageSizeRef.current;

      for (let y = 0; y < SAMPLE_SIZE; y += SAMPLE_STEP) {
        for (let x = 0; x < SAMPLE_SIZE; x += SAMPLE_STEP) {
          const idx = (y * SAMPLE_SIZE + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          if (a < 128) continue;
          if (
            r < DARK_PIXEL_THRESHOLD &&
            g < DARK_PIXEL_THRESHOLD &&
            b < DARK_PIXEL_THRESHOLD
          ) {
            continue;
          }

          // Deterministic sub-cell jitter to avoid grid moire
          const hash1 = ((x * 73856093) ^ (y * 19349663)) >>> 0;
          const hash2 = ((x * 83492791) ^ (y * 2971215073)) >>> 0;
          const jx = ((hash1 % 1000) / 1000 - 0.5) * 1.5;
          const jy = ((hash2 % 1000) / 1000 - 0.5) * 1.5;

          const nx = clamp((x + jx) / SAMPLE_SIZE, 0, 1);
          const ny = clamp((y + jy) / SAMPLE_SIZE, 0, 1);
          const ox = nx * size;
          const oy = ny * size;

          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const sizeVar = (hash1 % 100) / 100;
          const radius = 1.05 + lum * 0.3 + sizeVar * 0.2;

          // Quantize RGB into ~30 buckets for fast batched Canvas fill calls
          const qr = Math.min(255, Math.round(r / 16) * 16);
          const qg = Math.min(255, Math.round(g / 16) * 16);
          const qb = Math.min(255, Math.round(b / 16) * 16);
          const key = `${qr}_${qg}_${qb}`;

          let bucket = bucketMap.get(key);
          if (!bucket) {
            const isNeutralBright =
              qr > 165 && qg > 165 && qb > 165 && Math.abs(qr - qb) < 28;
            const isRedMask = qr > qg + 24;

            const darkR = isRedMask
              ? Math.min(255, Math.round(qr * 1.12))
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
              : isRedMask
                ? Math.max(0, Math.round(qr * 0.94))
                : Math.max(0, Math.round(qr * 0.92));
            const lightG = isNeutralBright
              ? 248
              : Math.max(0, Math.round(qg * 0.88));
            const lightB = isNeutralBright
              ? 244
              : Math.max(0, Math.round(qb * 0.88));

            bucket = {
              darkColor: `rgb(${darkR}, ${darkG}, ${darkB})`,
              lightColor: `rgb(${lightR}, ${lightG}, ${lightB})`,
              particles: [],
            };
            bucketMap.set(key, bucket);
          }

          bucket.particles.push({
            nx,
            ny,
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            r: radius,
          });
        }
      }

      buckets = Array.from(bucketMap.values());
      drawFrame();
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

    const onMotionChange = () => {
      reducedMotion = motionQuery.matches;
      if (reducedMotion) {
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
        drawFrame();
      }
    };
    motionQuery.addEventListener("change", onMotionChange);

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2);
      lastTime = now;

      if (isInView && !reducedMotion && buckets.length > 0) {
        const size = stageSizeRef.current;
        const pointer = pointerRef.current;
        const repulseRadius = size * 0.23;
        const repulseRadiusSq = repulseRadius * repulseRadius;
        const damping = Math.pow(0.8, dt);

        for (let b = 0; b < buckets.length; b++) {
          const list = buckets[b].particles;
          for (let i = 0; i < list.length; i++) {
            const p = list[i];

            let ax = (p.ox - p.x) * 0.085;
            let ay = (p.oy - p.y) * 0.085;

            if (pointer.active) {
              const dx = p.x - pointer.x;
              const dy = p.y - pointer.y;
              const distSq = dx * dx + dy * dy;

              if (distSq < repulseRadiusSq) {
                const dist = Math.sqrt(distSq) || 0.001;
                const ratio = (repulseRadius - dist) / repulseRadius;
                const force = ratio * ratio * 9.5;
                const nx = dx / dist;
                const ny = dy / dist;

                // Radial scatter + subtle tangential swirl
                ax += (nx - ny * 0.12) * force;
                ay += (ny + nx * 0.12) * force;
              }
            }

            p.vx = (p.vx + ax * dt) * damping;
            p.vy = (p.vy + ay * dt) * damping;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
          }
        }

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
    btn.classList.remove("spidey-pill-pop");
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

    const currentStep = Math.min(clickCount, 5);
    playTingleSound(currentStep);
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
      playTingleSound(clickCount);
      setClickCount((c) => c + 1);
      return;
    }

    await copyTextToClipboard(email);
    playCopiedSound();
    setCopied(true);

    if (copiedTimeoutRef.current !== null) {
      window.clearTimeout(copiedTimeoutRef.current);
    }
    copiedTimeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, COPIED_RESET_MS);
  };

  const senseActive = isHovered || isSenseBurst;
  const squintMode = isSenseBurst ? "burst" : isHovered ? "hover" : "rest";
  const upperLidShift = squintMode === "burst" ? 17 : squintMode === "hover" ? 11 : 0;
  const lowerLidShift = squintMode === "burst" ? -10 : squintMode === "hover" ? -6 : 0;

  const activeMessage = QUIP_MESSAGES[Math.min(clickCount, 5)];
  const cursorLabel = clickCount >= 5 ? (copied ? "COPIED" : "COPY") : "POKE";

  return (
    <div className="relative mx-auto flex w-full max-w-[480px] flex-col items-center sm:min-h-[324px] sm:justify-center">
      {/* Subtle sound mute toggle */}
      <button
        type="button"
        onClick={() => setIsMuted((prev) => !prev)}
        aria-label={isMuted ? "Unmute Spider-Sense sound" : "Mute Spider-Sense sound"}
        aria-pressed={isMuted}
        data-cursor-label={isMuted ? "UNMUTE" : "MUTE"}
        className="pressable absolute right-0 top-0 z-30 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--text-tertiary)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
      >
        {isMuted ? (
          <VolumeX className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
        )}
      </button>

      {/* Left-hand handwritten annotation (mobile top-left -> desktop left margin) */}
      <div className="pointer-events-none mb-1 flex -rotate-3 select-none flex-col items-start self-start pl-1 sm:absolute sm:left-0 sm:top-[20%] sm:z-20 sm:mb-0 sm:max-w-[126px] sm:-rotate-4 sm:items-end sm:self-auto sm:pl-0 sm:text-right xl:max-w-[136px]">
        <span className="font-handwriting text-[1.3rem] font-medium leading-[1.05] tracking-[0.01em] text-[var(--accent)] sm:text-[1.4rem]">
          {caption}
        </span>
        {/* Desktop curved arrow pointing toward Spider-Man's cheek */}
        <svg
          viewBox="0 0 76 34"
          fill="none"
          aria-hidden="true"
          className="mt-1 hidden h-7 w-16 text-[var(--accent)] sm:block"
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
          className="ml-6 mt-0.5 h-5 w-12 text-[var(--accent)] sm:hidden"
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
        onPointerMove={handleStagePointerMove}
        onPointerEnter={handleStagePointerEnter}
        onPointerLeave={handleStagePointerLeave}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerLeave}
        onClick={handleStageClick}
        className="relative aspect-square w-[258px] max-w-full select-none touch-manipulation sm:w-[288px] xl:w-[310px]"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive particle Spider-Man mask — hover or tap to trigger Spider-Sense"
          className="block h-full w-full"
        />

        {/* Dynamic Eye-Squint & Spider-Sense Zigzag Overlay */}
        <svg
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <clipPath id={leftClipId}>
              <path d="M 93 116 C 110 122, 128 135, 140 153 C 128 165, 108 165, 99 151 C 93 141, 92 127, 93 116 Z" />
            </clipPath>
            <clipPath id={rightClipId}>
              <path d="M 223 116 C 206 122, 188 135, 175 153 C 187 165, 207 165, 216 151 C 222 141, 224 127, 223 116 Z" />
            </clipPath>
          </defs>

          {/* Left eye dynamic squint shutters */}
          <g clipPath={`url(#${leftClipId})`}>
            <g transform="rotate(26 116 140)">
              <rect
                x={72}
                y={86}
                width={88}
                height={34}
                className="fill-[#1C1A17] dark:fill-[#0B0908]"
                style={{
                  transform: `translateY(${upperLidShift}px)`,
                  transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
              <rect
                x={72}
                y={166}
                width={88}
                height={34}
                className="fill-[#1C1A17] dark:fill-[#0B0908]"
                style={{
                  transform: `translateY(${lowerLidShift}px)`,
                  transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </g>
          </g>

          {/* Right eye dynamic squint shutters */}
          <g clipPath={`url(#${rightClipId})`}>
            <g transform="rotate(-26 199 140)">
              <rect
                x={155}
                y={86}
                width={88}
                height={34}
                className="fill-[#1C1A17] dark:fill-[#0B0908]"
                style={{
                  transform: `translateY(${upperLidShift}px)`,
                  transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
              <rect
                x={155}
                y={166}
                width={88}
                height={34}
                className="fill-[#1C1A17] dark:fill-[#0B0908]"
                style={{
                  transform: `translateY(${lowerLidShift}px)`,
                  transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </g>
          </g>

          {/* Subtle crisp outer lens border */}
          <path
            d="M 93 116 C 110 122, 128 135, 140 153 C 128 165, 108 165, 99 151 C 93 141, 92 127, 93 116 Z"
            strokeWidth={2.2}
            className="stroke-[#1C1A17]/70 dark:stroke-[#0A0807]/85"
          />
          <path
            d="M 223 116 C 206 122, 188 135, 175 153 C 187 165, 207 165, 216 151 C 222 141, 224 127, 223 116 Z"
            strokeWidth={2.2}
            className="stroke-[#1C1A17]/70 dark:stroke-[#0A0807]/85"
          />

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
            e.currentTarget.classList.remove("spidey-pill-pop");
          }
        }}
        data-cursor-label={cursorLabel}
        aria-live="polite"
        className={`spidey-pill-rest relative mt-4 inline-flex max-w-[300px] items-center gap-2 rounded-full border-2 px-4 py-2 text-left font-sans text-[13px] font-medium leading-snug tracking-[-0.01em] backdrop-blur-sm sm:absolute sm:right-0 sm:top-[56%] sm:z-20 sm:mt-0 sm:max-w-[205px] sm:px-3.5 xl:max-w-[222px] ${
          copied
            ? "border-emerald-600 bg-emerald-500/15 text-emerald-800 shadow-[3px_4px_0px_rgba(16,185,129,0.3)] dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-300 dark:shadow-[3px_4px_0px_rgba(52,211,153,0.25)]"
            : "border-[#1C1A17] bg-[#F9F5EC]/95 text-[#1C1A17] shadow-[3px_4px_0px_#1C1A17] dark:border-[#E8E2D6]/85 dark:bg-[#1E1B18]/95 dark:text-[#E8E2D6] dark:shadow-[3px_4px_0px_rgba(232,226,214,0.22)]"
        }`}
      >
        {/* Subtle left-pointing comic speech tail on desktop */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -left-[7px] top-1/2 hidden h-3 w-3 -translate-y-1/2 rotate-45 border-b-2 border-l-2 sm:block ${
            copied
              ? "border-emerald-600 bg-[#D2E7D5] dark:border-emerald-400 dark:bg-[#133326]"
              : "border-[#1C1A17] bg-[#F9F5EC] dark:border-[#E8E2D6]/85 dark:bg-[#1E1B18]"
          }`}
        />

        {copied ? (
          <>
            <Check
              className="relative z-10 h-3.5 w-3.5 shrink-0"
              strokeWidth={2.5}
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
