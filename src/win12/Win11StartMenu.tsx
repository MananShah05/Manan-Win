import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  User,
  Cpu,
  Folder,
  Briefcase,
  GraduationCap,
  Mail,
  Search,
  Settings,
  Power,
  FileText,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import { useWindowManager } from "./WindowManagerContext";
import { useTheme } from "../contexts/ThemeContext";
import { OS_SOCIALS } from "./win12Data";

const PINNED_APPS = [
  { id: "os-hero", label: "Home", icon: Terminal, color: "text-sky-400 bg-sky-500/10 hover:bg-sky-500/20" },
  { id: "os-about", label: "About", icon: User, color: "text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20" },
  { id: "os-skills", label: "Skills", icon: Cpu, color: "text-purple-400 bg-purple-500/10 hover:bg-purple-500/20" },
  { id: "os-projects", label: "Projects", icon: Folder, color: "text-amber-400 bg-amber-500/10 hover:bg-amber-500/20" },
  { id: "os-experience", label: "Experience", icon: Briefcase, color: "text-rose-400 bg-rose-500/10 hover:bg-rose-500/20" },
  { id: "os-education", label: "Education", icon: GraduationCap, color: "text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20" },
  { id: "os-contact", label: "Contact", icon: Mail, color: "text-teal-400 bg-teal-500/10 hover:bg-teal-500/20" },
];

const ALL_APPS_LIST = [
  { letter: "A", items: [{ id: "os-about", label: "About Me", desc: "Bio, facts & background", icon: User, color: "text-emerald-400 bg-emerald-500/10" }] },
  { letter: "C", items: [{ id: "os-contact", label: "Contact", desc: "Send a terminal message", icon: Mail, color: "text-teal-400 bg-teal-500/10" }] },
  { letter: "E", items: [
    { id: "os-education", label: "Education", desc: "Qualifications & learning", icon: GraduationCap, color: "text-indigo-400 bg-indigo-500/10" },
    { id: "os-experience", label: "Experience", desc: "Employment & timeline", icon: Briefcase, color: "text-rose-400 bg-rose-500/10" }
  ] },
  { letter: "H", items: [{ id: "os-hero", label: "Home / Welcome", desc: "Main system interface", icon: Terminal, color: "text-sky-400 bg-sky-500/10" }] },
  { letter: "P", items: [{ id: "os-projects", label: "Projects Explorer", desc: "Interactive builds catalog", icon: Folder, color: "text-amber-400 bg-amber-500/10" }] },
  { letter: "S", items: [{ id: "os-skills", label: "Skills", desc: "Tech stacks & systems", icon: Cpu, color: "text-purple-400 bg-purple-500/10" }] }
];

