import { Variants } from "framer-motion";

export const colors = {
  background: "#0C0A09",
  surface: "#1C1917",
  surfaceElevated: "#292524",
  textPrimary: "#E7E5E4",
  textSecondary: "#A8A29E",
  textMuted: "#78716C",
  accent: "#CA8A04",
  borderSoft: "rgba(255, 255, 255, 0.08)",
  goldGlow: "rgba(202, 138, 4, 0.15)",
  success: "#4ade80",
  error: "#f87171",
};

export const easings = {
  luxury: [0.16, 1, 0.3, 1] as [number, number, number, number],
  snappy: [0.23, 1, 0.32, 1] as [number, number, number, number],
};

// Reusable Framer Motion Presets
export const motionPresets = {
  fadeUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
    transition: { duration: 0.7, ease: easings.luxury },
  } as Variants,

  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.6, ease: easings.luxury },
  } as Variants,

  staggerContainer: {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  } as Variants,

  hoverLift: {
    rest: { y: 0, scale: 1, boxShadow: "0px 0px 0px rgba(0,0,0,0)" },
    hover: { 
      y: -4, 
      scale: 1.01,
      boxShadow: "0 24px 50px -12px rgba(0, 0, 0, 0.5)",
      transition: { duration: 0.4, ease: easings.luxury }
    },
  } as Variants,
};
