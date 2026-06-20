import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download, Terminal as TerminalIcon } from "lucide-react";
import { OS_SOCIALS } from "./win12Data";
import { useWindowManager } from "./WindowManagerContext";

const TERMINAL_LINES = [
  { prompt: true, text: "whoami" },
  { prompt: false, text: "Manan Shah — Final Year B.Tech IT @ DJSCE, Mumbai" },
  { prompt: false, text: "" },
  { prompt: true, text: "cat skills.sys" },
  { prompt: false, text: '{ "focus": ["NLP", "Applied ML", "Full-Stack"] }' },
  { prompt: false, text: "" },
  { prompt: true, text: "status" },
  { prompt: false, text: "✓ Available for opportunities" },
];

export function Terminal() {
  const [shown, setShown] = useState(0);
  const playedRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyPlayed = sessionStorage.getItem("os-terminal-played") === "1";
    if (reduced || alreadyPlayed) {
      setShown(TERMINAL_LINES.length);
      return;
    }
    if (playedRef.current) return;
    playedRef.current = true;

    let i = 0;
    const tick = () => {
      i += 1;
      setShown(i);
      if (i < TERMINAL_LINES.length) {
        timer = window.setTimeout(tick, 300);
      } else {
        sessionStorage.setItem("os-terminal-played", "1");
      }
    };
    let timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="rounded-xl border border-[var(--color-stroke)] bg-[#0c0c0c] font-mono text-[11px] overflow-hidden shadow-xl text-left">
      {/* Titlebar */}
      <div className="flex items-center gap-1.5 px-4 py-2 bg-[#202020] border-b border-[#333333] select-none">
        <TerminalIcon size={12} className="text-[#888888]" />
        <span className="text-[10px] text-[#cccccc]">~/manan/portfolio — zsh</span>
      </div>

      {/* Body */}
      <div className="p-4 space-y-1.5 min-h-[180px] leading-relaxed">
        {TERMINAL_LINES.slice(0, shown).map((line, idx) => (
          <div key={idx} className="flex gap-2">
            {line.prompt && <span className="text-[var(--color-accent)]">&gt;</span>}
            <span
              className={
                line.prompt
                  ? "text-[#dcdcdc]"
                  : line.text.startsWith("✓")
                  ? "text-emerald-400"
                  : "text-[#888888]"
              }
            >
              {line.text}
            </span>
          </div>
        ))}
        <span className="text-[var(--color-accent)] animate-pulse">_</span>
      </div>
    </div>
  );
}

// Typewriter component for welcome window
export function Typewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = ["Software Engineer", "Full Stack Dev", "Problem Solver"];

  useEffect(() => {
    let timer: number;
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      timer = window.setTimeout(() => {
        setCurrentText(prev => prev.slice(0, -1));
      }, 40);
    } else {
      timer = window.setTimeout(() => {
        setCurrentText(currentRole.slice(0, currentText.length + 1));
      }, 80);
    }

    if (!isDeleting && currentText === currentRole) {
      timer = window.setTimeout(() => setIsDeleting(true), 2000); // pause before deleting
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  return (
    <span className="text-[var(--color-accent)] font-mono font-medium">
      {currentText}
      <span className="animate-pulse font-light ml-0.5 text-[var(--color-accent)]">_</span>
    </span>
  );
}

// Rendered inside the welcome.exe floating window on Desktop
export function WelcomeWindowContent() {
  const { openWindow, addToast } = useWindowManager();

  const handleResumeOpen = () => {
    addToast("Opening Resume...", "📄");
    window.open(OS_SOCIALS.resume, "_blank");
  };

  return (
    <div className="grid md:grid-cols-12 gap-6 items-center">
      {/* Welcome text */}
      <div className="md:col-span-7 space-y-4 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-stroke)] bg-[var(--color-layer-1)] text-[10px] font-mono text-[var(--color-text-secondary)]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          <span>Available for opportunities</span>
        </div>

        <h1 className="os-display text-4xl md:text-5xl font-extrabold text-[var(--color-text-primary)] tracking-tight leading-none">
          Manan Shah
        </h1>
        
        <p className="text-sm text-[var(--color-text-primary)] font-sans leading-relaxed">
          I build intelligent systems as a <Typewriter />
        </p>

        <p className="text-xs text-[var(--color-text-secondary)] font-sans max-w-sm">
          Specializing in applied machine learning, NLP, and product engineering. Based in Mumbai.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => openWindow("os-projects")}
            className="os-btn-primary px-4 py-2 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            <span>View Projects</span>
            <ArrowRight size={13} />
          </button>
          
          <button
            onClick={handleResumeOpen}
            className="os-btn-ghost px-4 py-2 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Download size={13} />
            <span>Open Resume ↗</span>
          </button>
        </div>
      </div>

      {/* Mini Terminal */}
      <div className="md:col-span-5">
        <Terminal />
      </div>
    </div>
  );
}

// Renders on mobile as a stacked hero section
export function Win12Hero() {
  return (
    <div className="space-y-6 text-left py-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-stroke)] bg-[var(--color-layer-1)] text-[10px] font-mono text-[var(--color-text-secondary)]">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
        <span>Available for opportunities</span>
      </div>

      <h1 className="os-display text-4xl md:text-6xl font-extrabold text-[var(--color-text-primary)] tracking-tight leading-none">
        Manan Shah
      </h1>

      <p className="text-base md:text-lg text-[var(--color-text-primary)] font-sans leading-relaxed">
        Building intelligent systems as a <Typewriter />
      </p>

      <p className="text-sm text-[var(--color-text-secondary)] font-sans max-w-md leading-relaxed">
        Engineering solutions at the intersection of machine learning, natural language processing, and product engineering. Final-year IT student at DJSCE, Mumbai.
      </p>

      <div className="flex flex-wrap gap-3 pt-2">
        <a
          href="#os-projects-mobile"
          className="os-btn-primary px-5 py-2.5 text-xs font-semibold flex items-center gap-1.5 shadow-md"
        >
          <span>View Projects</span>
          <ArrowRight size={13} />
        </a>
        
        <a
          href={OS_SOCIALS.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="os-btn-ghost px-5 py-2.5 text-xs font-semibold flex items-center gap-1.5"
        >
          <Download size={13} />
          <span>Download Resume</span>
        </a>
      </div>

      <div className="pt-6">
        <Terminal />
      </div>
    </div>
  );
}

export default Win12Hero;
