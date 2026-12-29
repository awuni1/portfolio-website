import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useEffect, useState } from "react";
import heroImg from "/src/assets/images/heroimg.webp";
import { hasFinePointer, prefersReducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollTrigger);

const ROLES = ["Mobile Developer", "Full Stack Developer"];
const ROLES_BOTTOM = ["Web Developer", "Mobile Developer", "Full Stack Developer"];

// Swap a role label with a soft blur, Apple-style.
function swap(el, update) {
  gsap.to(el, {
    opacity: 0,
    y: -8,
    filter: "blur(6px)",
    duration: 0.35,
    ease: "power2.in",
    onComplete: () => {
      update();
      gsap.fromTo(
        el,
        { opacity: 0, y: 8, filter: "blur(6px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5, ease: "power3.out" }
      );
    },
  });
}

export default function Hero() {
  const section = useRef(null);
  const img = useRef(null);
  const imgContainer = useRef(null);
  const titles = useRef([]);
  const rows = useRef([]);
  const scrollLine = useRef(null);
  const scroll = useRef(null);
  const subtitleRef = useRef(null);
  const subtitleBottomRef = useRef(null);
  const card = useRef(null);
  const cardWrap = useRef(null);
  const badge = useRef(null);
  const imgWrap = useRef(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleBottomIdx, setRoleBottomIdx] = useState(0);

  // Intro: image settles, lines rise one after another, card floats up.
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.fromTo(imgContainer.current, { scale: 1.25, opacity: 0 }, { scale: 1, opacity: 1, duration: 2 })
      .fromTo(img.current, { scale: 1.6 }, { scale: 1.1, duration: 2.2 }, 0)
      .to(titles.current, { y: 0, duration: 1.4, stagger: 0.12 }, 0.35)
      .fromTo(
        card.current,
        { y: 40, opacity: 0, filter: "blur(10px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, clearProps: "filter" },
        0.9
      )
      .fromTo(badge.current, { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.5)
      .fromTo(scroll.current, { opacity: 0 }, { opacity: 1, duration: 1 }, 1.2);

    const loop = gsap.timeline({ repeat: -1 }).from(scrollLine.current, {
      translateX: -40,
      duration: 1.5,
      ease: "power4.inOut",
    });
    return () => {
      tl.kill();
      loop.kill();
    };
  }, []);

  // Scroll: the three lines drift apart, the image pushes back and fades.
  useEffect(() => {
    if (prefersReducedMotion) return;
    const st = { trigger: section.current, start: "top top", end: "bottom top", scrub: 0.6 };
    const tl = gsap.timeline({ scrollTrigger: st });
    tl.to(rows.current[0], { xPercent: -12, ease: "none" }, 0)
      .to(rows.current[1], { xPercent: 12, ease: "none" }, 0)
      .to(rows.current[2], { xPercent: -18, ease: "none" }, 0)
      .fromTo(imgWrap.current, { scale: 1, opacity: 1 }, { scale: 0.86, opacity: 0.3, ease: "none" }, 0)
      // No opacity here: fading a wrapper switches off the glass blur inside it.
      .fromTo(cardWrap.current, { yPercent: 0 }, { yPercent: -40, ease: "none" }, 0);
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  // Depth: layers follow the cursor at different speeds (mouse/trackpad only).
  useEffect(() => {
    if (!hasFinePointer || prefersReducedMotion) return;
    const el = section.current;
    const layers = [
      { node: imgContainer.current, depth: -18 },
      { node: rows.current[0], depth: 10 },
      { node: rows.current[1], depth: 22 },
      { node: rows.current[2], depth: 34 },
      { node: cardWrap.current, depth: 14 },
    ].filter((l) => l.node);
    const movers = layers.map(({ node, depth }) => ({
      depth,
      x: gsap.quickTo(node, "x", { duration: 1.2, ease: "power3.out" }),
      y: gsap.quickTo(node, "y", { duration: 1.2, ease: "power3.out" }),
    }));
    const move = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      movers.forEach((m) => {
        m.x(nx * m.depth);
        m.y(ny * m.depth * 0.6);
      });
    };
    const leave = () => movers.forEach((m) => (m.x(0), m.y(0)));
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  // Rotating roles.
  useEffect(() => {
    const id = setInterval(() => swap(subtitleRef.current, () => setRoleIdx((i) => (i + 1) % ROLES.length)), 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let intervalId;
    const startDelay = setTimeout(() => {
      intervalId = setInterval(
        () => swap(subtitleBottomRef.current, () => setRoleBottomIdx((i) => (i + 1) % ROLES_BOTTOM.length)),
        2800
      );
    }, 1400);
    return () => {
      clearTimeout(startDelay);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <section
      ref={section}
      id="hero"
      className="hero relative flex min-h-[100svh] w-full select-none flex-col items-center justify-center overflow-hidden pb-[150px] pt-[128px] sm:h-[100svh] sm:min-h-[480px] sm:pb-[150px] sm:pt-[160px]"
      aria-label="hero"
    >
      {/* Soft ambient light behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 45%, rgba(255,255,255,0.9) 0%, rgba(250,250,249,0) 70%)",
        }}
      />

      {/* Availability badge: clear glass over the top edge of the image */}
      <a
        ref={badge}
        href="#contact"
        className="glass badge-live absolute top-[80px] z-20 inline-flex h-11 items-center gap-2.5 rounded-full px-5 text-[0.9375rem] font-medium text-accent-400 opacity-0 sm:top-[104px] 2xl:top-[124px] 2xl:h-14 2xl:px-7 2xl:text-xl"
      >
        <span className="relative inline-flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
        </span>
        Available for work
      </a>

      <div className="relative z-10 flex w-full flex-col items-center hero-title font-general font-bold uppercase tracking-headings text-accent-300">
        <div ref={(el) => (rows.current[0] = el)} className="will-change-transform">
          <div className="title">
            <h1 ref={(el) => (titles.current[0] = el)} className="translate-y-96 overflow-visible">
              Hey, I&apos;m Wuni
            </h1>
          </div>
        </div>
        <div ref={(el) => (rows.current[1] = el)} className="will-change-transform">
          <div className="title">
            <p
              aria-hidden="true"
              ref={(el) => (titles.current[1] = el)}
              className="hero-outline translate-y-96 overflow-visible font-general font-bold tracking-headings text-transparent"
            >
              Hey, I&apos;m Wuni
            </p>
          </div>
        </div>
        <div ref={(el) => (rows.current[2] = el)} className="will-change-transform">
          <div className="title">
            <p aria-hidden="true" ref={(el) => (titles.current[2] = el)} className="translate-y-96 font-general font-bold tracking-headings">
              Hey, I&apos;m Wuni
            </p>
          </div>
        </div>
      </div>

      {/* Cycling role card: frosted glass */}
      <div ref={cardWrap} className="absolute bottom-[80px] sm:bottom-[6%] left-0 right-0 z-20 flex w-full justify-center px-4 sm:px-0">
        <div
          ref={card}
          className="glass-frosted min-w-[300px] rounded-2xl px-6 py-4 opacity-0 sm:min-w-[340px]"
        >
          <div className="mb-2.5 flex items-center gap-3">
            <span className="relative inline-flex h-2 w-2 flex-shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </span>
            <span ref={subtitleRef} className="font-mono text-sm tracking-wide text-accent-300">
              <span className="text-secondary-600">{"// "}</span>
              {ROLES[roleIdx]}
            </span>
          </div>
          <div className="my-2 h-px w-full bg-gradient-to-r from-transparent via-secondary-500/50 to-transparent"></div>
          <div ref={subtitleBottomRef} className="mt-2.5 block pl-5 font-mono text-sm tracking-wide text-accent-300">
            <span className="text-secondary-600">{"// "}</span>
            {ROLES_BOTTOM[roleBottomIdx]}
          </div>
        </div>
      </div>

      <div ref={imgWrap} className="pointer-events-none absolute inset-x-0 bottom-[112px] top-[102px] flex items-center justify-center sm:bottom-[64px] sm:top-[126px] 2xl:top-[152px]">
      <div
        ref={imgContainer}
        className="mx-auto h-full w-[84%] overflow-hidden rounded-2xl opacity-0 shadow-[0_40px_120px_-40px_rgba(14,14,12,0.25)] sm:w-[55%] will-change-transform"
      >
        <img
          ref={img}
          className="h-full w-full rounded-2xl object-cover opacity-50"
          src={heroImg}
          alt=""
          fetchpriority="high"
        />
      </div>
      </div>

      <div
        ref={scroll}
        aria-hidden="true"
        className="absolute bottom-36 right-0 hidden flex-col items-center justify-center space-y-8 opacity-0 sm:flex"
      >
        <span className="rotate-90 text-body-3">scroll</span>
        <div className="relative h-1 w-10 rotate-90 overflow-hidden">
          <span ref={scrollLine} className="absolute h-[0.08em] w-10 translate-x-10 bg-accent-300"></span>
        </div>
      </div>
    </section>
  );
}
