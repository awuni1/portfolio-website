// Shared motion/input preferences, read once at load.
const mq = (q) =>
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia(q).matches
    : false;

export const prefersReducedMotion = mq("(prefers-reduced-motion: reduce)");

// True on mouse/trackpad devices; false on phones and most tablets.
export const hasFinePointer = mq("(hover: hover) and (pointer: fine)");
