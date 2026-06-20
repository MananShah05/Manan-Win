import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useWindowManager } from "./WindowManagerContext";
import { OS_STATS } from "./win12Data";

// ─── Clock Widget ───────────────────────────────────────────────────────────
function ClockWidget() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const h12 = hours % 12 || 12;
  const ampm = hours >= 12 ? "PM" : "AM";
  const dayName = time.toLocaleDateString("en-US", { weekday: "long" });
  const dateStr = time.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });

  // Analog clock hand angles
  const secDeg = seconds * 6;
  const minDeg = minutes * 6 + seconds * 0.1;
  const hrDeg = (h12 % 12) * 30 + minutes * 0.5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3, ease: [0.1, 0.9, 0.2, 1] }}
      className="rounded-2xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-2xl p-5 shadow-lg select-none"
      style={{ width: 220 }}
    >
      {/* Analog clock face */}
      <div className="flex items-center gap-4">
        <div
          className="relative shrink-0 rounded-full border border-[var(--color-stroke)]"
          style={{ width: 56, height: 56, backgroundColor: "var(--color-layer-1)" }}
        >
          {/* Hour marks */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <div
              key={i}
              className="absolute"
              style={{
                width: 1.5,
                height: i % 3 === 0 ? 6 : 3,
                backgroundColor: i % 3 === 0 ? "var(--color-text-primary)" : "var(--color-text-disabled)",
                top: "50%",
                left: "50%",
                transformOrigin: "center 0",
                transform: `translate(-50%, 0) rotate(${i * 30}deg) translateY(-22px)`,
              }}
            />
          ))}
          {/* Hour hand */}
          <div
            className="absolute rounded-full"
            style={{
              width: 2,
              height: 14,
              backgroundColor: "var(--color-text-primary)",
              top: "50%",
              left: "50%",
              transformOrigin: "50% 0",
              transform: `translate(-50%, 0) rotate(${hrDeg}deg) translateY(-14px)`,
            }}
          />
          {/* Minute hand */}
          <div
            className="absolute rounded-full"
            style={{
              width: 1.5,
              height: 18,
              backgroundColor: "var(--color-text-secondary)",
              top: "50%",
              left: "50%",
              transformOrigin: "50% 0",
              transform: `translate(-50%, 0) rotate(${minDeg}deg) translateY(-18px)`,
            }}
          />
          {/* Second hand */}
          <div
            className="absolute"
            style={{
              width: 1,
              height: 20,
              backgroundColor: "var(--color-accent)",
              top: "50%",
              left: "50%",
              transformOrigin: "50% 0",
              transform: `translate(-50%, 0) rotate(${secDeg}deg) translateY(-20px)`,
              transition: "transform 0.15s ease-out",
            }}
          />
          {/* Center dot */}
          <div
            className="absolute rounded-full"
            style={{
              width: 4,
              height: 4,
              backgroundColor: "var(--color-accent)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>

        {/* Digital time + date */}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-display font-bold tabular-nums text-[var(--color-text-primary)]" style={{ lineHeight: 1.1 }}>
              {h12}:{minutes.toString().padStart(2, "0")}
            </span>
            <span className="text-[10px] font-semibold text-[var(--color-accent)]">
              {ampm}
            </span>
          </div>
          <p className="text-[11px] font-semibold text-[var(--color-text-primary)] mt-1">
            {dayName}
          </p>
          <p className="text-[10px] text-[var(--color-text-secondary)]">
            {dateStr}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Weather Widget ─────────────────────────────────────────────────────────
function WeatherWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4, ease: [0.1, 0.9, 0.2, 1] }}
      className="rounded-2xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-2xl p-4 shadow-lg select-none"
      style={{ width: 220 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--color-text-secondary)] mb-1">
            Mumbai, IN
          </p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-display font-bold text-[var(--color-text-primary)]">
              28°
            </span>
            <span className="text-xs text-[var(--color-text-secondary)]">C</span>
          </div>
          <p className="text-[10px] text-[var(--color-text-secondary)] mt-1">
            Partly Cloudy
          </p>
        </div>
        {/* Weather icon */}
        <div className="text-[var(--color-accent)] opacity-70">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            <circle cx="12" cy="12" r="4" />
            <path d="M15.7 14.4A4 4 0 0 1 17 17.8c0 2.2-1.8 3.2-4 3.2H9c-2.8 0-5-1.8-5-4a5 5 0 0 1 3.2-4.7" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Forecast strip */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--color-stroke)]">
        {[
          { day: "Mon", temp: "30°", icon: "☀️" },
          { day: "Tue", temp: "27°", icon: "⛅" },
          { day: "Wed", temp: "26°", icon: "🌧️" },
          { day: "Thu", temp: "29°", icon: "⛅" },
        ].map((f) => (
          <div key={f.day} className="flex flex-col items-center gap-0.5">
            <span className="text-[9px] text-[var(--color-text-disabled)]">{f.day}</span>
            <span className="text-sm">{f.icon}</span>
            <span className="text-[9px] font-mono font-semibold text-[var(--color-text-primary)]">{f.temp}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Quick Stats Widget ─────────────────────────────────────────────────────
function StatsWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5, ease: [0.1, 0.9, 0.2, 1] }}
      className="rounded-2xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-2xl p-5 shadow-lg select-none"
      style={{ width: 220 }}
    >
      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--color-text-secondary)] mb-3">
        profile.sys
      </p>

      <div className="space-y-2.5">
        {OS_STATS.map((stat, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-[11px] text-[var(--color-text-secondary)]">
              {stat.label}
            </span>
            <span className="flex items-center gap-1.5">
              {stat.live && (
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] os-dot" />
              )}
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                {stat.value}
              </span>
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Now Playing Widget ─────────────────────────────────────────────────────
function NowPlayingWidget() {
  const { audioPlaying } = useWindowManager();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: [0.1, 0.9, 0.2, 1] }}
      className="rounded-2xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-2xl p-4 shadow-lg select-none"
      style={{ width: 220 }}
    >
      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--color-text-secondary)] mb-2.5">
        now playing
      </p>

      <div className="flex items-center gap-3">
        {/* Album Art Placeholder */}
        <div className="w-10 h-10 rounded-lg bg-[var(--color-layer-1)] border border-[var(--color-stroke)] flex items-center justify-center shrink-0">
          {audioPlaying ? (
            <div className="flex gap-[2px] items-end h-4">
              <span
                className="w-[3px] rounded-sm bg-[var(--color-accent)]"
                style={{ animation: "pulse 1s infinite", height: "100%" }}
              />
              <span
                className="w-[3px] rounded-sm bg-[var(--color-accent)]"
                style={{ animation: "pulse 1.2s infinite", height: "66%" }}
              />
              <span
                className="w-[3px] rounded-sm bg-[var(--color-accent)]"
                style={{ animation: "pulse 0.8s infinite", height: "83%" }}
              />
            </div>
          ) : (
            <svg
              className="w-4 h-4 text-[var(--color-text-disabled)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-[var(--color-text-primary)] truncate">
            {audioPlaying ? "SoundHelix Song 8" : "No track"}
          </p>
          <p className="text-[10px] text-[var(--color-text-secondary)] truncate mt-0.5">
            {audioPlaying ? "SoundHelix" : "Paused"}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-1 rounded-full bg-[var(--color-layer-1)] overflow-hidden">
        {audioPlaying && (
          <motion.div
            className="h-full rounded-full bg-[var(--color-accent)]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 240, ease: "linear", repeat: Infinity }}
          />
        )}
      </div>
    </motion.div>
  );
}

