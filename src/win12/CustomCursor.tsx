import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Trailing ring spring
  const ringSpring = { damping: 25, stiffness: 180, mass: 0.5 };
  const ringX = useSpring(mouseX, ringSpring);
  const ringY = useSpring(mouseY, ringSpring);

  // Trail spring (ghost)
  const trailSpring = { damping: 18, stiffness: 100, mass: 0.8 };
  const trailX = useSpring(mouseX, trailSpring);
  const trailY = useSpring(mouseY, trailSpring);

  // Velocity tracking for stretch effect
  const prevPos = useRef({ x: -100, y: -100 });
  const velocity = useMotionValue(0);
  const smoothVelocity = useSpring(velocity, { damping: 30, stiffness: 200 });

  // Scale the core cursor based on velocity (stretch effect)
  const coreScaleX = useTransform(smoothVelocity, [0, 40], [1, 1.6]);
  const coreScaleY = useTransform(smoothVelocity, [0, 40], [1, 0.7]);

  // Rotation based on movement direction
  const angle = useMotionValue(0);
  const smoothAngle = useSpring(angle, { damping: 40, stiffness: 200 });

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mouseX.set(x);
      mouseY.set(y);
      if (!visible) setVisible(true);

      // Calculate velocity
      const dx = x - prevPos.current.x;
      const dy = y - prevPos.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);
      velocity.set(Math.min(speed, 60));

      // Calculate angle of movement for rotation
      if (speed > 2) {
        const deg = Math.atan2(dy, dx) * (180 / Math.PI);
        angle.set(deg);
      }

      prevPos.current = { x, y };

      // Check if hovering over clickable element
      const target = e.target as HTMLElement;
      const isClickable = target.closest(
        "a, button, [role='button'], input, textarea, select, [data-clickable]"
      );
      setHovering(!!isClickable);
    };

    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);
    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, visible, velocity, angle]);

  // Respect prefers-reduced-motion and pointer coarse (touch screen)
  const [disabled, setDisabled] = useState(true);
  useEffect(() => {
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    setDisabled(isReduced || isTouch);
  }, []);

  if (disabled || !visible) return null;

  return (
    <>
      {/* Core cursor — diamond shape that stretches with velocity */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          scaleX: hovering ? 0.6 : coreScaleX,
          scaleY: hovering ? 0.6 : coreScaleY,
          rotate: hovering ? 0 : smoothAngle,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            backgroundColor: "var(--color-accent)",
            transform: "rotate(45deg)",
            borderRadius: hovering ? "50%" : "2px",
            boxShadow: `0 0 8px var(--accent-glow), 0 0 16px var(--accent-glow)`,
            transition: "border-radius 0.25s ease, width 0.25s ease, height 0.25s ease",
          }}
        />
      </motion.div>

      {/* Trailing ring — morphs into filled pill on hover */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: hovering ? 48 : pressed ? 28 : 34,
            height: hovering ? 48 : pressed ? 28 : 34,
            borderRadius: "50%",
            opacity: hovering ? 0.9 : 0.6,
          }}
          transition={{ type: "spring", damping: 22, stiffness: 300 }}
          style={{
            border: hovering
              ? "none"
              : "1.5px solid color-mix(in srgb, var(--color-accent) 35%, transparent)",
            backgroundColor: hovering
              ? "color-mix(in srgb, var(--color-accent) 12%, transparent)"
              : "transparent",
            backdropFilter: hovering ? "blur(4px)" : "none",
            boxShadow: hovering
              ? "0 0 20px var(--accent-glow), inset 0 0 12px var(--accent-glow)"
              : "none",
          }}
        />
      </motion.div>

      {/* Accent trail — fading ghost that follows further behind */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9997]"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: "var(--color-accent)",
            opacity: 0.15,
            filter: "blur(4px)",
          }}
        />
      </motion.div>
    </>
  );
}

export default CustomCursor;
