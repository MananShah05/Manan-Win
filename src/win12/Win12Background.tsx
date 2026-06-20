import { useEffect, useState } from "react";
import { useTheme } from "../contexts/ThemeContext";

interface Win12BackgroundProps {
  preset?: number;
}

export function Win12Background({ preset = 1 }: Win12BackgroundProps) {
  const { isDark } = useTheme();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const animationStyle = (animationName: string, duration: string) => {
    if (reducedMotion) return {};
    return {
      animation: `${animationName} ${duration} ease-in-out infinite alternate`,
    };
  };

  // Define colors based on preset
  let color1 = "var(--aurora-1)";
  let color2 = "var(--aurora-3)";
  let color3 = "var(--aurora-2)";

  if (preset === 2) {
    // Neon Sunset
    color1 = "#d946ef"; // Fuchsia
    color2 = "#f43f5e"; // Rose
    color3 = "#6366f1"; // Indigo
  } else if (preset === 3) {
    // Northern Lights
    color1 = "#10b981"; // Emerald
    color2 = "#eab308"; // Yellow/Gold
    color3 = "#06b6d4"; // Cyan
  }

  const wallpaperUrl = isDark ? "/win11_bloom_dark.png" : "/win11_bloom_light.png";

  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden bg-cover bg-center transition-all duration-700 pointer-events-none"
      style={{
        backgroundImage: `url('${wallpaperUrl}')`,
        backgroundColor: "var(--color-base)",
      }}
    >
      {/* Aurora Blob 1 - Top Left / Center */}
      <div
        className="aurora-blob absolute"
        style={{
          width: "55vw",
          height: "55vw",
          minWidth: "450px",
          minHeight: "450px",
          top: "-15%",
          left: "-10%",
          backgroundColor: color1,
          mixBlendMode: "plus-lighter",
          filter: "blur(100px)",
          ...animationStyle("drift1", "38s"),
        }}
      />

      {/* Aurora Blob 2 - Bottom Right */}
      <div
        className="aurora-blob absolute"
        style={{
          width: "45vw",
          height: "45vw",
          minWidth: "350px",
          minHeight: "350px",
          bottom: "-10%",
          right: "-5%",
          backgroundColor: color2,
          mixBlendMode: "plus-lighter",
          filter: "blur(90px)",
          ...animationStyle("drift2", "45s"),
        }}
      />

      {/* Aurora Blob 3 - Top Right / Mid */}
      <div
        className="aurora-blob absolute"
        style={{
          width: "50vw",
          height: "50vw",
          minWidth: "400px",
          minHeight: "400px",
          top: "10%",
          right: "10%",
          backgroundColor: color3,
          mixBlendMode: "plus-lighter",
          filter: "blur(110px)",
          ...animationStyle("drift3", "32s"),
        }}
      />
    </div>
  );
}

export default Win12Background;
