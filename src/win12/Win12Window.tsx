import React, { useRef } from "react";
import { motion, AnimatePresence, useDragControls } from "framer-motion";
import { useWindowManager, WindowItem } from "./WindowManagerContext";

interface Win12WindowProps {
  windowItem: WindowItem;
  children: React.ReactNode;
}

export function Win12Window({ windowItem, children }: Win12WindowProps) {
  const {
    activeWindowId,
    focusWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    updateWindowPosition,
    updateWindowSize,
    snapWindow,
    setSnapPreview,
    isFirstBoot,
  } = useWindowManager();

  const windowRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();
  const isActive = activeWindowId === windowItem.id;
  const isSnapped = windowItem.snapState !== "none" || windowItem.isMaximized;

  const handleResizeStart = (e: React.PointerEvent, direction: string) => {
    e.preventDefault();
    e.stopPropagation();
    focusWindow(windowItem.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const startW = windowItem.width;
    const startH = windowItem.height;
    const startXPos = windowItem.x;
    const startYPos = windowItem.y;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      let newW = startW;
      let newH = startH;
      let newX = startXPos;
      let newY = startYPos;

      if (direction.includes("right")) {
        newW = startW + deltaX;
      }
      if (direction.includes("bottom")) {
        newH = startH + deltaY;
      }
      if (direction.includes("left")) {
        newW = startW - deltaX;
        newX = startXPos + deltaX;
      }
      if (direction.includes("top")) {
        newH = startH - deltaY;
        newY = startYPos + deltaY;
      }

      // Constrain size
      newW = Math.max(340, newW);
      newH = Math.max(260, newH);

      updateWindowSize(windowItem.id, newW, newH);
      updateWindowPosition(windowItem.id, newX, newY);
    };

    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  // Drag handlers
  const handleDrag = (_event: any, info: any) => {
    const vw = window.innerWidth;
    const px = info.point.x;
    const py = info.point.y;

    // Check snapping regions (within 40px of left/right edges, or 60px of top edge)
    if (py < 60) {
      setSnapPreview("full");
    } else if (px < 40) {
      setSnapPreview("left");
    } else if (px > vw - 40) {
      setSnapPreview("right");
    } else {
      setSnapPreview("none");
    }
  };

  const handleDragEnd = (_event: any, info: any) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const px = info.point.x;
    const py = info.point.y;

    let targetSnap: "none" | "left" | "right" | "full" = "none";

    if (py < 60) {
      targetSnap = "full";
    } else if (px < 40) {
      targetSnap = "left";
    } else if (px > vw - 40) {
      targetSnap = "right";
    }

    setSnapPreview("none");

    if (targetSnap !== "none") {
      snapWindow(windowItem.id, targetSnap);
    } else {
      const nextX = windowItem.x + info.offset.x;
      const nextY = windowItem.y + info.offset.y;

      const boundedX = Math.max(-windowItem.width + 100, Math.min(vw - 100, nextX));
      // Keep the 44px title bar fully above the reserved taskbar band (84px).
      const boundedY = Math.max(14, Math.min(vh - 128, nextY));

      updateWindowPosition(windowItem.id, boundedX, boundedY);
    }
  };

  // Window positioning properties
  let style: React.CSSProperties = {
    zIndex: windowItem.zIndex,
    position: "absolute",
    transition: "border-radius 150ms linear, box-shadow 150ms linear, filter 150ms linear",
  };

  // Apply geometry spec
  style.borderRadius = "20px";

  // Reserved bottom band = 14px top margin + 56px taskbar + 14px gap + 14px taskbar
  // offset → keeps a constant 14px breathing space between windows and the dock.
  if (windowItem.snapState === "left") {
    style.left = 14;
    style.top = 14;
    style.width = "calc(50vw - 20px)";
    style.height = "calc(100vh - 98px)";
  } else if (windowItem.snapState === "right") {
    style.left = "calc(50vw + 6px)";
    style.top = 14;
    style.width = "calc(50vw - 20px)";
    style.height = "calc(100vh - 98px)";
  } else if (windowItem.snapState === "full" || windowItem.isMaximized) {
    style.left = 14;
    style.top = 14;
    style.width = "calc(100vw - 28px)";
    style.height = "calc(100vh - 98px)";
  } else {
    style.left = windowItem.x;
    style.top = windowItem.y;
    style.width = windowItem.width;
    style.height = windowItem.height;
  }

  // Active vs Inactive shadow spec
  const shadowStyle = isActive
    ? "shadow-[0_24px_60px_rgba(0,0,0,0.38)]"
    : "shadow-[0_8px_24px_rgba(0,0,0,0.16)]";

  return (
    <AnimatePresence>
      {windowItem.isOpen && !windowItem.isMinimized && (
        <motion.div
          ref={windowRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{
            duration: isActive ? 0.333 : 0.167,
            ease: [0, 0, 0, 1],
            delay: isFirstBoot && windowItem.id === "os-hero" ? 0.333 : 0
          }}
          drag={!isSnapped}
          dragControls={dragControls}
          dragListener={false}
          dragMomentum={false}
          dragElastic={0.05}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onMouseDown={() => focusWindow(windowItem.id)}
          className={`flex flex-col border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-[30px] select-none overflow-hidden ${shadowStyle} ${
            isActive ? "" : "filter saturate-[0.5] opacity-[0.85]"
          }`}
          style={style}
        >
          {/* Mica simulated background radial tint (Windows 11 Spec) */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,_rgba(45,212,196,0.04)_0%,_transparent_60%)] pointer-events-none z-0" />

          {/* Window Chrome Title Bar (44px) */}
          <div
            onPointerDown={(e) => {
              focusWindow(windowItem.id);
              if (!isSnapped) {
                dragControls.start(e);
              }
            }}
            className="h-11 flex items-center justify-between pl-5 pr-0 select-none cursor-default shrink-0 border-b border-[var(--color-stroke)] bg-[rgba(255,255,255,0.02)] z-10"
            onDoubleClick={() => toggleMaximizeWindow(windowItem.id)}
          >
            {/* Left: Window Title */}
            <span 
              className={`font-text text-xs font-semibold select-none tracking-normal truncate transition-opacity duration-150 flex-1 ${
                isActive ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)] opacity-60"
              }`}
            >
              {windowItem.title}
            </span>

            {/* Right: Grouped window controls (Minimize, Maximize, Close) */}
            <div 
              className="flex items-center shrink-0 z-10"
              onPointerDown={(e) => e.stopPropagation()} // Prevent drag trigger on click
            >
              {/* Minimize Button */}
              <button
                onClick={() => minimizeWindow(windowItem.id)}
                className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.06)] active:bg-[rgba(255,255,255,0.1)] transition-colors cursor-default"
                title="Minimize"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.2">
                  <line x1="1.5" y1="5" x2="8.5" y2="5" />
                </svg>
              </button>

              {/* Maximize Button */}
              <button
                onClick={() => toggleMaximizeWindow(windowItem.id)}
                className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.06)] active:bg-[rgba(255,255,255,0.1)] transition-colors cursor-default"
                title="Toggle Maximize"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.2">
                  {windowItem.isMaximized || windowItem.snapState === "full" ? (
                    <>
                      <rect x="2.5" y="1.5" width="6" height="6" rx="0.5" />
                      <rect x="1.5" y="2.5" width="6" height="6" rx="0.5" fill="none" />
                    </>
                  ) : (
                    <rect x="2" y="2" width="6" height="6" rx="0.5" />
                  )}
                </svg>
              </button>

              {/* Close Button */}
              <button
                onClick={() => closeWindow(windowItem.id)}
                className="w-12 h-11 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#E81123] active:bg-[#C42B1C] transition-colors cursor-default rounded-tr-[19px]"
                title="Close"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.2">
                  <line x1="2.5" y1="2.5" x2="7.5" y2="7.5" />
                  <line x1="7.5" y1="2.5" x2="2.5" y2="7.5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Window Content */}
          <div
            data-lenis-prevent
            className="flex-1 overflow-y-auto overflow-x-hidden relative scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[rgba(56,189,248,0.3)] z-10"
          >
            <div className={`p-10 ${!isActive ? "pointer-events-none select-none blur-[0.5px]" : ""}`}>
              {children}
            </div>
          </div>

          {/* Resize Handles (Only when floating/not snapped) */}
          {!isSnapped && (
            <>
              {/* Corner Hit Areas (8px) */}
              <div
                className="absolute right-0 bottom-0 w-3 h-3 cursor-se-resize z-50"
                onPointerDown={(e) => handleResizeStart(e, "bottom-right")}
              />
              <div
                className="absolute left-0 bottom-0 w-3 h-3 cursor-sw-resize z-50"
                onPointerDown={(e) => handleResizeStart(e, "bottom-left")}
              />
              <div
                className="absolute right-0 top-0 w-3 h-3 cursor-ne-resize z-50"
                onPointerDown={(e) => handleResizeStart(e, "top-right")}
              />
              <div
                className="absolute left-0 top-0 w-3 h-3 cursor-nw-resize z-50"
                onPointerDown={(e) => handleResizeStart(e, "top-left")}
              />
              {/* Edge Hit Areas */}
              <div
                className="absolute right-0 top-3 bottom-3 w-1.5 cursor-e-resize z-50"
                onPointerDown={(e) => handleResizeStart(e, "right")}
              />
              <div
                className="absolute left-0 top-3 bottom-3 w-1.5 cursor-w-resize z-50"
                onPointerDown={(e) => handleResizeStart(e, "left")}
              />
              <div
                className="absolute bottom-0 left-3 right-3 h-1.5 cursor-s-resize z-50"
                onPointerDown={(e) => handleResizeStart(e, "bottom")}
              />
              <div
                className="absolute top-0 left-3 right-3 h-1.5 cursor-n-resize z-50"
                onPointerDown={(e) => handleResizeStart(e, "top")}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Win12Window;
