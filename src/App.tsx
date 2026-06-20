import { useEffect } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Win12OS } from "./win12/Win12OS";

function AppContent() {
  // The Fluent-OS design tokens in index.css are scoped under `.mode-os`
  // (and `.dark.mode-os`). Keep that class on <html> permanently so the OS
  // palette always resolves; ThemeContext layers `.dark` on top for the toggle.
  useEffect(() => {
    document.documentElement.classList.add("mode-os");
    return () => document.documentElement.classList.remove("mode-os");
  }, []);

  return (
    <div
      className="relative min-h-screen selection:bg-(--selection-bg)"
      style={{ backgroundColor: "var(--bg)", color: "var(--fg)" }}
    >
      <Win12OS />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
