"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles, RotateCcw, Shuffle, Orbit, X, Lock, Check } from "lucide-react";
import { playSound } from "@/lib/sound-engine";
import { click003Sound } from "@/lib/click-003";

interface AnimalConfig {
  id: string;
  name: string;
  src: string;
  size: number;
  side: "left" | "right";
  defaultXPct: number; // 0..100 of viewport width
  defaultY: number; // px from top of document
  defaultRotate: number;
  reactions: string[];
}

interface AnimalPosition {
  xPct: number;
  y: number;
  rotate: number;
  zIndex: number;
}

type SecretId = "sanctuary" | "void-star" | "stampede";

interface SecretMeta {
  id: SecretId;
  title: string;
  hint: string;
  description: string;
}

const ANIMALS: AnimalConfig[] = [
  {
    id: "cat-sleeping",
    name: "Neko",
    src: "/animals/cat-sleeping.webp",
    size: 86,
    side: "left",
    defaultXPct: 9,
    defaultY: 165,
    defaultRotate: -4,
    reactions: ["zzz...", "purr~", "5 more mins"],
  },
  {
    id: "toad",
    name: "Gamabunta",
    src: "/animals/toad.webp",
    size: 76,
    side: "left",
    defaultXPct: 16,
    defaultY: 690,
    defaultRotate: 5,
    reactions: ["ribbit!", "croak~", "*stares*"],
  },
  {
    id: "koala",
    name: "Koko",
    src: "/animals/koala.webp",
    size: 84,
    side: "left",
    defaultXPct: 10,
    defaultY: 1320,
    defaultRotate: -5,
    reactions: ["munch...", "*clings*", "vibing"],
  },
  {
    id: "golden-retriever",
    name: "Sunny",
    src: "/animals/golden-retriever.webp",
    size: 82,
    side: "right",
    defaultXPct: 83,
    defaultY: 560,
    defaultRotate: 4,
    reactions: ["woof!", "*wags tail*", "good boy"],
  },
  {
    id: "cat-playing",
    name: "Boxcat",
    src: "/animals/cat-playing.webp",
    size: 84,
    side: "right",
    defaultXPct: 86,
    defaultY: 1180,
    defaultRotate: -4,
    reactions: ["*peek*", "if it fits...", "boop!"],
  },
];

const SECRETS: SecretMeta[] = [
  {
    id: "sanctuary",
    title: "The Sanctuary",
    hint: "Gather all 5 animals into a huddle — or pet every single one.",
    description: "You befriended the entire void crew.",
  },
  {
    id: "void-star",
    title: "Void Anomaly",
    hint: "Something tiny glints in the dark left margin near the bottom.",
    description: "Found the hidden blueprint star in the black space.",
  },
  {
    id: "stampede",
    title: "Stampede Protocol",
    hint: "Try typing a secret word ('zoo' or 'luffy') or the Konami Code.",
    description: "Unlocked secret keyboard protocol.",
  },
];

const POSITIONS_KEY = "aviroop_animal_positions_v1";
const SECRETS_KEY = "aviroop_secrets_v1";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

function playSecretChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.075;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.34);
    });
  } catch {
    // AudioContext blocked or unavailable
  }
}

function generateInitialPositions(jitter = true): Record<string, AnimalPosition> {
  const result: Record<string, AnimalPosition> = {};
  ANIMALS.forEach((a, idx) => {
    const jx = jitter ? (Math.random() - 0.5) * 4.5 : 0;
    const jy = jitter ? (Math.random() - 0.5) * 70 : 0;
    const jr = jitter ? (Math.random() - 0.5) * 8 : 0;
    const clampedXPct =
      a.side === "left"
        ? Math.min(22, Math.max(3, a.defaultXPct + jx))
        : Math.min(92, Math.max(75, a.defaultXPct + jx));
    result[a.id] = {
      xPct: clampedXPct,
      y: Math.max(90, a.defaultY + jy),
      rotate: a.defaultRotate + jr,
      zIndex: 35 + idx,
    };
  });
  return result;
}

