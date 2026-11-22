"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const mutedByUserRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMutedByUser, setIsMutedByUser] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;
    audio.loop = true;

    const handlePlay = () => {
      if (!audio.muted) setIsPlaying(true);
    };
    const handlePause = () => setIsPlaying(false);
    const handleVolumeChange = () => {
      setIsPlaying(!audio.paused && !audio.muted);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("volumechange", handleVolumeChange);

    const events: Array<keyof WindowEventMap> = [
      "pointerdown",
      "mousedown",
      "touchstart",
      "keydown",
      "click",
    ];

    const removeGestureListeners = () => {
      events.forEach((evt) =>
        window.removeEventListener(evt, unlockAudio, true)
      );
    };

    const unlockAudio = (e: Event) => {
      if (mutedByUserRef.current) {
        removeGestureListeners();
        return;
      }
      if (
        buttonRef.current &&
        e.target instanceof Node &&
        buttonRef.current.contains(e.target)
      ) {
        return;
      }
      audio.muted = false;
      audio.volume = 0.45;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          removeGestureListeners();
        })
        .catch(() => {});
    };

    const tryAutoplay = () => {
      if (mutedByUserRef.current) return;
      audio.muted = false;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser blocked unmuted autoplay: prime muted playback and unmute on first interaction
          audio.muted = true;
          audio.play().catch(() => {});
          events.forEach((evt) =>
            window.addEventListener(evt, unlockAudio, {
              capture: true,
              passive: true,
            })
          );
        });
    };

    tryAutoplay();

    return () => {
      removeGestureListeners();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("volumechange", handleVolumeChange);
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      mutedByUserRef.current = true;
      setIsMutedByUser(true);
      audio.pause();
      setIsPlaying(false);
    } else {
      mutedByUserRef.current = false;
      setIsMutedByUser(false);
      audio.muted = false;
      audio.volume = 0.45;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/ambient.mp3"
        autoPlay
        loop
        playsInline
        preload="auto"
      />
      {mounted && (
        <div className="fixed bottom-4 right-4 z-[90]">
          <button
            ref={buttonRef}
            type="button"
            onClick={toggleAudio}
            aria-label={
              isPlaying
                ? "Turn off background music"
                : "Turn on background music"
            }
            aria-pressed={isPlaying}
            title={isPlaying ? "Turn off music" : "Turn on music"}
            className="relative group cursor-pointer transition-all duration-300 active:scale-95"
          >
            <div className="absolute -inset-[4.5px] border border-black/5 dark:border-white/5 rounded-[10px] pointer-events-none transition-colors duration-300 group-hover:border-black/15 dark:group-hover:border-white/15" />

            <div className="relative flex items-center gap-2 px-3 py-1.5 bg-zinc-50/90 hover:bg-zinc-100 dark:bg-[#09090b]/90 dark:hover:bg-[#121214] backdrop-blur-md text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 rounded-[6px] text-[11px] font-medium transition-all duration-300 border border-black/10 dark:border-white/10 shadow-sm shadow-black/20 dark:shadow-lg dark:shadow-black/80 font-mono">
              {isPlaying ? (
                <>
                  <span
                    className="flex items-end gap-[2px] h-3"
                    aria-hidden="true"
                  >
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
                  <span>{isMutedByUser ? "Sound Off" : "Sound Off"}</span>
                </>
              )}
            </div>
          </button>
        </div>
      )}
    </>
  );
}
