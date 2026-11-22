"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const STORAGE_KEY = "portfolio_audio_muted";

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMutedByUser, setIsMutedByUser] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedMuted = localStorage.getItem(STORAGE_KEY) === "true";
    setIsMutedByUser(savedMuted);

    const audio = new Audio("/audio/ambient.mp3");
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = "auto";
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    let interactionBound = false;

    const unlockOnGesture = () => {
      if (localStorage.getItem(STORAGE_KEY) === "true") return;
      audio.play().catch(() => {});
      removeGestureListeners();
    };

    const removeGestureListeners = () => {
      if (!interactionBound) return;
      interactionBound = false;
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
    };

    if (!savedMuted) {
      audio.play().catch(() => {
        interactionBound = true;
        window.addEventListener("pointerdown", unlockOnGesture, { once: true });
        window.addEventListener("keydown", unlockOnGesture, { once: true });
      });
    }

    return () => {
      removeGestureListeners();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsMutedByUser(true);
      localStorage.setItem(STORAGE_KEY, "true");
    } else {
      setIsMutedByUser(false);
      localStorage.setItem(STORAGE_KEY, "false");
      audio.play().catch(() => {});
    }
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[90]">
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? "Turn off background music" : "Turn on background music"}
        aria-pressed={isPlaying}
        title={isPlaying ? "Mute audio" : "Play audio"}
        className="relative group cursor-pointer transition-all duration-300 active:scale-95"
      >
        <div className="absolute -inset-[4.5px] border border-black/5 dark:border-white/5 rounded-[10px] pointer-events-none transition-colors duration-300 group-hover:border-black/15 dark:group-hover:border-white/15" />

        <div className="relative flex items-center gap-2 px-3 py-1.5 bg-zinc-50/90 hover:bg-zinc-100 dark:bg-[#09090b]/90 dark:hover:bg-[#121214] backdrop-blur-md text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 rounded-[6px] text-[11px] font-medium transition-all duration-300 border border-black/10 dark:border-white/10 shadow-sm shadow-black/20 dark:shadow-lg dark:shadow-black/80 font-mono">
          {isPlaying ? (
            <>
              <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                <span className="w-[2px] bg-zinc-800 dark:bg-zinc-200 rounded-full animate-[bounce_0.9s_ease-in-out_infinite] h-2" />
                <span className="w-[2px] bg-zinc-800 dark:bg-zinc-200 rounded-full animate-[bounce_0.7s_ease-in-out_0.15s_infinite] h-3" />
                <span className="w-[2px] bg-zinc-800 dark:bg-zinc-200 rounded-full animate-[bounce_1.05s_ease-in-out_0.3s_infinite] h-1.5" />
              </span>
              <Volume2 className="w-3.5 h-3.5" />
              <span>Sound On</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 opacity-70" />
              <span>{isMutedByUser ? "Sound Off" : "Play Sound"}</span>
            </>
          )}
        </div>
      </button>
    </div>
  );
}
