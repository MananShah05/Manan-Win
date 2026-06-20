import { useState, useEffect } from "react";
import {
  ExternalLink,
  Code2,
  Mail,
  Send,
  Folder,
  ChevronRight,
  Terminal,
  Cpu,
  Layers,
  FileText,
  Settings,
  Grid,
  List,
  ArrowUpDown,
  Laptop,
} from "lucide-react";
import { projects } from "../data/projects";
import {
  OS_SKILLS,
  OS_EXPERIENCE,
  OS_EDUCATION,
  OS_CERTS,
  OS_STATS,
  OS_SOCIALS,
} from "./win12Data";
import { useWindowManager } from "./WindowManagerContext";

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
);
const LinkedinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
);
const BehanceIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h6a3 3 0 0 1 0 6H3zM3 12h6.5a3 3 0 0 1 0 6H3zM14.5 13.5h6a3 3 0 0 0-6 0v1a3 3 0 0 0 5.4 1.8M15 8h5" /></svg>
);

/* ── ABOUT ── */
export function OsAbout() {
  const factChips = [
    "☕ Coffee-driven",
    "🎮 Gamer",
    "📚 Finance Enthusiast",
    "🧠 RAG Explorer",
    "⚡ Problem Solver",
  ];

  return (
    <div className="font-mono text-xs text-[var(--color-text-primary)]">
      {/* Mock Notepad menu bar */}
      <div className="flex gap-4 border-b border-[var(--color-stroke-surface)] pb-2 mb-6 text-xs text-[var(--color-text-secondary)] font-sans select-none">
        <span className="hover:text-[var(--color-text-primary)] cursor-default">File</span>
        <span className="hover:text-[var(--color-text-primary)] cursor-default">Edit</span>
        <span className="hover:text-[var(--color-text-primary)] cursor-default">Format</span>
        <span className="hover:text-[var(--color-text-primary)] cursor-default">View</span>
        <span className="hover:text-[var(--color-text-primary)] cursor-default">Help</span>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Profile Card */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="w-full p-6 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] shadow-md relative overflow-hidden group">
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/10 to-transparent pointer-events-none" />

            <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-[var(--color-accent)] to-[var(--color-accent)]/60 flex items-center justify-center text-white text-4xl font-serif italic mx-auto shadow-md mb-4 group-hover:scale-105 transition-transform duration-300">
              MS
            </div>

            <h3 className="font-sans text-center text-lg font-bold text-[var(--color-text-primary)]">
              Manan Shah
            </h3>
            <p className="text-center text-xs text-[var(--color-accent)] font-mono tracking-wider mt-1">
              Software Engineer / NLP
            </p>

            <div className="h-[1px] bg-[var(--color-stroke-surface)] my-4 opacity-40" />

            <div className="space-y-2 text-xs text-[var(--color-text-secondary)] font-sans">
              <div className="flex justify-between">
                <span className="text-[var(--color-text-disabled)] font-mono">Location:</span>
                <span className="font-medium text-[var(--color-text-primary)]">Mumbai 📍</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-disabled)] font-mono">Affiliation:</span>
                <span className="font-medium text-[var(--color-text-primary)]">DJSCE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-disabled)] font-mono">Focus:</span>
                <span className="font-medium text-[var(--color-text-primary)] text-right">Applied ML &amp; NLP</span>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-5">
              <a
                href={OS_SOCIALS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[var(--color-stroke)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[rgba(56,189,248,0.1)] transition-all cursor-pointer"
                title="GitHub"
              >
                <GithubIcon />
              </a>
              <a
                href={OS_SOCIALS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[var(--color-stroke)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[rgba(56,189,248,0.1)] transition-all cursor-pointer"
                title="LinkedIn"
              >
                <LinkedinIcon />
              </a>
              <a
                href={OS_SOCIALS.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[var(--color-stroke)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[rgba(56,189,248,0.1)] transition-all cursor-pointer"
                title="Behance"
              >
                <BehanceIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Right bio text */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-4 text-sm text-[var(--color-text-secondary)] leading-relaxed font-mono">
            <p>
              I am a final-year B.Tech Information Technology student at Dwarkadas J. Sanghvi College of Engineering, Mumbai. My engineering philosophy lies in the synthesis of applied machine learning, NLP algorithms, and sturdy system architecture. I engineer pipelines that parse complex languages, build deepfake identification frameworks, and construct robust web applications.
            </p>
            <p>
              Beyond typical computer science concepts, I love diving into how technology intersects with economics, strategy, and psychology. Analyzing and evaluating how financial systems scale and how users engage with software drives my motivation to craft user-centric applications.
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
            {OS_STATS.map((s) => (
              <div
                key={s.label}
                className="p-3.5 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] shadow-sm hover:border-[var(--color-accent)] transition-all"
              >
                <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--color-text-disabled)] block">
                  {s.label}
                </span>
                <span className="font-sans text-sm font-bold text-[var(--color-text-primary)] mt-1 flex items-center gap-1.5">
                  {s.live && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
                  )}
                  {s.value}
                </span>
              </div>
            ))}
          </div>

          {/* Fun chips */}
          <div className="pt-2">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-text-disabled)] block mb-2">
              Hobbies &amp; Core Drivers
            </span>
            <div className="flex flex-wrap gap-2">
              {factChips.map((chip) => (
                <span
                  key={chip}
                  className="font-sans text-[10px] px-3 py-1.5 rounded-lg border border-[var(--color-stroke)] bg-[var(--color-acrylic)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors cursor-default"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── SKILLS ── */
export function OsSkills() {
  const [activeTab, setActiveTab] = useState<string>("ML & AI");
  const [animateWidth, setAnimateWidth] = useState(false);

  useEffect(() => {
    setAnimateWidth(false);
    const t = setTimeout(() => setAnimateWidth(true), 50);
    return () => clearTimeout(t);
  }, [activeTab]);

  const currentModule = OS_SKILLS.find((m) => m.category === activeTab);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "ML & AI":
        return <Cpu size={14} />;
      case "Languages":
        return <Code2 size={14} />;
      case "Backend & APIs":
        return <Layers size={14} />;
      case "Data & Frontend":
        return <FileText size={14} />;
      default:
        return <Settings size={14} />;
    }
  };

  return (
    <div className="grid md:grid-cols-12 gap-6 items-start font-sans text-xs text-[var(--color-text-primary)]">
      {/* Left Sidebar (Settings Navigation) */}
      <div className="md:col-span-4 p-2 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] space-y-1">
        <div className="px-3 py-2 text-[10px] uppercase font-mono tracking-wider text-[var(--color-text-disabled)] font-bold">
          Settings Group
        </div>
        {OS_SKILLS.map((mod) => (
          <button
            key={mod.category}
            onClick={() => setActiveTab(mod.category)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
              activeTab === mod.category
                ? "bg-[color-mix(in srgb, var(--color-accent) 12%, transparent)] text-[var(--color-accent)] font-semibold"
                : "text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.04)]"
            }`}
          >
            {getCategoryIcon(mod.category)}
            <span>{mod.category}</span>
          </button>
        ))}
      </div>

      {/* Right Content Pane (Settings Details) */}
      <div className="md:col-span-8 p-6 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-1)] relative overflow-hidden min-h-[300px]">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 opacity-[0.03] bg-grid-white pointer-events-none" />

        {currentModule && (
          <div className="relative z-10 space-y-6">
            <div>
              <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                {currentModule.category} Competency
              </h3>
              <p className="text-xs text-[var(--color-text-disabled)] mt-1 font-mono">
                System specification and capability parameters.
              </p>
            </div>

            <div className="h-[1px] bg-[var(--color-stroke-surface)] opacity-40" />

            {/* Competency Meter */}
            <div className="p-4 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)]">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-secondary)]">
                  Overall Index
                </span>
                <span className="font-mono text-xs font-bold text-[var(--color-accent)]">
                  {currentModule.proficiency}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--color-stroke-surface)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: animateWidth ? `${currentModule.proficiency}%` : "0%",
                    backgroundColor: "var(--color-accent)",
                    boxShadow: "0 0 10px var(--color-accent)",
                  }}
                />
              </div>
            </div>

            {/* Skill list as Settings Rows */}
            <div className="space-y-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-[var(--color-text-disabled)] px-1">
                Sub-system modules
              </div>
              <div className="space-y-1">
                {currentModule.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between p-3 rounded-lg border border-[var(--color-stroke)] bg-[var(--color-layer-2)] hover:border-[var(--color-accent)]/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                      <span className="font-semibold text-[var(--color-text-primary)]">{skill}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[var(--color-text-disabled)]">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── PROJECTS ── */
export function OsProjects() {
  const [selectedFolder, setSelectedFolder] = useState<"all" | "swe" | "quant">("all");
  const [viewType, setViewType] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"default" | "alphabetical">("default");

  const filteredProjects = projects.filter((p) => {
    if (selectedFolder === "all") return true;
    return p.domain === selectedFolder;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === "alphabetical") {
      return a.title.localeCompare(b.title);
    }
    return 0; // retain default order
  });

  return (
    <div className="font-sans text-xs text-[var(--color-text-primary)] space-y-4">
      {/* File Explorer Ribbon Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] select-none">
        <div className="flex items-center gap-2">
          {/* Action buttons */}
          <button
            onClick={() => setSelectedFolder("all")}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded hover:bg-[rgba(255,255,255,0.06)] text-[var(--color-text-primary)] transition-colors cursor-pointer"
          >
            <Folder size={13} className="text-[var(--color-accent)]" />
            <span>Root</span>
          </button>
          <div className="h-4 w-[1px] bg-[var(--color-stroke-surface)] opacity-40 mx-1" />

          {/* Sort Dropdown */}
          <div className="flex items-center gap-1.5">
            <ArrowUpDown size={13} className="text-[var(--color-text-secondary)]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-[var(--color-text-primary)] border-none focus:outline-none cursor-pointer"
            >
              <option value="default" className="bg-[var(--color-base)] text-[var(--color-text-primary)]">Sort: Default</option>
              <option value="alphabetical" className="bg-[var(--color-base)] text-[var(--color-text-primary)]">Sort: Name</option>
            </select>
          </div>
        </div>

        {/* View Layout Toggle */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewType("grid")}
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              viewType === "grid"
                ? "bg-[rgba(255,255,255,0.1)] text-[var(--color-accent)]"
                : "text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.04)]"
            }`}
            title="Grid View"
          >
            <Grid size={13} />
          </button>
          <button
            onClick={() => setViewType("list")}
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              viewType === "list"
                ? "bg-[rgba(255,255,255,0.1)] text-[var(--color-accent)]"
                : "text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.04)]"
            }`}
            title="List View"
          >
            <List size={13} />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Left Navigation Tree */}
        <div className="lg:col-span-3 p-3 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] space-y-1 select-none">
          <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-text-disabled)] px-2 block mb-2 font-bold">
            Navigation Pane
          </span>
          
          {/* Quick Access */}
          <div className="space-y-0.5">
            <button
              onClick={() => setSelectedFolder("all")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                selectedFolder === "all"
                  ? "bg-[color-mix(in srgb, var(--color-accent) 12%, transparent)] text-[var(--color-accent)] font-semibold"
                  : "text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.04)]"
              }`}
            >
              <Folder size={14} />
              <span>All Projects</span>
            </button>
            <button
              onClick={() => setSelectedFolder("swe")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                selectedFolder === "swe"
                  ? "bg-[color-mix(in srgb, var(--color-accent) 12%, transparent)] text-[var(--color-accent)] font-semibold"
                  : "text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.04)]"
              }`}
            >
              <Code2 size={14} />
              <span>SWE &amp; AI</span>
            </button>
            <button
              onClick={() => setSelectedFolder("quant")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                selectedFolder === "quant"
                  ? "bg-[color-mix(in srgb, var(--color-accent) 12%, transparent)] text-[var(--color-accent)] font-semibold"
                  : "text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.04)]"
              }`}
            >
              <Cpu size={14} />
              <span>Quantitative</span>
            </button>
          </div>

          <div className="h-[1px] bg-[var(--color-stroke-surface)] opacity-40 my-3" />

          <div className="px-2 space-y-1">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-text-disabled)] block mb-1 font-bold">
              Properties
            </span>
            <div className="text-[10px] text-[var(--color-text-secondary)] space-y-1 font-mono">
              <div>Total Items: {sortedProjects.length}</div>
              <div className="truncate">Path: C:\Projects\{selectedFolder}</div>
            </div>
          </div>
        </div>

        {/* Explorer Content Pane */}
        <div className="lg:col-span-9 space-y-4">
          {/* Address Breadcrumb bar */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--color-stroke)] bg-[var(--color-layer-2)] text-xs text-[var(--color-text-secondary)] font-mono">
            <Folder size={12} className="text-[var(--color-text-disabled)]" />
            <span>This PC</span>
            <ChevronRight size={10} className="text-[var(--color-text-disabled)]" />
            <span>Projects</span>
            <ChevronRight size={10} className="text-[var(--color-text-disabled)]" />
            <span className="text-[var(--color-accent)] font-medium">{selectedFolder}</span>
          </div>

          {/* Project List / Grid rendering */}
          {viewType === "grid" ? (
            <div className="grid md:grid-cols-2 gap-4">
              {sortedProjects.map((p) => {
                const primaryLink = p.links[0];
                const cleanTitle = p.title.split(/—|–/)[0].trim();
                const formatFilename = cleanTitle.replace(/\s+/g, "_").toLowerCase() + ".exe";

                return (
                  <div
                    key={p.title}
                    className="group relative rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] flex flex-col h-full hover:-translate-y-1 hover:border-[var(--color-accent)] transition-all duration-300 shadow-sm"
                  >
                    {/* Visual accent topborder hover */}
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity rounded-t-xl" />

                    {/* Card Titlebar */}
                    <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--color-stroke-surface)] bg-[rgba(255,255,255,0.02)] select-none opacity-80">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C42B1C]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-stroke-surface)]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-stroke-surface)]" />
                        <span className="font-mono text-[9px] text-[var(--color-text-disabled)] ml-2 truncate">
                          {formatFilename}
                        </span>
                      </div>

                      {primaryLink && primaryLink.url !== "#" && (
                        <a
                          href={primaryLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
                          title={primaryLink.label}
                        >
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col">
                      <h4 className="text-sm font-bold text-[var(--color-text-primary)] leading-snug">
                        {cleanTitle}
                      </h4>
                      <p className="text-xs text-[var(--color-text-secondary)] mt-2 leading-relaxed flex-1 line-clamp-3">
                        {p.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {p.stack.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] px-2 py-0.5 rounded bg-[color-mix(in srgb, var(--color-accent) 12%, transparent)] border border-[color-mix(in srgb, var(--color-accent) 15%, transparent)] text-[var(--color-accent)] font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 pt-3 border-t border-[var(--color-stroke-surface)] opacity-80 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-1 bg-[var(--color-accent)] shrink-0 animate-pulse" />
                        <span className="text-[11px] text-[var(--color-text-secondary)] leading-normal">
                          {p.impact}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* List View */
            <div className="border border-[var(--color-stroke)] rounded-xl bg-[var(--color-layer-2)] overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--color-stroke-surface)] bg-[rgba(255,255,255,0.02)] text-[10px] text-[var(--color-text-disabled)] font-mono">
                    <th className="p-3 font-semibold">Name</th>
                    <th className="p-3 font-semibold">Domain</th>
                    <th className="p-3 font-semibold">Tech Stack</th>
                    <th className="p-3 font-semibold">Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-stroke-surface)]">
                  {sortedProjects.map((p) => {
                    const cleanTitle = p.title.split(/—|–/)[0].trim();
                    const formatFilename = cleanTitle.replace(/\s+/g, "_").toLowerCase() + ".exe";
                    return (
                      <tr
                        key={p.title}
                        className="hover:bg-[rgba(255,255,255,0.02)] text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                      >
                        <td className="p-3 font-medium text-[var(--color-text-primary)] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                          <span>{formatFilename}</span>
                        </td>
                        <td className="p-3 uppercase font-mono text-[10px]">{p.domain}</td>
                        <td className="p-3 truncate max-w-[180px] font-mono text-[10px]">
                          {p.stack.slice(0, 3).join(", ")}
                        </td>
                        <td className="p-3 truncate max-w-[240px]">{p.impact}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── EXPERIENCE ── */
export function OsExperience() {
  const [selectedEventIndex, setSelectedEventIndex] = useState<number>(0);

  const activeExp = OS_EXPERIENCE[selectedEventIndex];

  return (
    <div className="grid md:grid-cols-12 gap-5 items-stretch font-sans text-xs text-[var(--color-text-primary)] min-h-[350px]">
      {/* Left Pane: Event Viewer Events List */}
      <div className="md:col-span-5 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] overflow-hidden flex flex-col">
        <div className="px-3 py-2 bg-[rgba(255,255,255,0.02)] border-b border-[var(--color-stroke-surface)] font-mono text-[10px] text-[var(--color-text-disabled)] uppercase tracking-wider flex justify-between select-none">
          <span>Application Logs</span>
          <span>Source: timeline.log</span>
        </div>
        
        {/* Table list */}
        <div className="flex-1 overflow-y-auto divide-y divide-[var(--color-stroke-surface)]">
          {OS_EXPERIENCE.map((exp, idx) => {
            const isCurrent = exp.period.toLowerCase().includes("present");
            return (
              <button
                key={exp.org}
                onClick={() => setSelectedEventIndex(idx)}
                className={`w-full text-left p-3 flex items-center justify-between transition-colors cursor-pointer ${
                  selectedEventIndex === idx
                    ? "bg-[color-mix(in srgb, var(--color-accent) 12%, transparent)] text-[var(--color-accent)]"
                    : "hover:bg-[rgba(255,255,255,0.03)]"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isCurrent ? "bg-emerald-400 animate-pulse" : "bg-sky-400"
                      }`}
                    />
                    <span className="font-semibold text-[var(--color-text-primary)]">{exp.org}</span>
                  </div>
                  <div className="text-[10px] text-[var(--color-text-disabled)] font-mono">{exp.role}</div>
                </div>
                <span className="font-mono text-[9px] text-[var(--color-text-disabled)]">{exp.period.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Pane: Event Viewer Details Panel */}
      <div className="md:col-span-7 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-1)] flex flex-col overflow-hidden">
        <div className="px-4 py-2 bg-[rgba(255,255,255,0.02)] border-b border-[var(--color-stroke-surface)] select-none">
          <span className="font-mono text-[10px] text-[var(--color-text-disabled)]">Event Properties - Details</span>
        </div>

        {activeExp ? (
          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base font-bold text-[var(--color-text-primary)]">{activeExp.org}</h3>
                  <p className="text-xs text-[var(--color-accent)] font-mono mt-0.5">{activeExp.role}</p>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-[color-mix(in srgb, var(--color-accent) 20%, transparent)] bg-[color-mix(in srgb, var(--color-accent) 8%, transparent)] text-[var(--color-accent)]">
                  {activeExp.period}
                </span>
              </div>

              <div className="h-[1px] bg-[var(--color-stroke-surface)] opacity-40 my-4" />

              <div className="space-y-3">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--color-text-disabled)] block">
                  Log Achievements / Bullet Points
                </span>
                <ul className="space-y-2 text-xs text-[var(--color-text-secondary)] leading-relaxed list-none">
                  {activeExp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="text-[var(--color-accent)] font-bold mt-0.5">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {activeExp.period.toLowerCase().includes("present") && (
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-[10px] pt-4 select-none">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>PULSE STATUS: ACTIVE PRESENT ROLE</span>
              </div>
            )}
          </div>
        ) : (
          <div className="p-5 flex-1 flex items-center justify-center text-[var(--color-text-disabled)] select-none font-mono">
            No Event Selected.
          </div>
        )}
      </div>
    </div>
  );
}

/* ── EDUCATION + CERTS ── */
export function OsEducation() {
  return (
    <div className="space-y-6 font-sans text-xs text-[var(--color-text-primary)]">
      {/* Device Specifications block */}
      <div className="rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] p-5 space-y-4">
        <div>
          <h3 className="text-sm font-bold text-[var(--color-text-primary)]">Device specifications</h3>
          <p className="text-[10px] text-[var(--color-text-disabled)] mt-0.5 font-mono">
            System Academic Profile and Degree Modules
          </p>
        </div>

        <div className="h-[1px] bg-[var(--color-stroke-surface)] opacity-40" />

        <div className="space-y-3">
          {/* Each degree as a specification property */}
          {OS_EDUCATION.map((edu) => (
            <div key={edu.institution} className="grid sm:grid-cols-4 gap-2 items-start py-2 border-b border-[var(--color-stroke-surface)] last:border-b-0">
              <span className="sm:col-span-1 text-[var(--color-text-disabled)] font-semibold flex items-center gap-1.5">
                <Laptop size={12} className="text-[var(--color-accent)]" />
                <span>Degree Specification</span>
              </span>
              <div className="sm:col-span-3 space-y-1">
                <div className="font-bold text-[var(--color-text-primary)]">{edu.institution}</div>
                <div className="text-[var(--color-text-secondary)]">{edu.detail}</div>
                <div className="text-[10px] text-[var(--color-text-disabled)] font-mono">{edu.meta}</div>
                <div className="pt-1.5">
                  <span className="font-mono text-[9px] px-2 py-0.5 rounded border border-[var(--color-stroke)] bg-[var(--color-acrylic)] text-[var(--color-text-disabled)]">
                    {edu.period}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Licenses and Certificates */}
      <div className="rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-1)] p-5 space-y-4">
        <div>
          <h3 className="text-sm font-bold text-[var(--color-text-primary)]">Installed Drivers &amp; Licenses</h3>
          <p className="text-[10px] text-[var(--color-text-disabled)] mt-0.5 font-mono">
            Verified third-party credentials and certificates
          </p>
        </div>

        <div className="h-[1px] bg-[var(--color-stroke-surface)] opacity-40" />

        <div className="flex flex-wrap gap-2.5">
          {OS_CERTS.map((c) => (
            <a
              key={c.title}
              href={c.href || "#"}
              target={c.href ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className={`px-3 py-2.5 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] flex flex-col hover:border-[var(--color-accent)] transition-all cursor-pointer ${
                !c.href ? "pointer-events-none" : ""
              }`}
            >
              <div className="flex items-center gap-1.5 text-[var(--color-text-primary)] text-xs font-semibold">
                <span>{c.title}</span>
                {c.href && <ExternalLink size={10} className="text-[var(--color-accent)]" />}
              </div>
              <span className="font-mono text-[9px] text-[var(--color-text-disabled)] mt-0.5">
                {c.org}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── CONTACT TERMINAL ── */
export function OsContact() {
  const { addToast } = useWindowManager();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate terminal transmission
    setTimeout(() => {
      setLoading(false);
      
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name} (${form.email})`
      );
      const subject = encodeURIComponent(`Portfolio contact from ${form.name || "visitor"}`);
      window.location.href = `mailto:${OS_SOCIALS.email}?subject=${subject}&body=${body}`;
      
      addToast("Transmission ready! Compiling mailto package...", "📬");
      setForm({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <div className="space-y-6 font-mono text-xs">
      {/* Terminal shell */}
      <div className="rounded-xl border border-[#333333] bg-[#0c0c0c] text-[#cccccc] overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#202020] border-b border-[#333333] select-none text-[var(--color-text-primary)]">
          <div className="flex items-center gap-1.5">
            <Terminal size={12} className="text-[#888888]" />
            <span className="text-[10px] text-[#cccccc]">Command Prompt - send_message.cmd</span>
          </div>
          <div className="flex gap-1.5 opacity-60">
            <span className="w-2.5 h-2.5 rounded-full bg-[#333333]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#333333]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#333333]" />
          </div>
        </div>

        {/* Terminal Body */}
        <div className="p-5 space-y-4">
          <div>
            <span className="text-[#569cd6]">C:\Users\Visitor&gt;</span>
            <span className="text-[#dcdcdc] ml-2">contact --request-session</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name input */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-[#888888] whitespace-nowrap shrink-0">Enter Name: &gt;</span>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="flex-1 bg-transparent border-b border-[#555555] focus:border-[#569cd6] outline-none text-[#dcdcdc] font-mono caret-[#569cd6] py-0.5"
                placeholder="Type name here..."
                disabled={loading}
              />
            </div>

            {/* Email input */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-[#888888] whitespace-nowrap shrink-0">Enter Email: &gt;</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="flex-1 bg-transparent border-b border-[#555555] focus:border-[#569cd6] outline-none text-[#dcdcdc] font-mono caret-[#569cd6] py-0.5"
                placeholder="Type email here..."
                disabled={loading}
              />
            </div>

            {/* Message input */}
            <div className="flex flex-col gap-2">
              <span className="text-[#888888]">Enter Message: &gt;</span>
              <textarea
                required
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent border-b border-[#555555] focus:border-[#569cd6] outline-none text-[#dcdcdc] font-mono caret-[#569cd6] py-0.5 resize-none"
                placeholder="Type message details here..."
                disabled={loading}
              />
            </div>

            {/* Submit */}
            <div className="pt-2 flex items-center justify-between">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded border border-[#569cd6] bg-[rgba(86,156,214,0.08)] hover:bg-[rgba(86,156,214,0.18)] text-[#569cd6] font-semibold cursor-pointer active:scale-95 transition-all flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="animate-spin">⌛</span>
                    <span>TRANSMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send size={12} />
                    <span>[ SEND MESSAGE_ ]</span>
                  </>
                )}
              </button>

              <span className="text-[10px] text-[#555555] tracking-wider hidden sm:inline">
                STATUS: READY_
              </span>
            </div>
          </form>
        </div>
      </div>

      {/* Social links block */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
        <a
          href={`mailto:${OS_SOCIALS.email}`}
          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[var(--color-stroke)] bg-[var(--color-layer-2)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-all font-mono text-[10px] cursor-pointer"
        >
          <Mail size={12} />
          <span>{OS_SOCIALS.email}</span>
        </a>
      </div>
    </div>
  );
}
