import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Wifi,
  WifiOff,
  Music,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  SunDim,
  Settings,
  Monitor,
  Battery,
  Zap,
  Eye,
} from "lucide-react";
import { useWindowManager } from "./WindowManagerContext";
import { useTheme } from "../contexts/ThemeContext";

export function QuickSettingsPanel() {
  const {
    isQuickSettingsOpen,
    closeQuickSettingsOpen,
    cycleWallpaper,
    accentColor,
    setAccentColor,
    addToast,
    audioVolume,
    setAudioVolume,
    audioMuted,
    setAudioMuted,
    audioPlaying,
    setAudioPlaying,
  } = useWindowManager();

  const { isDark, toggle } = useTheme();
  
  // Quick Settings State
  const [wifiConnected, setWifiConnected] = useState(true);
  const [brightness, setBrightness] = useState(75);

  const [nightLight, setNightLight] = useState(() => {
    return localStorage.getItem("win12-nightlight") === "true";
  });
  const [batterySaver, setBatterySaver] = useState(() => {
    return localStorage.getItem("win12-batterysaver") === "true";
  });

  const panelRef = useRef<HTMLDivElement>(null);

  const handleNightLightToggle = () => {
    const next = !nightLight;
    setNightLight(next);
    addToast(next ? "Night Light enabled" : "Night Light disabled", "🌙");
  };

  const handleBatterySaverToggle = () => {
    const next = !batterySaver;
    setBatterySaver(next);
    addToast(
      next ? "Battery Saver enabled" : "Battery Saver disabled",
      "🔋"
    );
    if (next) {
      setBrightness(55);
      if (!isDark) {
        toggle();
        addToast("Switched to Dark Mode (Battery Saver)", "🌓");
      }
    }
  };

  useEffect(() => {
    localStorage.setItem("win12-nightlight", String(nightLight));
    if (nightLight) {
      document.body.classList.add("night-light-active");
    } else {
      document.body.classList.remove("night-light-active");
    }
  }, [nightLight]);

  useEffect(() => {
    localStorage.setItem("win12-batterysaver", String(batterySaver));
    if (batterySaver) {
      document.documentElement.classList.add("battery-saver-active");
    } else {
      document.documentElement.classList.remove("battery-saver-active");
    }
  }, [batterySaver]);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close Quick Settings on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        // Only close if we didn't click the taskbar trigger
        const target = e.target as HTMLElement;
        if (!target.closest("#tray-quick-settings-trigger")) {
          closeQuickSettingsOpen();
        }
      }
    };
    if (isQuickSettingsOpen) {
      window.addEventListener("mousedown", handleOutsideClick);
    }
    return () => window.removeEventListener("mousedown", handleOutsideClick);
  }, [isQuickSettingsOpen]);

  // Sync brightness slider with a CSS custom property on the desktop background
  useEffect(() => {
    const bg = document.querySelector(".os-wallpaper-container") as HTMLElement;
    if (bg) {
      bg.style.filter = `brightness(${brightness}%)`;
    }
  }, [brightness]);

  const handleWifiToggle = () => {
    setWifiConnected(!wifiConnected);
    addToast(
      wifiConnected ? "Disconnected from Wi-Fi" : "Connected to Wi-Fi (Antigravity-Net)",
      "📶"
    );
  };

  const handleMusicToggle = () => {
    setAudioPlaying(!audioPlaying);
    addToast(
      audioPlaying ? "Background music paused" : "Background music playing 🎵",
      "🎵"
    );
  };

  const accentOptions: { id: typeof accentColor; label: string; color: string }[] = [
    { id: "blue", label: "Blue", color: "#60CDFF" },
    { id: "purple", label: "Purple", color: "#B4009E" },
    { id: "teal", label: "Teal", color: "#2DD4C4" },
    { id: "rose", label: "Rose", color: "#FF7886" },
    { id: "orange", label: "Orange", color: "#F7630C" },
  ];

  const variants = {
    initial: {
      y: 30,
      opacity: 0,
      scale: 0.98,
    },
    animate: {
      y: 0,
      opacity: 1,
      scale: 1,
    },
    exit: {
      y: 30,
      opacity: 0,
      scale: 0.98,
    },
  };

  return (
    <motion.div
      ref={panelRef}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25, ease: [0.1, 0.9, 0.2, 1] }}
      onClick={(e) => e.stopPropagation()}
      className={`fixed right-4 z-[110] w-[340px] rounded-3xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-3xl shadow-[0_24px_60px_rgba(0,0,0,0.38)] p-5 text-[var(--color-text-primary)] select-none ${
        isMobile ? "bottom-20" : "bottom-[84px]"
      }`}
    >
      {/* Toggles Grid (Pill style) */}
      <div className="grid grid-cols-2 gap-2.5 mb-5">
        {/* Wi-Fi Pill Toggle */}
        <button
          onClick={handleWifiToggle}
          style={wifiConnected ? { backgroundImage: "var(--accent-grad)" } : {}}
          className={`flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-default text-left ${
            wifiConnected
              ? "border-transparent text-white shadow-md shadow-indigo-500/10"
              : "bg-[rgba(255,255,255,0.03)] border-[var(--color-stroke)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.06)]"
          }`}
        >
          <div className="p-1 rounded-full bg-white/10">
            {wifiConnected ? <Wifi size={14} /> : <WifiOff size={14} />}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold leading-none">Wi-Fi</span>
            <span className="text-[9px] opacity-75 mt-0.5 truncate">
              {wifiConnected ? "Antigravity" : "Off"}
            </span>
          </div>
        </button>

        {/* Music Pill Toggle */}
        <button
          onClick={handleMusicToggle}
          style={audioPlaying ? { backgroundImage: "var(--accent-grad)" } : {}}
          className={`flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-default text-left ${
            audioPlaying
              ? "border-transparent text-white shadow-md shadow-indigo-500/10"
              : "bg-[rgba(255,255,255,0.03)] border-[var(--color-stroke)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.06)]"
          }`}
        >
          <div className="p-1 rounded-full bg-white/10">
            <Music size={14} />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold leading-none">Music</span>
            <span className="text-[9px] opacity-75 mt-0.5 truncate">
              {audioPlaying ? "Playing" : "Paused"}
            </span>
          </div>
        </button>

        {/* Night Light Pill Toggle */}
        <button
          onClick={handleNightLightToggle}
          style={nightLight ? { backgroundImage: "var(--accent-grad)" } : {}}
          className={`flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-default text-left ${
            nightLight
              ? "border-transparent text-white shadow-md shadow-indigo-500/10"
              : "bg-[rgba(255,255,255,0.03)] border-[var(--color-stroke)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.06)]"
          }`}
        >
          <div className="p-1 rounded-full bg-white/10">
            <Eye size={14} />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold leading-none">Night Light</span>
            <span className="text-[9px] opacity-75 mt-0.5 truncate">
              {nightLight ? "Active" : "Off"}
            </span>
          </div>
        </button>

        {/* Battery Saver Pill Toggle */}
        <button
          onClick={handleBatterySaverToggle}
          style={batterySaver ? { backgroundImage: "var(--accent-grad)" } : {}}
          className={`flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-default text-left ${
            batterySaver
              ? "border-transparent text-white shadow-md shadow-indigo-500/10"
              : "bg-[rgba(255,255,255,0.03)] border-[var(--color-stroke)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.06)]"
          }`}
        >
          <div className="p-1 rounded-full bg-white/10">
            <Zap size={14} />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold leading-none">Battery Saver</span>
            <span className="text-[9px] opacity-75 mt-0.5 truncate">
              {batterySaver ? "On" : "Off"}
            </span>
          </div>
        </button>

        {/* Wallpaper Presets Switcher Capsule */}
        <button
          onClick={cycleWallpaper}
          className="col-span-2 flex items-center justify-between p-3 rounded-2xl border border-[var(--color-stroke)] bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.06)] transition-all cursor-default"
        >
          <div className="flex items-center gap-2.5 text-[10px] font-bold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
            <Monitor size={14} />
            <span>Cycle Wallpaper Theme</span>
          </div>
          <span className="text-[9px] font-mono text-[var(--color-text-disabled)] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
            Theme presets
          </span>
        </button>
      </div>

      {/* Accent Color Selection (Glass Pills) */}
      <div className="mb-5">
        <h4 className="text-[9px] font-bold tracking-wider uppercase text-[var(--color-text-secondary)] mb-2 px-1">
          Accent Color
        </h4>
        <div className="flex items-center justify-between p-2 rounded-2xl border border-[var(--color-stroke)] bg-[rgba(255,255,255,0.02)]">
          {accentOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => {
                setAccentColor(opt.id);
                addToast(`Accent color changed to ${opt.label}`, "🎨");
              }}
              style={{ backgroundColor: opt.color }}
              className={`w-6 h-6 rounded-full relative transition-all duration-200 cursor-default focus:outline-none ${
                accentColor === opt.id
                  ? "ring-2 ring-white scale-110 shadow-md shadow-black/30"
                  : "hover:scale-105 opacity-70 hover:opacity-100"
              }`}
              title={opt.label}
            >
              {accentColor === opt.id && (
                <span className="absolute inset-0 flex items-center justify-center text-[9px] text-black font-bold">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-3.5 mb-5">
        {/* Brightness Slider */}
        <div className="flex items-center gap-3">
          <SunDim size={15} className="text-[var(--color-text-secondary)] shrink-0" />
          <div className="flex-1 flex items-center">
            <input
              type="range"
              min="40"
              max="100"
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="w-full h-1.5 bg-[color-mix(in_srgb,var(--color-text-primary)_12%,transparent)] rounded-lg appearance-none cursor-default accent-[var(--color-accent)] animate-all duration-200"
            />
          </div>
          <span className="text-[9px] font-mono text-[var(--color-text-secondary)] min-w-[24px] text-right">
            {brightness}%
          </span>
        </div>

        {/* Volume Slider */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAudioMuted(!audioMuted)}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-default shrink-0"
          >
            {audioMuted || audioVolume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <div className="flex-1 flex items-center">
            <input
              type="range"
              min="0"
              max="100"
              value={audioMuted ? 0 : audioVolume}
              onChange={(e) => {
                setAudioVolume(Number(e.target.value));
                if (audioMuted) setAudioMuted(false);
              }}
              className="w-full h-1.5 bg-[color-mix(in_srgb,var(--color-text-primary)_12%,transparent)] rounded-lg appearance-none cursor-default accent-[var(--color-accent)] animate-all duration-200"
            />
          </div>
          <span className="text-[9px] font-mono text-[var(--color-text-secondary)] min-w-[24px] text-right">
            {audioMuted ? 0 : audioVolume}%
          </span>
        </div>
      </div>

      {/* Theme row at bottom with Dark/Light segmented switch buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-[var(--color-stroke)]">
        {/* Segmented Switch for Theme */}
        <div className="flex items-center p-0.5 rounded-full bg-[rgba(0,0,0,0.15)] border border-[var(--color-stroke)]">
          <button
            onClick={() => {
              if (isDark) {
                toggle();
                addToast("Toggled to Light Mode", "🌓");
              }
            }}
            className={`flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-full transition-all cursor-default ${
              !isDark
                ? "bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.1)] shadow-sm text-[var(--color-text-primary)]"
                : "text-[var(--color-text-secondary)] hover:text-white"
            }`}
          >
            <Sun size={11} />
            <span>Light</span>
          </button>
          <button
            onClick={() => {
              if (!isDark) {
                toggle();
                addToast("Toggled to Dark Mode", "🌓");
              }
            }}
            className={`flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-full transition-all cursor-default ${
              isDark
                ? "bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.1)] shadow-sm text-[var(--color-text-primary)]"
                : "text-[var(--color-text-secondary)] hover:text-white"
            }`}
          >
            <Moon size={11} />
            <span>Dark</span>
          </button>
        </div>

        {/* Battery Info (compact/hidden-labels style) */}
        <div className="flex items-center gap-1.5 text-[10px] text-[var(--color-text-secondary)]">
          <Battery size={13} className="text-emerald-400" />
          <span className="font-mono text-[9px]">100%</span>
        </div>

        {/* Settings button */}
        <button
          onClick={() => {
            addToast("Opening system settings...", "⚙️");
            closeQuickSettingsOpen();
          }}
          className="p-1.5 rounded-full hover:bg-[rgba(255,255,255,0.06)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-default"
          title="All Settings"
        >
          <Settings size={13} />
        </button>
      </div>
    </motion.div>
  );
}

export default QuickSettingsPanel;
