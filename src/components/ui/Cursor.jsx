import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { hasFinePointer, prefersReducedMotion } from "../../lib/motion";

// Custom cursor: mouse/trackpad only, never on touch, off for reduced motion.
// Position updates go through gsap.quickTo, so mouse movement never re-renders React.
const ENABLED = hasFinePointer && !prefersReducedMotion;

export default function Cursor() {
  const curs = useRef(null);
  const svg = useRef(null);

  useEffect(() => {
    if (!ENABLED) return;
    const el = curs.current;
    document.documentElement.classList.add("has-custom-cursor");
    gsap.set(el, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(el, "x", { duration: 0.15, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.15, ease: "power3.out" });

    const grow = gsap
      .timeline({ paused: true })
      .to(el, { width: 112, height: 112, duration: 0.35, ease: "expo.out" })
      .to(svg.current, { opacity: 1, width: 96, height: 96, duration: 0.35 }, 0);

    const move = (e) => {
      gsap.set(el, { opacity: 1 });
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const hide = () => gsap.to(el, { opacity: 0, duration: 0.2 });

    // Event delegation: works for project cards rendered or re-filtered later.
    const over = (e) => {
      if (e.target.closest(".img")) grow.play();
    };
    const out = (e) => {
      const from = e.target.closest(".img");
      if (from && !from.contains(e.relatedTarget)) grow.reverse();
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.documentElement.addEventListener("pointerleave", hide);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.documentElement.removeEventListener("pointerleave", hide);
      grow.kill();
    };
  }, []);

  if (!ENABLED) return null;

  return (
    <div
      ref={curs}
      aria-hidden="true"
      className="cursor pointer-events-none fixed left-0 top-0 z-[999] flex h-3 w-3 items-center justify-center rounded-full bg-secondary-600 opacity-0 will-change-transform"
    >
      <svg
        ref={svg}
        xmlns="http://www.w3.org/2000/svg"
        className="scale-50 opacity-0"
        width="24"
        height="24"
        viewBox="0 0 24 24"
      >
        <path
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M6 19L19 6m0 0v12.48M19 6H6.52"
        />
      </svg>
    </div>
  );
}
