import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Lenis from "@studio-freight/lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hasFinePointer, prefersReducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { href: "#about", label: "about" },
  { href: "#services", label: "services" },
  { href: "#works", label: "projects" },
];

export default function NavBar({ sectionRefs }) {
  const navBar = useRef(null);
  const cta = useRef(null);
  const menuBtn = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Shrink the bar once the page has scrolled a little.
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 40,
      end: "max",
      onToggle: (self) => setScrolled(self.isActive),
    });
    return () => st.kill();
  }, []);

  // Smooth scrolling: one Lenis instance, synced with ScrollTrigger, cleaned up on unmount.
  useEffect(() => {
    if (prefersReducedMotion) return;
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Slide the nav in once.
  useEffect(() => {
    const tween = gsap.to(navBar.current, {
      y: 0,
      duration: 1.6,
      delay: 0.4,
      ease: "power4.out",
    });
    return () => tween.kill();
  }, []);

  // Dark theme while dark sections are on screen. Created once, killed on unmount.
  // One controller for all dark sections, so jumping between them (e.g. via
  // nav links) can never leave a stale "light" animation winning.
  useEffect(() => {
    let dark = null;
    const apply = () => {
      const next = triggers.some((t) => t.isActive);
      if (next === dark) return;
      dark = next;
      // "auto" only replaces colour tweens, so the nav's slide-in isn't cancelled.
      const d = { duration: 0.6, ease: "power2.out", overwrite: "auto" };
      gsap.to(navBar.current, {
        ...d,
        color: next ? "#DDDDD5" : "#0E0E0C",
        backgroundColor: next ? "rgba(22,22,20,0.72)" : "rgba(250,250,249,0.72)",
        borderBottomColor: next ? "rgba(255,255,255,0.08)" : "rgba(14,14,12,0.08)",
      });
      gsap.to(cta.current, {
        ...d,
        backgroundColor: next ? "#D1D1C7" : "#262626",
        color: next ? "#0E0E0C" : "#E8E8E3",
      });
      gsap.to(".bg-secondary-100", { ...d, backgroundColor: next ? "#0E0E0C" : "#FAFAF9" });
      gsap.to("#mobile-menu", {
        ...d,
        backgroundColor: next ? "rgba(22,22,20,0.86)" : "rgba(250,250,249,0.82)",
      });
    };
    const triggers = sectionRefs.filter(Boolean).map((section) =>
      ScrollTrigger.create({
        trigger: section,
        start: "top 375px",
        end: "bottom 300px",
        onToggle: apply,
      })
    );
    return () => triggers.forEach((t) => t.kill());
  }, [sectionRefs]);

  // Magnetic "Let's Talk" button, mouse/trackpad only.
  useEffect(() => {
    const el = cta.current;
    if (!el || !hasFinePointer || prefersReducedMotion) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: "power3.out" });
    };
    const leave = () =>
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  // Mobile menu: close on Escape, return focus to the button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    // Tapping outside the menu closes it too.
    const onTap = (e) => {
      if (!navBar.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onTap);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onTap);
    };
  }, [open]);

  return (
    <header
      ref={navBar}
      style={{
        // Apple-style material: translucent tint + strong blur + boosted saturation + hairline.
        backgroundColor: "rgba(250,250,249,0.72)",
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)",
        borderBottom: "1px solid rgba(14,14,12,0.08)",
      }}
      className={`fixed top-0 z-50 flex w-full -translate-y-full items-center justify-between px-5 transition-[padding,box-shadow] duration-500 ease-apple md:px-10 xl:px-20 2xl:px-28 ${
        scrolled ? "py-1.5 md:py-2 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)]" : "py-2.5 md:py-4"
      }`}
    >
      <a href="#hero" aria-label="Wuni, back to top" className="z-50 flex min-h-[44px] items-center">
        <span className="font-general text-2xl font-extrabold uppercase tracking-tight 2xl:text-4xl">
          Wuni
        </span>
      </a>

      <nav aria-label="Main" className="flex items-center gap-3 font-grotesk text-body-3 md:gap-7 2xl:text-3xl">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="group relative hidden py-2 md:inline-block">
            <span>{l.label}</span>
            <span className="absolute bottom-1 left-0 h-[0.125em] w-0 rounded-full bg-current duration-300 ease-in-out group-hover:w-full group-focus-visible:w-full"></span>
          </a>
        ))}

        <a
          ref={cta}
          className={`button group relative !px-5 !py-2.5 md:!px-8 md:!py-3 transition-[padding] duration-500 ease-apple hover:bg-transparent ${
            scrolled ? "md:!py-2" : ""
          }`}
          href="#contact"
        >
          <span className="relative w-fit">
            <span className="absolute bottom-0 h-[0.15em] w-0 bg-secondary-700 opacity-90 duration-300 ease-out group-hover:w-full"></span>
            <span>Let&apos;s Talk.</span>
          </span>
        </a>

        {/* Mobile menu button */}
        <button
          ref={menuBtn}
          type="button"
          className="spring-press relative flex h-11 w-11 items-center justify-center rounded-full border border-current md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${
              open ? "rotate-45" : "-translate-y-[3px]"
            }`}
          />
          <span
            className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${
              open ? "-rotate-45" : "translate-y-[3px]"
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu panel (always rendered so the dark-theme trigger can style it) */}
      <div
        id="mobile-menu"
        style={{
          backgroundColor: "rgba(250,250,249,0.82)",
          backdropFilter: "saturate(180%) blur(24px)",
          WebkitBackdropFilter: "saturate(180%) blur(24px)",
        }}
        className={`absolute left-0 right-0 top-full origin-top border-b border-black/5 px-5 pb-6 pt-2 shadow-[0_24px_40px_-24px_rgba(0,0,0,0.3)] transition-all duration-500 ease-apple md:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <ul className="flex flex-col">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-current/10 py-4 font-general text-3xl font-medium uppercase"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
