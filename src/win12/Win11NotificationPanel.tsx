import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Bell, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { useWindowManager } from "./WindowManagerContext";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  icon: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [];

export function Win11NotificationPanel() {
  const { isNotificationOpen, closeNotificationOpen } = useWindowManager();
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [currentDate, setCurrentDate] = useState(new Date());

  const panelRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        const target = e.target as HTMLElement;
        // Don't close if clicked the clock tray button
        if (!target.closest("button[title='Clock & Calendar']")) {
          closeNotificationOpen();
        }
      }
    };
    if (isNotificationOpen) {
      window.addEventListener("mousedown", handleOutsideClick);
    }
    return () => window.removeEventListener("mousedown", handleOutsideClick);
  }, [isNotificationOpen]);

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleDismiss = (id: string) => {
    setNotifications((curr) => curr.filter((n) => n.id !== id));
  };

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const daysGrid = [];
  // Add empty slots for offset
  for (let i = 0; i < firstDay; i++) {
    daysGrid.push(null);
  }
  // Add days
  for (let i = 1; i <= daysInMonth; i++) {
    daysGrid.push(i);
  }

  const today = new Date();
  const isToday = (day: number | null) => {
    if (!day) return false;
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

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
      className={`fixed z-[110] w-[360px] max-h-[calc(100vh-100px)] rounded-3xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-3xl shadow-[0_24px_60px_rgba(0,0,0,0.38)] flex flex-col overflow-hidden text-[var(--color-text-primary)] select-none ${
        isMobile ? "bottom-20 right-4" : "bottom-[84px] right-4"
      }`}
    >
      {/* Notifications Header */}
      <div className="p-4 border-b border-[var(--color-stroke)] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell size={14} className="text-[var(--color-text-secondary)]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">
            Notifications
          </span>
        </div>
        {notifications.length > 0 && (
          <button
            onClick={handleClearAll}
            className="p-1 rounded hover:bg-[rgba(255,255,255,0.06)] text-[var(--color-text-secondary)] hover:text-red-400 transition-colors flex items-center gap-1 text-[10px] font-sans font-medium cursor-default"
          >
            <Trash2 size={11} /> Clear all
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="max-h-[220px] overflow-y-auto scrollbar-none p-4 space-y-2 border-b border-[var(--color-stroke)]">
        {notifications.length === 0 ? (
          <div className="text-center py-6 text-xs text-[var(--color-text-disabled)] font-sans">
            No new notifications
          </div>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 p-2.5 rounded-lg bg-[rgba(255,255,255,0.02)] border border-[var(--color-stroke)] hover:bg-[rgba(255,255,255,0.04)] transition-all group relative"
            >
              <div className="text-base">{item.icon}</div>
              <div className="flex-1 min-w-0 pr-4">
                <p className="text-[11px] font-semibold truncate leading-tight">{item.title}</p>
                <p className="text-[10px] text-[var(--color-text-secondary)] leading-normal mt-0.5">
                  {item.message}
                </p>
                <span className="text-[8px] text-[var(--color-text-disabled)] font-mono block mt-1">
                  {item.time}
                </span>
              </div>
              <button
                onClick={() => handleDismiss(item.id)}
                className="absolute top-2 right-2 p-0.5 rounded hover:bg-[rgba(255,255,255,0.08)] text-[var(--color-text-disabled)] hover:text-white opacity-0 group-hover:opacity-100 transition-all text-[8px] cursor-default font-sans"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {/* Calendar Header */}
      <div className="p-4 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">
          {monthName}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={handlePrevMonth}
            className="p-1 rounded hover:bg-[rgba(255,255,255,0.06)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-default"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-1 rounded hover:bg-[rgba(255,255,255,0.06)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-default"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Calendar Body */}
      <div className="px-4 pb-4">
        {/* Days of week */}
        <div className="grid grid-cols-7 gap-1 text-center mb-1">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
            <div key={day} className="text-[9px] font-bold text-[var(--color-text-disabled)] font-mono py-1">
              {day}
            </div>
          ))}
        </div>
        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {daysGrid.map((day, idx) => (
            <div
              key={idx}
              className={`text-xs font-mono py-1 rounded flex items-center justify-center h-7 w-full transition-all ${
                !day
                  ? "opacity-0 pointer-events-none"
                  : isToday(day)
                  ? "bg-[var(--color-accent)] text-white font-bold shadow-[0_0_8px_var(--color-accent)]"
                  : "hover:bg-[rgba(255,255,255,0.06)] text-[var(--color-text-primary)] cursor-default"
              }`}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
