import { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { motion } from "framer-motion";

// iOS Safari does NOT support .webm audio. Provide an mp3 first; webm as fallback for other browsers.
const SOURCES = [
  { src: "/music/Aashiqui.mp3", type: "audio/mpeg" },
  { src: "/music/Aashiqui.webm", type: "audio/webm" },
];

const MusicToggle = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      const a = audioRef.current;
      if (a) {
        a.pause();
        a.src = "";
      }
    };
  }, []);

  const ensureAudio = () => {
    if (audioRef.current) return audioRef.current;
    // Create inside the user gesture so iOS unlocks playback.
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
    audioRef.current = audio;
    return audio;
  };

  const toggle = () => {
    const audio = ensureAudio();
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => setPlaying(true)).catch((err) => {
        console.warn("Audio play failed:", err);
        setPlaying(false);
      });
    } else {
      setPlaying(true);
    }
  };

  return (
    <motion.button
      onClick={toggle}
      className="fixed top-6 right-6 z-[100] w-12 h-12 rounded-full bg-background/80 backdrop-blur-md border border-primary/40 shadow-lg shadow-primary/20 flex items-center justify-center text-primary hover:scale-110 transition-transform"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      aria-label={playing ? "Mute music" : "Play music"}
      title={playing ? "Mute music" : "Play music"}
    >
      {playing ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
    </motion.button>
  );
};

export default MusicToggle;
