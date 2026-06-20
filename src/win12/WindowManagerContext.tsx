import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { useTheme } from "../contexts/ThemeContext";

export interface WindowItem {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  snapState: "none" | "left" | "right" | "full";
}

export interface Toast {
  id: string;
  message: string;
  icon: string;
}

interface WindowManagerContextType {
  windows: WindowItem[];
  activeWindowId: string | null;
  wallpaperPreset: 1 | 2 | 3;
  toasts: Toast[];
  contextMenu: { x: number; y: number; visible: boolean };
  booting: boolean;
  isFirstBoot: boolean;
  snapPreview: "none" | "left" | "right" | "full";
  accentColor: "blue" | "purple" | "teal" | "rose" | "orange";
  setAccentColor: (color: "blue" | "purple" | "teal" | "rose" | "orange") => void;
  setSnapPreview: (snap: "none" | "left" | "right" | "full") => void;
  openWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  blurAllWindows: () => void;
  updateWindowPosition: (id: string, x: number, y: number) => void;
  updateWindowSize: (id: string, width: number, height: number) => void;
  snapWindow: (id: string, snap: "none" | "left" | "right" | "full") => void;
  cycleWallpaper: () => void;
  changeWallpaperPreset: (preset: 1 | 2 | 3) => void;
  addToast: (message: string, icon?: string) => void;
  removeToast: (id: string) => void;
  showContextMenu: (x: number, y: number) => void;
  hideContextMenu: () => void;
  setBooting: (booting: boolean) => void;
  isStartOpen: boolean;
  isQuickSettingsOpen: boolean;
  toggleStartOpen: () => void;
  toggleQuickSettingsOpen: () => void;
  closeStartOpen: () => void;
  closeQuickSettingsOpen: () => void;
  restartOS: () => void;
  isNotificationOpen: boolean;
  toggleNotificationOpen: () => void;
  closeNotificationOpen: () => void;
  audioVolume: number;
  setAudioVolume: (v: number) => void;
  audioMuted: boolean;
  setAudioMuted: (m: boolean) => void;
  audioPlaying: boolean;
  setAudioPlaying: (p: boolean) => void;
  showAllApps: boolean;
  setShowAllApps: (s: boolean) => void;
}

const WindowManagerContext = createContext<WindowManagerContextType | null>(null);

const DEFAULT_WINDOWS: WindowItem[] = [
  { id: "os-hero", title: "welcome.exe", isOpen: true, isMinimized: false, isMaximized: false, zIndex: 10, x: 100, y: 80, width: 900, height: 580, snapState: "none" },
  { id: "os-about", title: "about.txt", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 140, y: 120, width: 800, height: 500, snapState: "none" },
  { id: "os-skills", title: "skills.sys", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 180, y: 100, width: 700, height: 480, snapState: "none" },
  { id: "os-projects", title: "projects/", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 120, y: 150, width: 860, height: 530, snapState: "none" },
  { id: "os-experience", title: "timeline.log", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 200, y: 140, width: 760, height: 510, snapState: "none" },
  { id: "os-education", title: "education.sys", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 240, y: 110, width: 740, height: 490, snapState: "none" },
  { id: "os-contact", title: "send_message.cmd", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 220, y: 160, width: 660, height: 460, snapState: "none" },
];

