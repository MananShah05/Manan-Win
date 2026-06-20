import { useState } from "react";
import { motion } from "framer-motion";

interface DesktopIconProps {
  label: string;
  iconType: "pdf" | "github" | "linkedin";
  x: number;
  y: number;
  onOpen: () => void;
}

export function DesktopIcon({ label, iconType, x, y, onOpen }: DesktopIconProps) {
  const [selected, setSelected] = useState(false);

  const getIcon = () => {
    switch (iconType) {
      case "pdf":
        return (
          <svg className="w-10 h-10 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="M9 13h6M9 17h6" />
          </svg>
        );
      case "github":
        return (
          <svg className="w-10 h-10 text-[var(--color-text-primary)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
          </svg>
        );
      case "linkedin":
        return (
          <svg className="w-10 h-10 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        );
    }
  };

  // Drag boundaries on desktop: let it float freely
  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.05}
      initial={{ x, y }}
      whileTap={{ scale: 0.95 }}
      onMouseDown={(e) => {
        e.stopPropagation();
        setSelected(true);
      }}
      onClick={(e) => {
        e.stopPropagation();
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onOpen();
      }}
      className={`absolute w-20 flex flex-col items-center justify-center py-2 px-1 rounded-xl cursor-grab active:cursor-grabbing border select-none transition-colors ${
        selected
          ? "bg-[rgba(79,142,247,0.15)] border-[rgba(79,142,247,0.4)]"
          : "bg-transparent border-transparent hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.08)]"
      }`}
      style={{ touchAction: "none" }}
    >
      <div className="flex items-center justify-center p-2 rounded-lg bg-[rgba(10,15,30,0.3)] backdrop-blur-sm border border-[rgba(255,255,255,0.05)] shadow-sm">
        {getIcon()}
      </div>
      <span
        className="mt-2.5 text-[11px] font-medium tracking-wide text-center leading-tight break-words max-w-[76px] font-sans px-1 text-[var(--color-text-primary)]"
        style={{
          textShadow: "0 1px 4px rgba(0,0,0,0.5)",
        }}
      >
        {label}
      </span>

      {/* Clear selection when clicking outside */}
      {selected && (
        <div
          className="fixed inset-0 z-[-1]"
          onMouseDown={(e) => {
            e.stopPropagation();
            setSelected(false);
          }}
        />
      )}
    </motion.div>
  );
}

export default DesktopIcon;
