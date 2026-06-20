import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  User,
  Cpu,
  Folder,
  Briefcase,
  GraduationCap,
  Mail,
  Search,
  Wifi,
  Volume2,
  Battery,
  Music,
} from "lucide-react";
import { useWindowManager } from "./WindowManagerContext";

const TASKBAR_ITEMS = [
  { id: "os-hero", label: "Home", title: "welcome.exe", icon: Terminal },
  { id: "os-about", label: "About", title: "about.txt", icon: User },
  { id: "os-skills", label: "Skills", title: "skills.sys", icon: Cpu },
  { id: "os-projects", label: "Projects", title: "projects/", icon: Folder },
  { id: "os-experience", label: "Experience", title: "timeline.log", icon: Briefcase },
  { id: "os-education", label: "Education", title: "education.sys", icon: GraduationCap },
  { id: "os-contact", label: "Contact", title: "send_message.cmd", icon: Mail },
];

export function Win12Taskbar() {
  const {
    windows,
    activeWindowId,
    openWindow,
    minimizeWindow,
    focusWindow,
    toggleStartOpen,
    toggleQuickSettingsOpen,
    toggleNotificationOpen,
    audioPlaying,
    setAudioPlaying,
  } = useWindowManager();

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [timeStr, setTimeStr] = useState("");
  const [dateStr, setDateStr] = useState("");

  // Live Clock & Date Update
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTimeStr(
        d.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
      setDateStr(
        d.toLocaleDateString("en-US", {
          month: "2-digit",
          day: "2-digit",
          year: "numeric",
        })
      );
    };

    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  // Handle responsive check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleIconClick = (id: string) => {
    if (isMobile) {
      const el = document.getElementById(`${id}-mobile`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    const win = windows.find((w) => w.id === id);
    if (!win) return;

    if (!win.isOpen) {
      openWindow(id);
    } else if (win.isMinimized) {
      focusWindow(id);
    } else if (activeWindowId === id) {
      minimizeWindow(id);
    } else {
      focusWindow(id);
    }
  };

  const getScale = (index: number) => {
    if (isMobile) return 1;
    if (hoveredIndex === null) return 1;
    const distance = Math.abs(index - hoveredIndex);
    if (distance === 0) return 1.15;
    if (distance === 1) return 1.06;
    return 1;
  };

  const togglePlayMusic = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAudioPlaying(!audioPlaying);
  };

  return (
    <motion.div
      initial={{ y: 80, x: "-50%", opacity: 0 }}
      animate={{ y: 0, x: "-50%", opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.1, 0.9, 0.2, 1] }}
      onClick={(e) => e.stopPropagation()}
      className={`fixed bottom-3.5 left-1/2 z-[120] h-14 max-w-[95vw] px-4 rounded-full border border-[var(--color-stroke)] bg-[var(--color-taskbar-bg)] backdrop-blur-3xl shadow-[0_12px_40px_rgba(0,0,0,0.3)] flex items-center justify-between select-none ${
        isMobile ? "w-[92%] gap-2 justify-center" : "w-[820px] gap-4"
      }`}
    >
      {/* LEFT SECTION: Start + Search + Media Strip */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Windows 12 (4-square) Start Button */}
        <button
          onClick={toggleStartOpen}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[rgba(255,255,255,0.08)] active:scale-90 transition-all cursor-default text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
          title="Start"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <rect x="2" y="2" width="9" height="9" />
            <rect x="13" y="2" width="9" height="9" />
            <rect x="2" y="13" width="9" height="9" />
            <rect x="13" y="13" width="9" height="9" />
          </svg>
        </button>

        {/* Windows 12 Search Button */}
        {!isMobile && (
          <button
            onClick={toggleStartOpen}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[rgba(255,255,255,0.08)] active:scale-90 transition-all cursor-default text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            title="Search"
          >
            <Search size={18} />
          </button>
        )}

        {/* Media Strip (Desktop only) */}
        {!isMobile && (
          <>
            <div className="h-6 w-[1px] bg-[var(--color-stroke)] mx-1 opacity-50" />
            <div
              onClick={togglePlayMusic}
              className={`h-9 px-3 rounded-full flex items-center gap-2 border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.08)] active:scale-98 transition-all cursor-default max-w-[160px] truncate text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]`}
              title={audioPlaying ? "Click to Pause Music" : "Click to Play Music"}
            >
              {audioPlaying ? (
                <div className="flex gap-[2px] items-end h-3 w-3">
                  <span className="w-[2px] bg-[var(--color-accent)] animate-[pulse_1s_infinite] h-full" />
                  <span className="w-[2px] bg-[var(--color-accent)] animate-[pulse_1.2s_infinite] h-2/3" />
                  <span className="w-[2px] bg-[var(--color-accent)] animate-[pulse_0.8s_infinite] h-5/6" />
                </div>
              ) : (
                <Music size={12} className="text-slate-400" />
              )}
              <span className="text-[10px] font-sans font-medium tracking-wide truncate">
                {audioPlaying ? "SoundHelix Song 8" : "Paused"}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Divider */}
      <div className="h-6 w-[1px] bg-[var(--color-stroke)] opacity-50 shrink-0" />

      {/* CENTER SECTION: Pinned App Icons */}
      <div className="flex items-center gap-1.5 overflow-hidden shrink-0">
        {TASKBAR_ITEMS.map((item, idx) => {
          const win = windows.find((w) => w.id === item.id);
          const isOpen = win?.isOpen || false;
          const isMinimized = win?.isMinimized || false;
          const isActive = activeWindowId === item.id && isOpen && !isMinimized;

          const IconComponent = item.icon;

          return (
            <div
              key={item.id}
              className="flex flex-col items-center justify-center relative h-12 w-10 shrink-0"
              onMouseEnter={() => !isMobile && setHoveredIndex(idx)}
              onMouseLeave={() => !isMobile && setHoveredIndex(null)}
            >
              {/* Tooltip */}
              {!isMobile && hoveredIndex === idx && (
                <div className="absolute bottom-16 bg-[var(--color-layer-3)] border border-[var(--color-stroke)] text-[var(--color-text-primary)] text-[10px] font-sans font-medium px-2.5 py-1 rounded-lg shadow-xl pointer-events-none whitespace-nowrap z-[130]">
                  {item.title}
                </div>
              )}

              {/* App Icon */}
              <motion.button
                onClick={() => handleIconClick(item.id)}
                animate={{
                  scale: getScale(idx),
                }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className={`rounded-full flex items-center justify-center cursor-default relative transition-all duration-200 ${
                  isMobile
                    ? "w-9 h-9 text-[var(--color-text-secondary)] active:scale-90"
                    : isOpen && !isMinimized
                    ? "w-10 h-10 text-[var(--color-text-primary)] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.06)]"
                    : "w-10 h-10 text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.06)] hover:text-[var(--color-text-primary)]"
                }`}
                style={
                  isActive && !isMobile
                    ? {
                        borderColor: "rgba(255, 255, 255, 0.1)",
                        backgroundColor: "rgba(255, 255, 255, 0.12)",
                      }
                    : undefined
                }
              >
                <IconComponent size={isMobile ? 18 : 20} />
              </motion.button>

              {/* Status Indicator Underline Dot */}
              {!isMobile && isOpen && (
                <span
                  className="absolute bottom-0.5 left-1/2 -translate-x-1/2 rounded-full transition-all duration-300"
                  style={{
                    height: "4px",
                    width: isActive ? "12px" : "4px",
                    backgroundColor: isActive ? "var(--color-accent)" : "var(--color-text-secondary)",
                    opacity: isMinimized ? 0.4 : 1,
                    boxShadow: isActive ? "0 0 8px var(--color-accent)" : undefined,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Tray Section (Desktop only) */}
      {!isMobile && (
        <>
          <div className="h-6 w-[1px] bg-[var(--color-stroke)] opacity-50 shrink-0" />
          <div className="flex items-center gap-2 shrink-0">
            {/* System Status Toggles */}
            <button
              id="tray-quick-settings-trigger"
              onClick={toggleQuickSettingsOpen}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-transparent hover:border-[var(--color-stroke)] hover:bg-[rgba(255,255,255,0.06)] active:scale-95 transition-all cursor-default text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] font-medium text-xs"
              title="Quick Settings"
            >
              <Wifi size={14} className="text-sky-400" />
              <Volume2 size={14} />
              <Battery size={14} className="text-emerald-400" />
            </button>

            {/* Vertical Divider */}
            <div className="h-6 w-[1px] bg-[var(--color-stroke)] opacity-50" />

            {/* Clock & Calendar stacked */}
            <button
              onClick={toggleNotificationOpen}
              className="flex flex-col items-center justify-center hover:bg-[rgba(255,255,255,0.06)] px-3 py-1 rounded-full transition-all cursor-default text-center leading-tight text-[10px] font-sans font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              title="Clock & Calendar"
            >
              <span className="font-semibold">{timeStr}</span>
              <span className="text-[9px] opacity-70 mt-0.5">{dateStr}</span>
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
}

export default Win12Taskbar;