export function WindowManagerProvider({ children }: { children: React.ReactNode }) {
  const [windows, setWindows] = useState<WindowItem[]>(() => {
    // Check screen size. On small screen, default positions don't matter,
    // but on desktop, let's keep it centered if possible.
    return DEFAULT_WINDOWS;
  });
  const [activeWindowId, setActiveWindowId] = useState<string | null>("os-hero");
  const [wallpaperPreset, setWallpaperPreset] = useState<1 | 2 | 3>(1);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [contextMenu, setContextMenu] = useState({ x: 0, y: 0, visible: false });
  const [booting, setBooting] = useState(true);
  const isFirstBootRef = useRef(true);

  useEffect(() => {
    if (!booting) {
      const t = setTimeout(() => {
        isFirstBootRef.current = false;
      }, 1000);
      return () => clearTimeout(t);
    } else {
      isFirstBootRef.current = true;
    }
  }, [booting]);

  const [snapPreview, setSnapPreview] = useState<"none" | "left" | "right" | "full">("none");
  const [accentColor, setAccentColor] = useState<"blue" | "purple" | "teal" | "rose" | "orange">("teal");
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isQuickSettingsOpen, setIsQuickSettingsOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [audioVolume, setAudioVolume] = useState(80);
  const [audioMuted, setAudioMuted] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [showAllApps, setShowAllApps] = useState(false);

  const topZRef = useRef(10);
  const { isDark } = useTheme();

  const ACCENT_COLORS = {
    blue: { dark: "#60CDFF", light: "#0067C0" },
    purple: { dark: "#B4009E", light: "#C30052" },
    teal: { dark: "#2DD4C4", light: "#0B6E68" },
    rose: { dark: "#FF7886", light: "#E81123" },
    orange: { dark: "#F7630C", light: "#D83B01" },
  };

  // Sync accent color changes with Document style properties
  useEffect(() => {
    const root = document.documentElement;
    const colors = ACCENT_COLORS[accentColor];
    root.style.setProperty("--color-accent", isDark ? colors.dark : colors.light);
  }, [accentColor, isDark]);

  // Keyboard shortcut listener metaKey + [1-7]
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey && e.key >= "1" && e.key <= "7") {
        e.preventDefault();
        const index = parseInt(e.key) - 1;
        const target = DEFAULT_WINDOWS[index];
        if (target) {
          const win = windows.find((w) => w.id === target.id);
          if (win) {
            if (win.isOpen && !win.isMinimized && activeWindowId === win.id) {
              minimizeWindow(win.id);
            } else {
              openWindow(win.id);
            }
          }
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [windows, activeWindowId]);

  // Center windows based on viewport size on initial load
  useEffect(() => {
    if (typeof window !== "undefined") {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setWindows((prev) =>
        prev.map((win) => {
          // Center Welcome window specifically
          const targetW = win.width;
          const targetH = win.height;
          const centerX = Math.max(20, Math.floor((vw - targetW) / 2));
          const centerY = Math.max(60, Math.floor((vh - targetH - 120) / 2));
          
          // Spread other windows in cascaded fashion
          const indexOffset = DEFAULT_WINDOWS.findIndex((w) => w.id === win.id) * 25;
          return {
            ...win,
            x: win.id === "os-hero" ? centerX : centerX + indexOffset - 75,
            y: win.id === "os-hero" ? centerY : centerY + indexOffset - 75,
          };
        })
      );
    }
  }, []);

  const focusWindow = (id: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((curr) =>
      curr.map((win) => (win.id === id ? { ...win, zIndex: nextZ, isMinimized: false } : win))
    );
    setActiveWindowId(id);
  };

  const blurAllWindows = () => {
    setActiveWindowId(null);
  };

  const enforceMaxThreeOpen = (currWindows: WindowItem[], openingId: string): WindowItem[] => {
    // Count windows that will be active: isOpen === true and isMinimized === false
    // excluding the one we're opening if it is already counted, but including it now.
    const active = currWindows.filter(
      (win) => win.isOpen && !win.isMinimized && win.id !== openingId
    );

    if (active.length >= 3) {
      // Find the least recently focused active window (lowest zIndex)
      const sorted = [...active].sort((a, b) => a.zIndex - b.zIndex);
      const toMinimize = sorted[0];
      if (toMinimize) {
        addToast(`Minimizing ${toMinimize.title} to free up desktop space`, "ℹ️");
        return currWindows.map((win) =>
          win.id === toMinimize.id
            ? { ...win, isMinimized: true }
            : win.id === openingId
            ? { ...win, isOpen: true, isMinimized: false }
            : win
        );
      }
    }

    return currWindows.map((win) =>
      win.id === openingId ? { ...win, isOpen: true, isMinimized: false } : win
    );
  };

  const openWindow = (id: string) => {
    setWindows((curr) => enforceMaxThreeOpen(curr, id));
    focusWindow(id);
  };

  const closeWindow = (id: string) => {
    setWindows((curr) =>
      curr.map((win) => (win.id === id ? { ...win, isOpen: false, snapState: "none" } : win))
    );
    if (activeWindowId === id) {
      // Find another open window to focus
      const remainingOpen = windows
        .filter((w) => w.id !== id && w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      setActiveWindowId(remainingOpen.length > 0 ? remainingOpen[0].id : null);
    }
  };

  const minimizeWindow = (id: string) => {
    setWindows((curr) => curr.map((win) => (win.id === id ? { ...win, isMinimized: true } : win)));
    if (activeWindowId === id) {
      const remainingOpen = windows
        .filter((w) => w.id !== id && w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      setActiveWindowId(remainingOpen.length > 0 ? remainingOpen[0].id : null);
    }
  };

  const toggleMaximizeWindow = (id: string) => {
    setWindows((curr) =>
      curr.map((win) => (win.id === id ? { ...win, isMaximized: !win.isMaximized, snapState: "none" } : win))
    );
    focusWindow(id);
  };

  const updateWindowPosition = (id: string, x: number, y: number) => {
    setWindows((curr) =>
      curr.map((win) => (win.id === id ? { ...win, x, y, snapState: "none" } : win))
    );
  };

  const updateWindowSize = (id: string, width: number, height: number) => {
    setWindows((curr) =>
      curr.map((win) =>
        win.id === id
          ? {
              ...win,
              width: Math.max(320, width),
              height: Math.max(240, height),
              snapState: "none",
            }
          : win
      )
    );
  };

  const snapWindow = (id: string, snap: "none" | "left" | "right" | "full") => {
    setWindows((curr) =>
      curr.map((win) =>
        win.id === id
          ? {
              ...win,
              snapState: snap,
              isMaximized: snap === "full",
            }
          : win
      )
    );
    focusWindow(id);
  };

  const cycleWallpaper = () => {
    setWallpaperPreset((prev) => {
      const next = (prev === 3 ? 1 : prev + 1) as 1 | 2 | 3;
      addToast(`Wallpaper changed to Style ${next}`, "🎨");
      return next;
    });
  };

  const changeWallpaperPreset = (preset: 1 | 2 | 3) => {
    setWallpaperPreset(preset);
    addToast(`Wallpaper changed to Style ${preset}`, "🎨");
  };

  const addToast = (message: string, icon: string = "📄") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((curr) => [...curr, { id, message, icon }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((curr) => curr.filter((t) => t.id !== id));
  };

  const showContextMenu = (x: number, y: number) => {
    setContextMenu({ x, y, visible: true });
  };

  const hideContextMenu = () => {
    setContextMenu((curr) => (curr.visible ? { ...curr, visible: false } : curr));
  };

  const toggleStartOpen = () => {
    setIsStartOpen((prev) => !prev);
    if (!isStartOpen) {
      setIsQuickSettingsOpen(false);
      setIsNotificationOpen(false);
    }
  };

  const toggleQuickSettingsOpen = () => {
    setIsQuickSettingsOpen((prev) => !prev);
    if (!isQuickSettingsOpen) {
      setIsStartOpen(false);
      setIsNotificationOpen(false);
    }
  };

  const closeStartOpen = () => {
    setIsStartOpen(false);
    setShowAllApps(false);
  };
  const closeQuickSettingsOpen = () => setIsQuickSettingsOpen(false);

  const toggleNotificationOpen = () => {
    setIsNotificationOpen((prev) => !prev);
    if (!isNotificationOpen) {
      setIsStartOpen(false);
      setIsQuickSettingsOpen(false);
    }
  };

  const closeNotificationOpen = () => setIsNotificationOpen(false);

  const restartOS = () => {
    setIsStartOpen(false);
    setIsQuickSettingsOpen(false);
    setIsNotificationOpen(false);
    setShowAllApps(false);
    setAudioPlaying(false);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("os-booted");
    }
    isFirstBootRef.current = true;
    setBooting(true);
  };

  return (
    <WindowManagerContext.Provider
      value={{
        windows,
        activeWindowId,
        wallpaperPreset,
        toasts,
        contextMenu,
        booting,
        isFirstBoot: isFirstBootRef.current,
        snapPreview,
        accentColor,
        setAccentColor,
        setSnapPreview,
        openWindow,
        closeWindow,
        minimizeWindow,
        toggleMaximizeWindow,
        focusWindow,
        blurAllWindows,
        updateWindowPosition,
        updateWindowSize,
        snapWindow,
        cycleWallpaper,
        changeWallpaperPreset,
        addToast,
        removeToast,
        showContextMenu,
        hideContextMenu,
        setBooting,
        isStartOpen,
        isQuickSettingsOpen,
        toggleStartOpen,
        toggleQuickSettingsOpen,
        closeStartOpen,
        closeQuickSettingsOpen,
        restartOS,
        isNotificationOpen,
        toggleNotificationOpen,
        closeNotificationOpen,
        audioVolume,
        setAudioVolume,
        audioMuted,
        setAudioMuted,
        audioPlaying,
        setAudioPlaying,
        showAllApps,
        setShowAllApps,
      }}
    >
      {children}
    </WindowManagerContext.Provider>
  );
}

export function useWindowManager() {
  const context = useContext(WindowManagerContext);
  if (!context) {
    throw new Error("useWindowManager must be used within a WindowManagerProvider");
  }
  return context;
}
