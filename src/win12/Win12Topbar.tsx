import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Wifi, Battery, FileText, Monitor, Share2, Compass } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { OS_SOCIALS } from "./win12Data";
import { useClock } from "./useOsChrome";
import { useWindowManager } from "./WindowManagerContext";

export function Win12Topbar() {
  const { isDark, toggle } = useTheme();
  const clock = useClock();
  const {
    windows,
    activeWindowId,
    closeWindow,
    openWindow,
    cycleWallpaper,
    addToast,
    accentColor,
    setAccentColor,
  } = useWindowManager();

  const [activeMenu, setActiveMenu] = useState<"file" | "view" | "connect" | null>(null);
  const topbarRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (topbarRef.current && !topbarRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    if (activeMenu) {
      window.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      window.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [activeMenu]);

  const handleMenuClick = (menu: "file" | "view" | "connect") => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  const handleDownloadResume = () => {
    addToast("Opening Resume...", "📄");
    window.open(OS_SOCIALS.resume, "_blank");
    setActiveMenu(null);
  };

  const handleCloseActiveWindow = () => {
    if (activeWindowId) {
      const win = windows.find((w) => w.id === activeWindowId);
      if (win) {
        closeWindow(activeWindowId);
        addToast(`Closed ${win.title}`, "🪟");
      }
    } else {
      addToast("No active window to close", "⚠️");
    }
    setActiveMenu(null);
  };

  const accentOptions: { id: typeof accentColor; label: string; color: string }[] = [
    { id: "blue", label: "Default Blue", color: "#60CDFF" },
    { id: "purple", label: "Fluent Purple", color: "#B4009E" },
    { id: "teal", label: "Aero Teal", color: "#2DD4C4" },
    { id: "rose", label: "Rose Pink", color: "#FF7886" },
    { id: "orange", label: "Sunset Orange", color: "#F7630C" },
  ];

  return (
    <div
      ref={topbarRef}
      className="fixed top-0 inset-x-0 z-[120] h-8 flex items-center bg-[rgba(44,44,44,0.7)] border-b border-[rgba(255,255,255,0.0837)] select-none"
      style={{
        backdropFilter: "blur(60px) saturate(125%)",
        WebkitBackdropFilter: "blur(60px) saturate(125%)",
      }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 flex items-center justify-between text-slate-300 font-sans text-xs">
        {/* Left Side: Monogram + macOS Menu Bar Items */}
        <div className="flex items-center gap-3">
          {/* Monogram */}
          <button
            onClick={() => openWindow("os-hero")}
            className="flex items-center gap-1.5 font-bold text-slate-200 hover:text-sky-300 transition-colors font-serif italic text-xs leading-none"
          >
            [M]
          </button>

          {/* Menus */}
          <div className="flex items-center gap-0.5 relative">
            {/* File Menu */}
            <div className="relative">
              <button
                onClick={() => handleMenuClick("file")}
                className={`px-2 py-0.5 rounded transition-colors ${
                  activeMenu === "file"
                    ? "bg-[rgba(255,255,255,0.12)] text-white"
                    : "hover:bg-[rgba(255,255,255,0.06)] hover:text-slate-200"
                }`}
              >
                File
              </button>
              <AnimatePresence>
                {activeMenu === "file" && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.167, ease: [0, 0, 0, 1] }}
                    className="absolute left-0 mt-2 w-48 p-1 rounded-lg border border-[rgba(255,255,255,0.0837)] bg-[rgba(44,44,44,0.92)] shadow-2xl backdrop-blur-2xl text-xs space-y-0.5"
                  >
                    <button
                      onClick={handleDownloadResume}
                      className="w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-[rgba(255,255,255,0.08)] hover:text-white transition-colors cursor-default"
                    >
                      <FileText size={12} className="text-slate-400" />
                      <span>Open Resume ↗</span>
                    </button>
                    <button
                      onClick={handleCloseActiveWindow}
                      className="w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-[rgba(255,255,255,0.08)] hover:text-white transition-colors text-red-400 hover:text-red-300 cursor-default"
                    >
                      <span className="text-[10px]">✕</span>
                      <span>Close Window</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* View Menu */}
            <div className="relative">
              <button
                onClick={() => handleMenuClick("view")}
                className={`px-2 py-0.5 rounded transition-colors ${
                  activeMenu === "view"
                    ? "bg-[rgba(255,255,255,0.12)] text-white"
                    : "hover:bg-[rgba(255,255,255,0.06)] hover:text-slate-200"
                }`}
              >
                View
              </button>
              <AnimatePresence>
                {activeMenu === "view" && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.167, ease: [0, 0, 0, 1] }}
                    className="absolute left-0 mt-2 w-52 p-1.5 rounded-lg border border-[rgba(255,255,255,0.0837)] bg-[rgba(44,44,44,0.92)] shadow-2xl backdrop-blur-2xl text-xs space-y-1"
                  >
                    <button
                      onClick={() => {
                        toggle();
                        setActiveMenu(null);
                      }}
                      className="w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-[rgba(255,255,255,0.08)] hover:text-white transition-colors cursor-default"
                    >
                      {isDark ? <Sun size={12} className="text-slate-400" /> : <Moon size={12} className="text-slate-400" />}
                      <span>Toggle Theme</span>
                    </button>
                    <button
                      onClick={() => {
                        cycleWallpaper();
                        setActiveMenu(null);
                      }}
                      className="w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-[rgba(255,255,255,0.08)] hover:text-white transition-colors cursor-default"
                    >
                      <Monitor size={12} className="text-slate-400" />
                      <span>Change Wallpaper</span>
                    </button>

                    <div className="h-[1px] bg-[rgba(255,255,255,0.08)] my-1" />
                    
                    {/* Accent Picker Title */}
                    <div className="px-2.5 py-0.5 text-[9px] uppercase tracking-widest text-slate-500 font-mono">
                      Accent Color
                    </div>

                    {/* Accent Colors list */}
                    {accentOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setAccentColor(opt.id);
                          addToast(`Accent color changed to ${opt.label}`, "🎨");
                          setActiveMenu(null);
                        }}
                        className={`w-full text-left flex items-center justify-between px-2.5 py-1 rounded hover:bg-[rgba(255,255,255,0.08)] hover:text-white transition-colors cursor-default ${
                          accentColor === opt.id ? "text-sky-400 bg-[rgba(96,205,255,0.06)]" : ""
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: opt.color }}
                          />
                          <span>{opt.label}</span>
                        </div>
                        {accentColor === opt.id && <span className="text-[10px]">✓</span>}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Connect Menu */}
            <div className="relative">
              <button
                onClick={() => handleMenuClick("connect")}
                className={`px-2 py-0.5 rounded transition-colors ${
                  activeMenu === "connect"
                    ? "bg-[rgba(255,255,255,0.12)] text-white"
                    : "hover:bg-[rgba(255,255,255,0.06)] hover:text-slate-200"
                }`}
              >
                Connect
              </button>
              <AnimatePresence>
                {activeMenu === "connect" && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.167, ease: [0, 0, 0, 1] }}
                    className="absolute left-0 mt-2 w-44 p-1 rounded-lg border border-[rgba(255,255,255,0.0837)] bg-[rgba(44,44,44,0.92)] shadow-2xl backdrop-blur-2xl text-xs space-y-0.5"
                  >
                    <a
                      href={OS_SOCIALS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setActiveMenu(null)}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-[rgba(255,255,255,0.08)] hover:text-white transition-colors text-slate-300"
                    >
                      <Share2 size={12} className="text-slate-400" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={OS_SOCIALS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setActiveMenu(null)}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-[rgba(255,255,255,0.08)] hover:text-white transition-colors text-slate-300"
                    >
                      <Compass size={12} className="text-slate-400" />
                      <span>LinkedIn</span>
                    </a>
                    <button
                      onClick={() => {
                        openWindow("os-contact");
                        setActiveMenu(null);
                      }}
                      className="w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-[rgba(255,255,255,0.08)] hover:text-white transition-colors cursor-default"
                    >
                      <span className="text-[10px]">✉</span>
                      <span>Send Message</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Side: Battery, Wifi, Theme, Clock */}
        <div className="flex items-center gap-2.5">
          {/* Theme Quick Toggle */}
          <button
            onClick={toggle}
            className="p-0.5 rounded hover:bg-[rgba(255,255,255,0.06)] hover:text-slate-200 transition-colors cursor-default"
            title="Toggle Theme"
          >
            {isDark ? <Sun size={12} /> : <Moon size={12} />}
          </button>

          {/* Wifi status (mock) */}
          <div className="flex items-center text-slate-400" title="Connected to Network">
            <Wifi size={12} className="text-sky-400" />
          </div>

          {/* Battery Status (mock) */}
          <div className="flex items-center gap-1 text-slate-400" title="Battery: 100% Charged">
            <Battery size={12} className="text-emerald-400" />
            <span className="text-[9px] font-mono leading-none">100%</span>
          </div>

          {/* Vertical divider */}
          <div className="w-[1px] h-2.5 bg-[rgba(255,255,255,0.15)]" />

          {/* Clock */}
          <span className="font-mono tracking-wide tabular-nums text-slate-200 text-[11px]">
            {clock}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Win12Topbar;
