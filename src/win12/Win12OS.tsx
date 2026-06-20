import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { User, Cpu, Folder, Briefcase, GraduationCap, Mail, Sun, Moon } from "lucide-react";
import { WindowManagerProvider, useWindowManager } from "./WindowManagerContext";
import { Win12Background } from "./Win12Background";
import { Win12Taskbar } from "./Win12Taskbar";
import { Win11StartMenu } from "./Win11StartMenu";
import { QuickSettingsPanel } from "./QuickSettingsPanel";
import { Win11NotificationPanel } from "./Win11NotificationPanel";
import { Win12Hero, WelcomeWindowContent } from "./Win12Hero";
import {
  OsAbout,
  OsSkills,
  OsProjects,
  OsExperience,
  OsEducation,
  OsContact,
} from "./Win12Sections";
import { Win12Window } from "./Win12Window";
import { CustomCursor } from "./CustomCursor";
import { DesktopIcon } from "./DesktopIcon";
import { DesktopWidgets } from "./DesktopWidgets";
import { ContextMenu } from "./ContextMenu";
import { BootScreen } from "./BootScreen";
import { NotificationToasts } from "./NotificationToasts";
import { OS_SOCIALS } from "./win12Data";
import { useTheme } from "../contexts/ThemeContext";

function Win12OSContent() {
  const {
    windows,
    wallpaperPreset,
    snapPreview,
    showContextMenu,
    hideContextMenu,
    booting,
    addToast,
    isStartOpen,
    isQuickSettingsOpen,
    isNotificationOpen,
    closeStartOpen,
    closeQuickSettingsOpen,
    closeNotificationOpen,
    audioPlaying,
    audioVolume,
    audioMuted,
  } = useWindowManager();

  const { isDark, toggle } = useTheme();

  const [isMobile, setIsMobile] = useState(false);
  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);

  // Smooth springs for desktop mouse parallax
  const springConfig = { damping: 30, stiffness: 120, mass: 0.8 };
  const smoothX = useSpring(parallaxX, springConfig);
  const smoothY = useSpring(parallaxY, springConfig);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Sync background music state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = audioMuted ? 0 : audioVolume / 100;

    if (audioPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Autoplay prevented or playback error:", err);
        });
      }
    } else {
      audio.pause();
    }
  }, [audioPlaying, audioVolume, audioMuted]);

  // Handle responsive check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle desktop mouse parallax using MotionValues to avoid React re-renders
  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      // Drift at 0.015x speed
      parallaxX.set(dx * 0.015);
      parallaxY.set(dy * 0.015);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile, parallaxX, parallaxY]);

  const handleDesktopContextMenu = (e: React.MouseEvent) => {
    if (isMobile) return;
    e.preventDefault();
    showContextMenu(e.clientX, e.clientY);
  };

  const handleDesktopClick = () => {
    hideContextMenu();
    closeStartOpen();
    closeQuickSettingsOpen();
    closeNotificationOpen();

    // Autoplay bypass fallback: if music should be playing but is paused/blocked, play it
    if (audioPlaying && audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
    }
  };

  // Parallax container style for motion.div
  const wallpaperStyle = {
    position: "absolute" as const,
    inset: -40, // margin buffer for parallax movement
    zIndex: 1,
    pointerEvents: "none" as const,
    x: smoothX,
    y: smoothY,
  };

  const handleShortcutOpen = (label: string, url: string) => {
    addToast(`Opening ${label}...`, "📄");
    window.open(url, "_blank");
  };

  if (isMobile) {
    return (
      <div className="win12 relative min-h-screen">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <Win12Background preset={wallpaperPreset} />
        </div>
        
        {/* Simple Mobile Header */}
        <div className="fixed top-0 inset-x-0 z-[120] h-12 flex items-center justify-between px-4 bg-[var(--color-taskbar-bg)] border-b border-[var(--color-stroke)] backdrop-blur-md">
          <span className="font-serif italic font-bold text-xs text-[var(--color-text-primary)]">[M] Manan Shah</span>
          <button 
            onClick={toggle} 
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] p-1"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>

        <main className="max-w-[760px] mx-auto px-4 pt-20 pb-24 space-y-8 select-text">
          <div id="os-hero-mobile" className="scroll-mt-20">
            <div className="os-glass p-6 shadow-xl">
              <Win12Hero />
            </div>
          </div>
          <div id="os-about-mobile" className="scroll-mt-20">
            <div className="os-glass p-6 shadow-xl">
              <h2 className="os-display text-xl font-bold mb-6 text-[var(--color-text-primary)] flex items-center gap-2 border-b border-[var(--color-stroke)] pb-3">
                <User size={16} className="text-[var(--color-accent)]" /> about.txt
              </h2>
              <OsAbout />
            </div>
          </div>
          <div id="os-skills-mobile" className="scroll-mt-20">
            <div className="os-glass p-6 shadow-xl">
              <h2 className="os-display text-xl font-bold mb-6 text-[var(--color-text-primary)] flex items-center gap-2 border-b border-[var(--color-stroke)] pb-3">
                <Cpu size={16} className="text-[var(--color-accent)]" /> skills.sys
              </h2>
              <OsSkills />
            </div>
          </div>
          <div id="os-projects-mobile" className="scroll-mt-20">
            <div className="os-glass p-6 shadow-xl">
              <h2 className="os-display text-xl font-bold mb-6 text-[var(--color-text-primary)] flex items-center gap-2 border-b border-[var(--color-stroke)] pb-3">
                <Folder size={16} className="text-[var(--color-accent)]" /> projects/
              </h2>
              <OsProjects />
            </div>
          </div>
          <div id="os-experience-mobile" className="scroll-mt-20">
            <div className="os-glass p-6 shadow-xl">
              <h2 className="os-display text-xl font-bold mb-6 text-[var(--color-text-primary)] flex items-center gap-2 border-b border-[var(--color-stroke)] pb-3">
                <Briefcase size={16} className="text-[var(--color-accent)]" /> timeline.log
              </h2>
              <OsExperience />
            </div>
          </div>
          <div id="os-education-mobile" className="scroll-mt-20">
            <div className="os-glass p-6 shadow-xl">
              <h2 className="os-display text-xl font-bold mb-6 text-[var(--color-text-primary)] flex items-center gap-2 border-b border-[var(--color-stroke)] pb-3">
                <GraduationCap size={16} className="text-[var(--color-accent)]" /> education.sys
              </h2>
              <OsEducation />
            </div>
          </div>
          <div id="os-contact-mobile" className="scroll-mt-20">
            <div className="os-glass p-6 shadow-xl">
              <h2 className="os-display text-xl font-bold mb-6 text-[var(--color-text-primary)] flex items-center gap-2 border-b border-[var(--color-stroke)] pb-3">
                <Mail size={16} className="text-[var(--color-accent)]" /> send_message.cmd
              </h2>
              <OsContact />
            </div>
          </div>
        </main>

        <footer className="py-8 text-center bg-[var(--color-taskbar-bg)] border-t border-[var(--color-stroke)]">
          <p className="os-mono text-[10px] tracking-wider text-[var(--color-text-secondary)]">
            © {new Date().getFullYear()} MANAN SHAH — Fluent OS build · v12.0
          </p>
        </footer>

        <Win12Taskbar />
      </div>
    );
  }

  // Desktop Floating OS Window experience
  return (
    <div
      onContextMenu={handleDesktopContextMenu}
      onClick={handleDesktopClick}
      className="win12 relative w-screen h-screen overflow-hidden select-none"
    >
      {/* OS Boot Screen */}
      <BootScreen />

      {/* Background and Wallpaper container (dimmed by brightness slider) */}
      <div className="os-wallpaper-container absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div style={wallpaperStyle}>
          <Win12Background preset={wallpaperPreset} />
        </motion.div>
      </div>

      {!booting && (
        <>
          {/* Desktop Workspace */}
          <div className="absolute inset-0 pt-6 pb-16 px-6 overflow-hidden z-10">
            {/* Desktop Icons (Shortcuts) */}
            <DesktopIcon
              label="Resume.pdf"
              iconType="pdf"
              x={30}
              y={40}
              onOpen={() => handleShortcutOpen("Resume", OS_SOCIALS.resume)}
            />
            <DesktopIcon
              label="GitHub.lnk"
              iconType="github"
              x={30}
              y={150}
              onOpen={() => handleShortcutOpen("GitHub", OS_SOCIALS.github)}
            />
            <DesktopIcon
              label="LinkedIn.lnk"
              iconType="linkedin"
              x={30}
              y={260}
              onOpen={() => handleShortcutOpen("LinkedIn", OS_SOCIALS.linkedin)}
            />

            {/* Desktop Widgets (behind windows) */}
            <DesktopWidgets />

            {/* Floating Windows Manager */}
            {windows.map((win) => {
              return (
                <Win12Window key={win.id} windowItem={win}>
                  {win.id === "os-hero" && <WelcomeWindowContent />}
                  {win.id === "os-about" && <OsAbout />}
                  {win.id === "os-skills" && <OsSkills />}
                  {win.id === "os-projects" && <OsProjects />}
                  {win.id === "os-experience" && <OsExperience />}
                  {win.id === "os-education" && <OsEducation />}
                  {win.id === "os-contact" && <OsContact />}
                </Win12Window>
              );
            })}

            {/* Snapping Zone Previews */}
            <AnimatePresence>
              {snapPreview !== "none" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 0.18, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute border border-[var(--color-accent)] bg-[color-mix(in_srgb,var(--color-accent)_22%,transparent)] rounded-xl z-40"
                  style={{
                    top: 14,
                    bottom: 84,
                    left: snapPreview === "left" ? 14 : snapPreview === "right" ? "calc(50vw + 6px)" : 14,
                    width:
                      snapPreview === "full" ? "calc(100vw - 28px)" : "calc(50vw - 20px)",
                  }}
                />
              )}
            </AnimatePresence>
          </div>

          <Win12Taskbar />

          {/* Windows 11 Floating Panels */}
          <AnimatePresence>
            {isStartOpen && <Win11StartMenu />}
            {isQuickSettingsOpen && <QuickSettingsPanel />}
            {isNotificationOpen && <Win11NotificationPanel />}
          </AnimatePresence>
        </>
      )}

      {/* Background Music Audio Element */}
      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
        loop
      />

      {/* Right-click Context Menu */}
      <ContextMenu />

      {/* Slide-in Notifications */}
      <NotificationToasts />

      {/* Custom Crosshair Cursor */}
      <CustomCursor />
    </div>
  );
}

export function Win12OS() {
  return (
    <WindowManagerProvider>
      <Win12OSContent />
    </WindowManagerProvider>
  );
}

export default Win12OS;