// ─── System Monitor Widget ──────────────────────────────────────────────────
function SystemMonitorWidget() {
  const [cpu, setCpu] = useState(34);
  const [ram, setRam] = useState(62);
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCpu(Math.floor(20 + Math.random() * 45));
      setRam(Math.floor(55 + Math.random() * 20));
      setUptime((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const formatUptime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s.toString().padStart(2, "0")}s`;
  };

  const barColor = (val: number) =>
    val > 75 ? "var(--secondary)" : "var(--color-accent)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7, ease: [0.1, 0.9, 0.2, 1] }}
      className="rounded-2xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-2xl p-5 shadow-lg select-none"
      style={{ width: 220 }}
    >
      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--color-text-secondary)] mb-3">
        sysmon.exe
      </p>

      <div className="space-y-3">
        {/* CPU */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] text-[var(--color-text-secondary)]">
              CPU
            </span>
            <span className="text-[11px] font-mono font-semibold text-[var(--color-text-primary)]">
              {cpu}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--color-layer-1)] overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: barColor(cpu) }}
              animate={{ width: `${cpu}%` }}
              transition={{ duration: 0.6, ease: [0.1, 0.9, 0.2, 1] }}
            />
          </div>
        </div>

        {/* RAM */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] text-[var(--color-text-secondary)]">
              RAM
            </span>
            <span className="text-[11px] font-mono font-semibold text-[var(--color-text-primary)]">
              {ram}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--color-layer-1)] overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: barColor(ram) }}
              animate={{ width: `${ram}%` }}
              transition={{ duration: 0.6, ease: [0.1, 0.9, 0.2, 1] }}
            />
          </div>
        </div>

        {/* Uptime */}
        <div className="flex items-center justify-between pt-1 border-t border-[var(--color-stroke)]">
          <span className="text-[11px] text-[var(--color-text-secondary)]">
            Uptime
          </span>
          <span className="text-[11px] font-mono font-semibold text-[var(--color-text-primary)]">
            {formatUptime(uptime)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Tip Widget ─────────────────────────────────────────────────────────────
const TIPS = [
  "Double-click desktop icons to open links",
  "Drag windows by their title bar",
  "Right-click the desktop for a context menu",
  "Snap windows to screen edges while dragging",
  "Use the Quick Settings panel to change themes",
  "Press ⌘+1–7 to toggle windows from keyboard",
];

function TipWidget() {
  const [tipIdx, setTipIdx] = useState(0);

  useEffect(() => {
    setTipIdx(Math.floor(Math.random() * TIPS.length));
    const id = setInterval(() => {
      setTipIdx((prev) => (prev + 1) % TIPS.length);
    }, 12000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8, ease: [0.1, 0.9, 0.2, 1] }}
      className="rounded-2xl border border-[var(--color-stroke)] bg-[var(--color-window-bg)] backdrop-blur-2xl p-4 shadow-lg select-none"
      style={{ width: 220 }}
    >
      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--color-text-secondary)] mb-2">
        💡 tip
      </p>
      <p className="text-[11px] leading-relaxed text-[var(--color-text-primary)]">
        {TIPS[tipIdx]}
      </p>
    </motion.div>
  );
}

// ─── Desktop Widgets Container ──────────────────────────────────────────────
export function DesktopWidgets() {
  return (
    <div
      className="absolute z-[5] hidden md:flex gap-4 pointer-events-none"
      style={{ right: 30, top: 40 }}
    >
      {/* Column 1 */}
      <div className="flex flex-col gap-3">
        <ClockWidget />
        <WeatherWidget />
        <StatsWidget />
      </div>

      {/* Column 2 */}
      <div className="flex flex-col gap-3">
        <SystemMonitorWidget />
        <NowPlayingWidget />
        <TipWidget />
      </div>
    </div>
  );
}

export default DesktopWidgets;
