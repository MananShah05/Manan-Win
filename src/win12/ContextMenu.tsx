import { useState, useEffect, useRef } from "react";
import { useWindowManager } from "./WindowManagerContext";

export function ContextMenu() {
  const {
    contextMenu,
    hideContextMenu,
    openWindow,
    cycleWallpaper,
    changeWallpaperPreset,
    windows,
    accentColor,
    setAccentColor,
  } = useWindowManager();

  const [hoverSubmenu, setHoverSubmenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const colorsList: ("blue" | "purple" | "teal" | "rose" | "orange")[] = [
    "blue",
    "purple",
    "teal",
    "rose",
    "orange",
  ];

  const cycleAccent = () => {
    const currentIndex = colorsList.indexOf(accentColor);
    const nextIndex = (currentIndex + 1) % colorsList.length;
    setAccentColor(colorsList[nextIndex]);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        hideContextMenu();
      }
    };
    if (contextMenu.visible) {
      window.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      window.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [contextMenu.visible, hideContextMenu]);

  if (!contextMenu.visible) return null;

  // Render context menu at specific position, adjusted to fit in screen
  const menuWidth = 190;
  const menuHeight = 290; // estimated height
  let posX = contextMenu.x;
  let posY = contextMenu.y;

  if (typeof window !== "undefined") {
    if (posX + menuWidth > window.innerWidth) {
      posX = window.innerWidth - menuWidth - 10;
    }
    if (posY + menuHeight > window.innerHeight) {
      posY = window.innerHeight - menuHeight - 10;
    }
  }

  return (
    <div
      ref={menuRef}
      className="fixed z-[999] w-[190px] p-1.5 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-acrylic)] text-[var(--color-text-primary)] shadow-2xl backdrop-blur-xl select-none text-xs font-sans"
      style={{
        left: posX,
        top: posY,
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="space-y-0.5">
        {/* New Window Submenu Trigger */}
        <div
          className="relative flex items-center justify-between px-3 py-2 rounded-lg cursor-default hover:bg-[rgba(255,255,255,0.08)]"
          onMouseEnter={() => setHoverSubmenu(true)}
          onMouseLeave={() => setHoverSubmenu(false)}
        >
          <span>Open Window</span>
          <span className="text-[9px] opacity-60">▶</span>

          {hoverSubmenu && (
            <div className="absolute left-[180px] top-[-6px] w-[150px] p-1 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-acrylic)] shadow-2xl backdrop-blur-xl space-y-0.5 text-[var(--color-text-primary)]">
              {windows.map((win) => (
                <button
                  key={win.id}
                  onClick={() => {
                    openWindow(win.id);
                    hideContextMenu();
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[rgba(255,255,255,0.08)] transition-colors"
                >
                  {win.title}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="h-[1px] my-1 bg-[var(--color-stroke-surface)] opacity-40" />

        {/* Change Wallpaper */}
        <button
          onClick={() => {
            cycleWallpaper();
            hideContextMenu();
          }}
          className="w-full text-left flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[rgba(255,255,255,0.08)] transition-colors"
        >
          <span>Change Wallpaper</span>
          <span className="text-[10px] opacity-60">🎨</span>
        </button>

        {/* Wallpaper Preset Selector */}
        <div className="flex gap-1 px-3 py-1.5 justify-start">
          <button
            onClick={() => {
              changeWallpaperPreset(1);
              hideContextMenu();
            }}
            className="w-5 h-5 rounded-full border border-slate-500 bg-gradient-to-br from-blue-900 to-indigo-900 hover:scale-110 transition-transform cursor-pointer"
            title="Mesh Deep Navy"
          />
          <button
            onClick={() => {
              changeWallpaperPreset(2);
              hideContextMenu();
            }}
            className="w-5 h-5 rounded-full border border-slate-500 bg-gradient-to-br from-teal-900 to-emerald-900 hover:scale-110 transition-transform cursor-pointer"
            title="Aurora Teal"
          />
          <button
            onClick={() => {
              changeWallpaperPreset(3);
              hideContextMenu();
            }}
            className="w-5 h-5 rounded-full border border-slate-500 bg-gradient-to-br from-purple-900 to-rose-900 hover:scale-110 transition-transform cursor-pointer"
            title="Sunset Pink"
          />
        </div>

        <div className="h-[1px] my-1 bg-[var(--color-stroke-surface)] opacity-40" />

        {/* Cycle Accent Color */}
        <button
          onClick={() => {
            cycleAccent();
            hideContextMenu();
          }}
          className="w-full text-left flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[rgba(255,255,255,0.08)] transition-colors"
        >
          <span>Cycle Accent Color</span>
          <span className="text-[10px] opacity-60">✨</span>
        </button>

        {/* Accent Color Preset Selector */}
        <div className="flex gap-1 px-3 py-1.5 justify-start">
          <button
            onClick={() => {
              setAccentColor("blue");
              hideContextMenu();
            }}
            className={`w-5 h-5 rounded-full border bg-sky-500 hover:scale-110 transition-transform cursor-pointer ${
              accentColor === "blue" ? "border-white scale-110" : "border-slate-500"
            }`}
            title="Default Blue"
          />
          <button
            onClick={() => {
              setAccentColor("purple");
              hideContextMenu();
            }}
            className={`w-5 h-5 rounded-full border bg-purple-600 hover:scale-110 transition-transform cursor-pointer ${
              accentColor === "purple" ? "border-white scale-110" : "border-slate-500"
            }`}
            title="Purple"
          />
          <button
            onClick={() => {
              setAccentColor("teal");
              hideContextMenu();
            }}
            className={`w-5 h-5 rounded-full border bg-teal-500 hover:scale-110 transition-transform cursor-pointer ${
              accentColor === "teal" ? "border-white scale-110" : "border-slate-500"
            }`}
            title="Teal"
          />
          <button
            onClick={() => {
              setAccentColor("rose");
              hideContextMenu();
            }}
            className={`w-5 h-5 rounded-full border bg-rose-500 hover:scale-110 transition-transform cursor-pointer ${
              accentColor === "rose" ? "border-white scale-110" : "border-slate-500"
            }`}
            title="Rose"
          />
          <button
            onClick={() => {
              setAccentColor("orange");
              hideContextMenu();
            }}
            className={`w-5 h-5 rounded-full border bg-orange-500 hover:scale-110 transition-transform cursor-pointer ${
              accentColor === "orange" ? "border-white scale-110" : "border-slate-500"
            }`}
            title="Orange"
          />
        </div>

        <div className="h-[1px] my-1 bg-[var(--color-stroke-surface)] opacity-40" />

        {/* View Source Code */}
        <button
          onClick={() => {
            window.open("https://github.com/MananShah05/developer-portfolio", "_blank");
            hideContextMenu();
          }}
          className="w-full text-left flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[rgba(255,255,255,0.08)] transition-colors"
        >
          <span>View Source Code</span>
          <span className="text-[10px] opacity-60">💻</span>
        </button>

        {/* About system */}
        <button
          onClick={() => {
            openWindow("os-hero");
            hideContextMenu();
          }}
          className="w-full text-left px-3 py-2 rounded-lg hover:bg-[rgba(255,255,255,0.08)] transition-colors"
        >
          About Manan...
        </button>
      </div>
    </div>
  );
}

export default ContextMenu;
