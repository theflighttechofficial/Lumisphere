import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FastForward } from "lucide-react";

// Full-screen showreel shown after sign-in. It ends on its own (the reel posts "intro-done"),
// or the visitor can skip straight to the portfolio with the button or the Escape key.
export default function IntroVideo({ onDone }) {
  const [showSkip, setShowSkip] = useState(false);
  const skipRef = useRef(null);
  const finished = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      onDone();
    };
    const onMessage = (e) => {
      if (e.origin === window.location.origin && e.data === "intro-done") finish();
    };
    const onKey = (e) => {
      if (e.key === "Escape" && !e.repeat) finish();
    };
    window.addEventListener("message", onMessage);
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => setShowSkip(true), 600);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [onDone]);

  // Move keyboard focus to the skip button once it is visible, so Enter or Space also skips.
  useEffect(() => {
    if (showSkip) skipRef.current?.focus({ preventScroll: true });
  }, [showSkip]);

  const skip = () => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      role="dialog"
      aria-modal="true"
      aria-label="Showreel"
      className="fixed inset-0 z-[99999] bg-black"
    >
      <iframe src="/intro.html" title="Showreel" className="w-full h-full border-0 bg-black" />
      <button
        ref={skipRef}
        type="button"
        onClick={skip}
        tabIndex={showSkip ? 0 : -1}
        aria-label="Skip the showreel and go to the main content"
        className={`group isolate absolute right-4 sm:right-8 bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:bottom-8 flex items-center gap-3 pl-6 pr-5 py-3.5 sm:py-4 rounded-full bg-amber-400 text-zinc-950 text-base sm:text-lg font-bold tracking-wide shadow-[0_0_0_6px_rgba(251,191,36,0.18),0_12px_40px_rgba(251,191,36,0.45)] hover:bg-amber-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70 transition-all duration-500 ${showSkip ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
      >
        <span className="absolute inset-0 rounded-full bg-amber-300/50 animate-ping [animation-duration:2.4s] -z-10" aria-hidden />
        Skip to main content
        <FastForward size={20} className="fill-current group-hover:translate-x-0.5 transition-transform" />
        <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 rounded-md bg-black/15 text-[11px] font-semibold">Esc</kbd>
      </button>
    </motion.div>
  );
}