export function AnimalPlayground() {
  const [mounted, setMounted] = useState(false);
  const [positions, setPositions] = useState<Record<string, AnimalPosition>>({});
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragTilt, setDragTilt] = useState(0);
  const [bubbles, setBubbles] = useState<Record<string, { text: string; key: number }>>({});
  const [bouncingId, setBouncingId] = useState<string | null>(null);
  const [pettedIds, setPettedIds] = useState<Set<string>>(new Set());
  const [unlocked, setUnlocked] = useState<Set<SecretId>>(new Set());
  const [toast, setToast] = useState<{ title: string; subtitle: string } | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [zeroG, setZeroG] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [starHover, setStarHover] = useState(false);

  const topZRef = useRef(45);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragMetaRef = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    origPxX: number;
    origY: number;
    lastClientX: number;
    moved: boolean;
  } | null>(null);

  const triggerToast = useCallback((title: string, subtitle: string) => {
    setToast({ title, subtitle });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 4200);
  }, []);

  const unlockSecret = useCallback(
    (id: SecretId) => {
      setUnlocked((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        try {
          localStorage.setItem(SECRETS_KEY, JSON.stringify(Array.from(next)));
        } catch {
          // ignore storage quota errors
        }
        const meta = SECRETS.find((s) => s.id === id);
        if (meta) {
          playSecretChime();
          triggerToast(`✦ Secret ${next.size}/${SECRETS.length} · ${meta.title}`, meta.description);
        }
        return next;
      });
    },
    [triggerToast]
  );

  // Hydrate positions & secrets on mount
  useEffect(() => {
    setMounted(true);
    try {
      const savedPos = localStorage.getItem(POSITIONS_KEY);
      if (savedPos) {
        const parsed = JSON.parse(savedPos) as Record<string, AnimalPosition>;
        const valid = ANIMALS.every((a) => parsed[a.id] && typeof parsed[a.id].xPct === "number");
        if (valid) {
          setPositions(parsed);
        } else {
          setPositions(generateInitialPositions(true));
        }
      } else {
        setPositions(generateInitialPositions(true));
      }

      const savedSecrets = localStorage.getItem(SECRETS_KEY);
      if (savedSecrets) {
        const arr = JSON.parse(savedSecrets) as SecretId[];
        setUnlocked(new Set(arr));
      }
    } catch {
      setPositions(generateInitialPositions(true));
    }
  }, []);

  // Save positions when drag ends
  const persistPositions = useCallback((next: Record<string, AnimalPosition>) => {
    try {
      localStorage.setItem(POSITIONS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const showBubble = useCallback((id: string, text: string) => {
    const key = Date.now() + Math.random();
    setBubbles((prev) => ({ ...prev, [id]: { text, key } }));
    setTimeout(() => {
      setBubbles((prev) => {
        if (prev[id]?.key !== key) return prev;
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }, 1800);
  }, []);

  // Check if all 5 animals are huddled close together
  const checkHuddle = useCallback(
    (posMap: Record<string, AnimalPosition>) => {
      const vw = window.innerWidth || 1280;
      const pts = ANIMALS.map((a) => {
        const p = posMap[a.id];
        if (!p) return null;
        return { x: (p.xPct / 100) * vw, y: p.y };
      }).filter(Boolean) as Array<{ x: number; y: number }>;

      if (pts.length < ANIMALS.length) return;
      const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
      const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
      const maxDist = Math.max(...pts.map((p) => Math.hypot(p.x - cx, p.y - cy)));
      if (maxDist <= 240) {
        unlockSecret("sanctuary");
        ANIMALS.forEach((a, i) => {
          setTimeout(() => showBubble(a.id, "♥ squad!"), i * 90);
        });
      }
    },
    [showBubble, unlockSecret]
  );

  // Trigger Stampede celebration
  const triggerStampede = useCallback(() => {
    unlockSecret("stampede");
    setCelebrating(true);
    ANIMALS.forEach((a, i) => {
      setTimeout(() => {
        const line = a.reactions[Math.floor(Math.random() * a.reactions.length)];
        showBubble(a.id, line);
      }, i * 110);
    });
    setTimeout(() => setCelebrating(false), 2600);
  }, [showBubble, unlockSecret]);

  // Listen for Konami code or typing "zoo" / "luffy"
  useEffect(() => {
    let keyBuffer: string[] = [];
    let textBuffer = "";

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }

      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      keyBuffer = [...keyBuffer.slice(-(KONAMI.length - 1)), k];
      if (KONAMI.every((code, idx) => keyBuffer[idx] === code)) {
        keyBuffer = [];
        triggerStampede();
        return;
      }

      if (e.key.length === 1 && /^[a-z]$/i.test(e.key)) {
        textBuffer = (textBuffer + e.key.toLowerCase()).slice(-8);
        if (textBuffer.endsWith("zoo") || textBuffer.endsWith("luffy")) {
          textBuffer = "";
          triggerStampede();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerStampede]);

  const handlePointerDown = (animal: AnimalConfig, e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    const pos = positions[animal.id];
    if (!pos) return;

    const vw = window.innerWidth || 1280;
    topZRef.current += 1;
    const nextZ = topZRef.current;

    dragMetaRef.current = {
      id: animal.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origPxX: (pos.xPct / 100) * vw,
      origY: pos.y,
      lastClientX: e.clientX,
      moved: false,
    };

    setDraggingId(animal.id);
    setDragTilt(0);
    setPositions((prev) => ({
      ...prev,
      [animal.id]: { ...prev[animal.id], zIndex: nextZ },
    }));
  };

  const handlePointerMove = (animal: AnimalConfig, e: React.PointerEvent<HTMLDivElement>) => {
    const meta = dragMetaRef.current;
    if (!meta || meta.id !== animal.id) return;

    const dx = e.clientX - meta.startClientX;
    const dy = e.clientY - meta.startClientY;

    if (!meta.moved && Math.hypot(dx, dy) >= 6) {
      meta.moved = true;
      playSound(click003Sound.dataUri, { volume: 0.22, playbackRate: 1.18 }).catch(() => {});
    }

    if (!meta.moved) return;

    const vw = window.innerWidth || 1280;
    const docH = Math.max(document.documentElement.scrollHeight, window.innerHeight);
    const vx = e.clientX - meta.lastClientX;
    meta.lastClientX = e.clientX;
    setDragTilt(Math.max(-16, Math.min(16, vx * 1.1)));

    const rawX = Math.max(8, Math.min(vw - animal.size - 8, meta.origPxX + dx));
    const rawY = Math.max(12, Math.min(docH - animal.size - 12, meta.origY + dy));
    const xPct = (rawX / vw) * 100;

    setPositions((prev) => ({
      ...prev,
      [animal.id]: {
        ...prev[animal.id],
        xPct,
        y: rawY,
      },
    }));
  };

  const handlePointerUp = (animal: AnimalConfig, e: React.PointerEvent<HTMLDivElement>) => {
    const meta = dragMetaRef.current;
    if (!meta || meta.id !== animal.id) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const wasDragged = meta.moved;
    dragMetaRef.current = null;
    setDraggingId(null);
    setDragTilt(0);

    if (wasDragged) {
      playSound(click003Sound.dataUri, { volume: 0.2, playbackRate: 0.85 }).catch(() => {});
      setPositions((prev) => {
        persistPositions(prev);
        checkHuddle(prev);
        return prev;
      });
    } else {
      // Petted!
      playSound(click003Sound.dataUri, { volume: 0.25, playbackRate: 1.45 }).catch(() => {});
      setBouncingId(animal.id);
      setTimeout(() => setBouncingId((curr) => (curr === animal.id ? null : curr)), 420);
      const line = animal.reactions[Math.floor(Math.random() * animal.reactions.length)];
      showBubble(animal.id, line);

      setPettedIds((prev) => {
        const next = new Set(prev);
        next.add(animal.id);
        if (next.size === ANIMALS.length) {
          unlockSecret("sanctuary");
        }
        return next;
      });
    }
  };

  const handleResetPositions = () => {
    const fresh = generateInitialPositions(false);
    setPositions(fresh);
    persistPositions(fresh);
    playSound(click003Sound.dataUri, { volume: 0.2, playbackRate: 1.0 }).catch(() => {});
  };

  const handleShufflePositions = () => {
    const docH = Math.max(document.documentElement.scrollHeight - 260, 1400);
    const next: Record<string, AnimalPosition> = {};
    ANIMALS.forEach((a, idx) => {
      const pickLeft = Math.random() > 0.5;
      const xPct = pickLeft ? 3 + Math.random() * 19 : 75 + Math.random() * 17;
      const y = 120 + Math.random() * (docH - 180);
      next[a.id] = {
        xPct,
        y,
        rotate: (Math.random() - 0.5) * 16,
        zIndex: 35 + idx,
      };
    });
    setPositions(next);
    persistPositions(next);
    playSound(click003Sound.dataUri, { volume: 0.22, playbackRate: 1.25 }).catch(() => {});
  };

  if (!mounted) return null;

  return (
    <>
      {/* Draggable Animals Layer (Desktop side gutters, draggable anywhere across page) */}
      <div
        aria-label="Interactive draggable animals"
        className="pointer-events-none absolute inset-0 z-30 hidden md:block overflow-hidden"
      >
        {ANIMALS.map((animal, idx) => {
          const pos = positions[animal.id];
          if (!pos) return null;
          const isDragging = draggingId === animal.id;
          const isBouncing = bouncingId === animal.id;
          const bubble = bubbles[animal.id];

          return (
            <div
              key={animal.id}
              role="button"
              tabIndex={0}
              aria-label={`${animal.name} — drag to move or click to pet`}
              onPointerDown={(e) => handlePointerDown(animal, e)}
              onPointerMove={(e) => handlePointerMove(animal, e)}
              onPointerUp={(e) => handlePointerUp(animal, e)}
              onPointerCancel={(e) => handlePointerUp(animal, e)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  const line = animal.reactions[Math.floor(Math.random() * animal.reactions.length)];
                  showBubble(animal.id, line);
                  setBouncingId(animal.id);
                  setTimeout(() => setBouncingId(null), 420);
                  setPettedIds((prev) => {
                    const next = new Set(prev);
                    next.add(animal.id);
                    if (next.size === ANIMALS.length) unlockSecret("sanctuary");
                    return next;
                  });
                }
              }}
              style={{
                left: `${pos.xPct}%`,
                top: `${pos.y}px`,
                width: `${animal.size}px`,
                height: `${animal.size}px`,
                zIndex: isDragging ? 65 : pos.zIndex,
                transform: `rotate(${isDragging ? dragTilt : pos.rotate}deg) scale(${
                  isDragging ? 1.14 : isBouncing ? 1.18 : 1
                })`,
                touchAction: "none",
                animationDelay: `${idx * 0.65}s`,
              }}
              className={`group pointer-events-auto absolute select-none rounded-2xl transition-transform ${
                isDragging
                  ? "cursor-grabbing duration-75"
                  : "cursor-grab duration-200 hover:scale-105"
              } ${zeroG && !isDragging ? "animate-animal-float" : ""} ${
                celebrating && !isDragging ? "animate-bounce" : ""
              }`}
            >
              {/* Speech bubble on pet or easter egg */}
              {bubble && (
                <div
                  key={bubble.key}
                  className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-black/15 bg-white/95 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-800 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-zinc-950/95 dark:text-zinc-200 animate-in fade-in slide-in-from-bottom-1 duration-200"
                >
                  {bubble.text}
                </div>
              )}

              {/* Subtle hover tag */}
              {!bubble && !isDragging && (
                <div className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-zinc-900/80 px-1.5 py-[1px] font-mono text-[9px] tracking-wide text-zinc-300 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 dark:bg-white/10 dark:text-zinc-300">
                  {animal.name} · drag
                </div>
              )}

              {/* Animated transparent sticker */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={animal.src}
                alt={animal.name}
                width={animal.size}
                height={animal.size}
                draggable={false}
                className={`h-full w-full object-contain pointer-events-none transition-[filter] duration-200 ${
                  isDragging
                    ? "drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)] dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.28)]"
                    : "drop-shadow-[0_4px_10px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_0_1.5px_rgba(255,255,255,0.24)]"
                }`}
              />
            </div>
          );
        })}

        {/* Hidden Easter Egg #2: Subtle Glinting Void Star in Left Black Margin */}
        <button
          type="button"
          onClick={() => {
            unlockSecret("void-star");
            setDrawerOpen(true);
          }}
          onMouseEnter={() => setStarHover(true)}
          onMouseLeave={() => setStarHover(false)}
          aria-label="Hidden void star"
          className="pointer-events-auto absolute bottom-[265px] left-[13%] z-30 flex items-center gap-1.5 rounded-full p-2 text-zinc-400/25 transition-all duration-500 hover:scale-125 hover:text-zinc-900 dark:text-white/20 dark:hover:text-white cursor-pointer"
        >
          <span className="text-[12px] leading-none animate-pulse">✦</span>
          <span
            className={`font-mono text-[10px] tracking-wider transition-opacity duration-300 ${
              starHover ? "opacity-90" : "opacity-0"
            }`}
          >
            {unlocked.has("void-star") ? "void log" : "found something?"}
          </span>
        </button>
      </div>

      {/* Celebratory Toast when an Easter Egg is unlocked */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-5 left-1/2 z-[95] -translate-x-1/2 pointer-events-auto animate-in fade-in slide-in-from-top-3 duration-300"
        >
          <div className="flex items-center gap-3 rounded-lg border border-black/15 bg-white/90 px-4 py-2.5 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#09090b]/90">
            <Sparkles className="h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400" />
            <div className="flex flex-col">
              <span className="font-mono text-[11px] font-semibold tracking-wide text-zinc-900 dark:text-zinc-100">
                {toast.title}
              </span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {toast.subtitle}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Progressive Secrets Pill (Bottom-Left, mirrors AudioPlayer at Bottom-Right; only visible after finding >=1 secret) */}
      {unlocked.size > 0 && (
        <div className="fixed bottom-4 left-4 z-[90]">
          {drawerOpen && (
            <div className="mb-2.5 w-72 rounded-xl border border-black/10 bg-white/95 p-3.5 shadow-2xl backdrop-blur-md dark:border-white/10 dark:bg-[#09090b]/95 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="mb-2.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                    Void Secrets ({unlocked.size}/{SECRETS.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close secrets panel"
                  className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="space-y-2">
                {SECRETS.map((s) => {
                  const found = unlocked.has(s.id);
                  return (
                    <div
                      key={s.id}
                      className={`rounded-lg border px-2.5 py-2 text-[11px] ${
                        found
                          ? "border-emerald-500/25 bg-emerald-500/5 text-zinc-700 dark:text-zinc-200"
                          : "border-black/5 bg-zinc-50/60 text-zinc-500 dark:border-white/5 dark:bg-zinc-900/50 dark:text-zinc-400"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono font-semibold">
                        <span>{found ? s.title : "???"}</span>
                        {found ? (
                          <Check className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <Lock className="h-3 w-3 opacity-50" />
                        )}
                      </div>
                      <p className="mt-0.5 text-[10.5px] leading-snug opacity-80">
                        {found ? s.description : s.hint}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Fun Controls */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-black/5 pt-2.5 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setZeroG((v) => !v);
                    playSound(click003Sound.dataUri, { volume: 0.2, playbackRate: 1.3 }).catch(() => {});
                  }}
                  className={`flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
                    zeroG
                      ? "border-amber-500/40 bg-amber-500/15 text-amber-600 dark:text-amber-300"
                      : "border-black/10 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  <Orbit className="h-3 w-3" />
                  Zero-G {zeroG ? "On" : "Off"}
                </button>
                <button
                  type="button"
                  onClick={handleShufflePositions}
                  className="flex items-center gap-1 rounded-md border border-black/10 bg-zinc-50 px-2 py-1 font-mono text-[10px] text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <Shuffle className="h-3 w-3" />
                  Shuffle
                </button>
                <button
                  type="button"
                  onClick={handleResetPositions}
                  className="flex items-center gap-1 rounded-md border border-black/10 bg-zinc-50 px-2 py-1 font-mono text-[10px] text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label="Toggle discovered secrets"
            className="relative group cursor-pointer transition-all duration-300 active:scale-95"
          >
            <div className="absolute -inset-[4.5px] border border-black/5 dark:border-white/5 rounded-[10px] pointer-events-none transition-colors duration-300 group-hover:border-black/15 dark:group-hover:border-white/15" />
            <div className="relative flex items-center gap-1.5 px-3 py-1.5 bg-zinc-50/90 hover:bg-zinc-100 dark:bg-[#09090b]/90 dark:hover:bg-[#121214] backdrop-blur-md text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 rounded-[6px] text-[11px] font-medium transition-all duration-300 border border-black/10 dark:border-white/10 shadow-sm shadow-black/20 dark:shadow-lg dark:shadow-black/80 font-mono">
              <span className="text-amber-500 dark:text-amber-400">✦</span>
              <span>
                {unlocked.size}/{SECRETS.length}
              </span>
            </div>
          </button>
        </div>
      )}
    </>
  );
}
