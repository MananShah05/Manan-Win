import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWindowManager } from "./WindowManagerContext";

export function BootScreen() {
  const { booting, setBooting, setAudioPlaying } = useWindowManager();
  const [phase, setPhase] = useState<"black" | "spinner" | "monogram" | "done">("black");

  useEffect(() => {
    if (!booting) {
      setPhase("black");
      return;
    }

    setPhase("black");

    // Start with black screen, then show spinner at 800ms
    const t1 = setTimeout(() => {
      setPhase("spinner");
    }, 800);

    // After 400ms of spinner (total 1200ms), show monogram
    const t2 = setTimeout(() => {
      setPhase("monogram");
    }, 1200);

    // After 600ms of monogram (total 1800ms), finish boot & fade out
    const t3 = setTimeout(() => {
      setPhase("done");
    }, 1800);

    // Let transition run (500ms) then remove boot screen at 2300ms
    const t4 = setTimeout(() => {
      setBooting(false);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("os-booted", "1");
      }
    }, 2300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [booting, setBooting]);

  if (!booting) return null;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030712] select-none"
        >
          {/* Skip Button */}
          <button
            onClick={() => {
              setBooting(false);
              setAudioPlaying(true);
              if (typeof window !== "undefined") {
                sessionStorage.setItem("os-booted", "1");
                sessionStorage.setItem("audio-clicked", "1");
              }
            }}
            className="absolute top-6 right-6 px-4 py-1.5 rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)] text-slate-400 hover:text-white hover:bg-[rgba(255,255,255,0.1)] text-xs font-mono transition-all"
          >
            Skip Boot &gt;&gt;
          </button>

          {/* Spinner Phase */}
          {phase === "spinner" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              {/* Windows 12-style circular loader */}
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#2DD4C4] animate-bounce [animation-delay:-0.3s]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#2DD4C4] animate-bounce [animation-delay:-0.15s]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#2DD4C4] animate-bounce" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-slate-500 mt-2">
                Starting FluentOS build v12.0
              </span>
            </motion.div>
          )}

          {/* Monogram Logo Phase */}
          {phase === "monogram" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center gap-6"
            >
              {/* Monogram M logo container */}
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#07221d] to-[#0c322b] border border-[rgba(45,212,196,0.25)] shadow-[0_0_40px_rgba(45,212,196,0.15)]">
                <span className="font-serif text-slate-100 text-5xl font-bold tracking-tight italic select-none">
                  M
                </span>
              </div>
              <div className="text-center">
                <h2 className="text-sm font-semibold tracking-wider text-slate-300 font-sans">
                  MANAN SHAH
                </h2>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-1">
                  Product Engineering &amp; NLP
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default BootScreen;