export function Win11StartMenu() {
  const {
    isStartOpen,
    closeStartOpen,
    openWindow,
    restartOS,
    addToast,
    showAllApps,
    setShowAllApps,
  } = useWindowManager();
  
  const { isDark, toggle } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [showPowerMenu, setShowPowerMenu] = useState(false);
  const powerMenuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Focus search input when menu opens
  useEffect(() => {
    if (isStartOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setSearchQuery("");
      setShowPowerMenu(false);
    }
  }, [isStartOpen]);

  // Close power menu on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (powerMenuRef.current && !powerMenuRef.current.contains(e.target as Node)) {
        setShowPowerMenu(false);
      }
    };
    if (showPowerMenu) {
      window.addEventListener("mousedown", handleOutsideClick);
    }
    return () => window.removeEventListener("mousedown", handleOutsideClick);
  }, [showPowerMenu]);

  const filteredPinnedApps = PINNED_APPS.filter((app) =>
    app.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAppClick = (id: string) => {
    openWindow(id);
    closeStartOpen();
  };

  const handleExternalLink = (name: string, url: string) => {
    addToast(`Opening ${name}...`, "📄");
    window.open(url, "_blank");
    closeStartOpen();
  };

  const variants = {
    initial: {
      y: 30,
      x: "-50%",
      opacity: 0,
      scale: 0.98,
    },
    animate: {
      y: 0,
      x: "-50%",
      opacity: 1,
      scale: 1,
    },
    exit: {
      y: 30,
      x: "-50%",
      opacity: 0,
      scale: 0.98,
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ left: "50%" }}
      transition={{ duration: 0.25, ease: [0.1, 0.9, 0.2, 1] }}
      onClick={(e) => e.stopPropagation()}
      className={`fixed z-[110] max-w-[95vw] rounded-3xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-3xl shadow-[0_24px_60px_rgba(0,0,0,0.38)] flex flex-col overflow-hidden text-[var(--color-text-primary)] select-none ${
        isMobile
          ? "bottom-20 w-[440px] h-[640px]"
          : "bottom-[84px] w-[820px] h-[580px]"
      }`}
    >
      {/* Top Search Bar (Nova Copilot AI Styled) */}
      <div className="p-6 pb-4">
        <div className="relative flex items-center w-full h-11 rounded-full border border-[var(--color-stroke)] bg-[rgba(0,0,0,0.2)] focus-within:border-[var(--color-accent)] focus-within:bg-[rgba(0,0,0,0.3)] transition-all px-4 gap-2">
          {/* Sparkles AI Icon */}
          <div className="text-[var(--color-accent)]">
            <Sparkles size={16} className="animate-[pulse_2s_infinite]" />
          </div>
          <input
            ref={inputRef}
            type="text"
            placeholder="Ask Nova or search..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value !== "") {
                setShowAllApps(false); // Switch to filter view if typing
              }
            }}
            className="w-full h-full bg-transparent border-none outline-none text-xs font-medium text-[var(--color-text-primary)] placeholder-[var(--color-text-disabled)]"
          />
          <Search size={14} className="text-[var(--color-text-secondary)]" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 px-6 overflow-y-auto scrollbar-none pb-4">
        {showAllApps ? (
          /* ALL APPS ALPHABETICAL VIEW */
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={() => setShowAllApps(false)}
                className="flex items-center gap-1 text-[10px] font-sans font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] bg-[rgba(255,255,255,0.04)] border border-[var(--color-stroke)] px-2.5 py-1 rounded-full transition-all cursor-default"
              >
                <ChevronLeft size={10} /> Back
              </button>
              <span className="text-[10px] font-bold tracking-wider uppercase text-[var(--color-text-secondary)]">All Apps</span>
            </div>

            <div className="space-y-3 pr-1">
              {ALL_APPS_LIST.map((group) => (
                <div key={group.letter} className="flex gap-3">
                  {/* Category Letter */}
                  <div className="w-7 h-7 rounded-lg bg-[rgba(255,255,255,0.04)] border border-[var(--color-stroke)] flex items-center justify-center text-[10px] font-bold font-mono text-[var(--color-text-secondary)] select-none">
                    {group.letter}
                  </div>
                  {/* Category Items */}
                  <div className="flex-1 space-y-1">
                    {group.items.map((app) => {
                      const Icon = app.icon;
                      return (
                        <button
                          key={app.id}
                          onClick={() => handleAppClick(app.id)}
                          className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-[rgba(255,255,255,0.05)] border border-transparent hover:border-[var(--color-stroke)] transition-all text-left cursor-default group"
                        >
                          <div className={`p-1.5 rounded-lg ${app.color} transition-transform group-hover:scale-105`}>
                            <Icon size={14} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-bold leading-none">{app.label}</p>
                            <p className="text-[9px] text-[var(--color-text-secondary)] mt-0.5">{app.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* REGULAR PINNED & RECOMMENDED VIEW */
          <div className="space-y-5">
            {/* Pinned Section */}
            <div>
              <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="text-[10px] font-bold tracking-wider uppercase text-[var(--color-text-secondary)]">
                  Pinned Apps
                </h3>
                <button
                  onClick={() => setShowAllApps(true)}
                  className="text-[9px] font-semibold flex items-center gap-1 px-2.5 py-1 rounded-full bg-[rgba(255,255,255,0.04)] border border-[var(--color-stroke)] hover:bg-[rgba(255,255,255,0.08)] transition-all cursor-default text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  All apps <ChevronRight size={8} />
                </button>
              </div>

              {filteredPinnedApps.length === 0 ? (
                <div className="text-center py-8 text-xs text-[var(--color-text-secondary)] font-mono">
                  No apps match "{searchQuery}"
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2.5">
                  {filteredPinnedApps.map((app) => {
                    const Icon = app.icon;
                    return (
                      <button
                        key={app.id}
                        onClick={() => handleAppClick(app.id)}
                        className="flex flex-col items-center gap-1.5 p-2 rounded-2xl hover:bg-[rgba(255,255,255,0.05)] border border-transparent hover:border-[var(--color-stroke)] transition-all cursor-default group"
                      >
                        <div className={`p-3 rounded-2xl ${app.color} transition-transform group-hover:scale-105 shadow-sm`}>
                          <Icon size={18} />
                        </div>
                        <span className="text-[10px] font-sans font-medium text-center truncate w-full">
                          {app.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Recommended Section */}
            <div>
              <h3 className="text-[10px] font-bold tracking-wider uppercase text-[var(--color-text-secondary)] mb-3 px-1">
                Recommended
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => handleExternalLink("Resume", OS_SOCIALS.resume)}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[var(--color-stroke)] hover:bg-[rgba(255,255,255,0.05)] transition-all text-left cursor-default group"
                >
                  <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
                    <FileText size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold truncate group-hover:text-[var(--color-accent)] transition-colors">Resume.pdf</p>
                    <p className="text-[9px] text-[var(--color-text-secondary)]">Quick download / View resume</p>
                  </div>
                  <ExternalLink size={10} className="text-[var(--color-text-disabled)]" />
                </button>

                <button
                  onClick={() => handleExternalLink("GitHub Portfolio", OS_SOCIALS.github)}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[var(--color-stroke)] hover:bg-[rgba(255,255,255,0.05)] transition-all text-left cursor-default group"
                >
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Terminal size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold truncate group-hover:text-[var(--color-accent)] transition-colors">GitHub Codebase</p>
                    <p className="text-[9px] text-[var(--color-text-secondary)]">View portfolio repository</p>
                  </div>
                  <ExternalLink size={10} className="text-[var(--color-text-disabled)]" />
                </button>

                <button
                  onClick={() => handleAppClick("os-projects")}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[var(--color-stroke)] hover:bg-[rgba(255,255,255,0.05)] transition-all text-left cursor-default group"
                >
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                    <Folder size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold truncate group-hover:text-[var(--color-accent)] transition-colors">Featured Projects</p>
                    <p className="text-[9px] text-[var(--color-text-secondary)]">Interactive portfolio catalog</p>
                  </div>
                  <ChevronRight size={10} className="text-[var(--color-text-disabled)]" />
                </button>

                <button
                  onClick={() => handleAppClick("os-contact")}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[var(--color-stroke)] hover:bg-[rgba(255,255,255,0.05)] transition-all text-left cursor-default group"
                >
                  <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
                    <Mail size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold truncate group-hover:text-[var(--color-accent)] transition-colors">Contact Form</p>
                    <p className="text-[9px] text-[var(--color-text-secondary)]">Send a message to Manan</p>
                  </div>
                  <ChevronRight size={10} className="text-[var(--color-text-disabled)]" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Start Menu Footer */}
      <div className="h-16 border-t border-[var(--color-stroke)] bg-[rgba(0,0,0,0.12)] flex items-center justify-between px-6 relative shrink-0">
        {/* User Profile */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0FB5AC] to-[#2DD4C4] border border-[rgba(255,255,255,0.15)] flex items-center justify-center text-xs font-bold text-white font-serif shadow-md">
            MS
          </div>
          <div className="text-left leading-tight">
            <p className="text-xs font-bold">Manan Shah</p>
            <p className="text-[9px] text-[var(--color-text-secondary)] mt-0.5">Software Engineer</p>
          </div>
        </div>

        {/* Settings & Power Button */}
        <div className="flex items-center gap-1 relative">
          <button
            onClick={() => handleAppClick("os-skills")}
            className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.06)] transition-all cursor-default text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            title="System Settings"
          >
            <Settings size={15} />
          </button>
          <button
            onClick={() => setShowPowerMenu(!showPowerMenu)}
            className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.06)] transition-all cursor-default text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            title="Power"
          >
            <Power size={15} />
          </button>

          {/* Power Options Dropdown */}
          <AnimatePresence>
            {showPowerMenu && (
              <motion.div
                ref={powerMenuRef}
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.12 }}
                className="absolute right-0 bottom-12 w-40 p-1.5 rounded-2xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] shadow-2xl backdrop-blur-3xl text-xs space-y-1 z-50 text-left"
              >
                <button
                  onClick={() => {
                    restartOS();
                  }}
                  className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[rgba(255,255,255,0.06)] hover:text-white transition-colors cursor-default"
                >
                  <Power size={12} className="text-sky-400" />
                  <span>Restart OS</span>
                </button>
                <button
                  onClick={() => {
                    toggle();
                    setShowPowerMenu(false);
                    addToast(`Theme toggled to ${isDark ? "Light" : "Dark"} Mode`, "🌓");
                  }}
                  className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[rgba(255,255,255,0.06)] hover:text-white transition-colors cursor-default"
                >
                  <span className="text-[12px]">🌓</span>
                  <span>Toggle Theme</span>
                </button>
                <button
                  onClick={() => {
                    closeStartOpen();
                    addToast("OS is now in Sleep Mode. Click any key to wake.", "🌙");
                  }}
                  className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[rgba(255,255,255,0.06)] hover:text-white transition-colors cursor-default text-amber-300 hover:text-amber-200"
                >
                  <span className="text-[12px]">🌙</span>
                  <span>Sleep</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default Win11StartMenu;
