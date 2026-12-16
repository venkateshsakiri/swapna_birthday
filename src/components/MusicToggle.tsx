import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { motion } from "framer-motion";

// iOS Safari does NOT support .webm audio. Provide an mp3 first; webm as fallback for other browsers.
const SOURCES = [
  { src: "/music/Aashiqui.mp3", type: "audio/mpeg" },
  { src: "/music/Aashiqui.webm", type: "audio/webm" },
];

// Events that browsers accept as a user gesture for unlocking audio playback.
const UNLOCK_EVENTS = ["click", "touchend", "keydown"] as const;

const createAudio = () => {
  const audio = document.createElement("audio");
  audio.loop = true;
  audio.volume = 0.5;
  audio.preload = "auto";
  audio.setAttribute("playsinline", "");
  audio.crossOrigin = "anonymous";
  SOURCES.forEach((s) => {
    const source = document.createElement("source");
    source.src = s.src;
    source.type = s.type;
    audio.appendChild(source);
  });
  return audio;
};

const MusicToggle = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // True only once playback has actually started (the browser may block autoplay).
  const isPlayingRef = useRef(false);
  // Music is on by default; this is the visitor's preference and drives the icon.
  const [enabled, setEnabled] = useState(true);

  const startPlayback = useCallback(async () => {
    audioRef.current ??= createAudio();
    try {
      await audioRef.current.play();
      isPlayingRef.current = true;
    } catch (error) {
      const errorName = (error as DOMException)?.name;
      // NotAllowedError: autoplay is blocked, so wait for the first gesture.
      // AbortError: playback was paused before it started, which is harmless.
      if (errorName === "NotAllowedError" || errorName === "AbortError") return;
      console.warn("Audio play failed:", error);
      setEnabled(false);
    }
  }, []);

  // Play on page load; if the browser blocks it, retry on gestures until it starts.
  useEffect(() => {
    if (!enabled) return;

    const handleGesture = (event: Event) => {
      // The button handles its own clicks; otherwise one click would start and stop the music.
      if (isPlayingRef.current || buttonRef.current?.contains(event.target as Node)) return;
      void startPlayback();
    };

    UNLOCK_EVENTS.forEach((name) => window.addEventListener(name, handleGesture));
    if (!isPlayingRef.current) void startPlayback();
    return () => UNLOCK_EVENTS.forEach((name) => window.removeEventListener(name, handleGesture));
  }, [enabled, startPlayback]);

  // Stop the music when the component unmounts.
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
      isPlayingRef.current = false;
    };
  }, []);

  const toggle = () => {
    if (enabled && isPlayingRef.current) {
      audioRef.current?.pause();
      isPlayingRef.current = false;
      setEnabled(false);
      return;
    }
    // Music is either off, or on but still blocked: start it within this gesture.
    setEnabled(true);
    void startPlayback();
  };

  return (
    <motion.button
      ref={buttonRef}
      onClick={toggle}
      className="fixed top-6 right-6 z-[100] w-12 h-12 rounded-full bg-background/80 backdrop-blur-md border border-primary/40 shadow-lg shadow-primary/20 flex items-center justify-center text-primary hover:scale-110 transition-transform"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      aria-label={enabled ? "Mute music" : "Play music"}
      title={enabled ? "Mute music" : "Play music"}
    >
      {enabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
    </motion.button>
  );
};

export default MusicToggle;
