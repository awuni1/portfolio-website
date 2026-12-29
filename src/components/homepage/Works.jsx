import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mansa from "/src/assets/images/mansa-to-mansa.webp";
import aniwa from "/src/assets/images/aniwa.webp";
import bihr from "/src/assets/images/bihr.webp";
import fenton from "/src/assets/images/fenton.webp";
import learnova from "/src/assets/images/learnovate.jpeg";
import mansaAdmin from "/src/assets/images/mansa-admin-login.webp";
// import gasppy from "/src/assets/images/gasppy-clean.webp";
import akumai from "/src/assets/images/akumai.webp";
import Projects from "../ui/Projects";
import Heading from "../ui/Heading";

const PROJECTS = [
  {
    id: "aniwa",
    layout: "col-span-1 md:col-span-12",
    category: "Full-stack",
    props: {
      link: "https://aniwa-wine.vercel.app",
      img: aniwa,
      alt: "Aniwa deforestation monitoring platform for Ghana",
      name: "Aniwa — Deforestation Monitoring (NASA Space Apps 2026)",
      type: "Full Stack Development • On-device AI",
      year: "2026",
      tools: "NASA Earth Data • On-device AI • Telegram Alerts",
    },
  },
  {
    id: "mansa",
    layout: "col-span-1 md:col-span-12",
    category: "Full-stack",
    props: {
      link: "https://mansa-to-mansa.org",
      img: mansa,
      alt: "Mansa-to-Mansa website mockup",
      name: "Mansa-to-Mansa Website",
      type: "Full Stack Development",
      year: "2025",
      tools: "React • Node.js • TailwindCSS",
    },
  },
  {
    id: "bihr",
    layout: "col-span-1 pt-0 md:col-span-7 md:pt-16",
    category: "Frontend",
    props: {
      link: "https://www.bihr-gh.org/",
      img: bihr,
      alt: "BridgeCare Institute for Health Research website mockup",
      name: "BridgeCare Institute for Health Research",
      type: "Frontend Development",
      year: "2026",
      tools: "Next.js",
    },
  },
  {
    id: "mansa-admin",
    layout: "col-span-1 pt-0 md:col-span-5 md:pt-80",
    category: "Full-stack",
    props: {
      link: "#",
      img: mansaAdmin,
      alt: "Mansa Admin System mockup",
      name: "Mansa Admin System",
      type: "Full Stack Development",
      year: "2025",
      tools: "React • Django • PostgreSQL",
    },
  },
  {
    id: "fenton",
    layout: "col-span-1 h-fit pt-0 md:col-span-8 md:pt-20",
    category: "Frontend",
    props: {
      link: "https://mykefentongfc.com/",
      img: fenton,
      alt: "Fenton Global International website homepage",
      name: "Fenton Global International",
      type: "Frontend Development",
      year: "2026",
      tools: "Next.js",
    },
  },
  // Hidden for now. To restore: uncomment this and its import, and set Fenton back to md:col-span-12.
  // {
  //   id: "gasppy",
  //   layout: "col-span-1 h-fit pt-0 md:col-span-8 md:pt-20",
  //   category: "Frontend",
  //   props: {
  //     link: "#",
  //     img: gasppy,
  //     alt: "Gassppy website mockup",
  //     name: "Gassppy Website",
  //     type: "Frontend Development",
  //     year: "2026–Present",
  //     tools: "React • TailwindCSS",
  //   },
  // },
  {
    id: "learnova",
    layout: "col-span-1 h-fit md:col-span-4",
    category: "Mobile",
    props: {
      device: "none",
      link: "#",
      img: learnova,
      alt: "Learnova smart learning app mockup",
      name: "Learnova — Smart Learning App",
      type: "Project Management • Mobile App Development",
      year: "2025",
      tools: "React Native • Spring Boot • Firebase • PostgreSQL • ChatGPT API",
    },
  },
  {
    id: "akumai",
    layout: "col-span-1 pt-0 md:col-span-12",
    category: "Frontend",
    props: {
      link: "https://akumaiacademy.com",
      img: akumai,
      alt: "Akumai Memorial Academy website mockup",
      name: "Akumai Memorial Academy",
      type: "Frontend Development",
      year: "2026",
      tools: "Next.js • TailwindCSS",
    },
  },
];

const FILTERS = ["All", "Frontend", "Mobile", "Full-stack"];

export default function Works({ forwardedRef }) {
  const [active, setActive] = useState("All");
  const grid = useRef(null);
  const segment = useRef(null);
  const indicator = useRef(null);
  const firstRun = useRef(true);

  const visible =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active);

  // Cards rise in from a soft blur as they scroll into view.
  useEffect(() => {
    const cards = grid.current.querySelectorAll("[data-card]");
    gsap.set(cards, { opacity: 0, y: 80, filter: "blur(10px)" });
    const triggers = ScrollTrigger.batch(cards, {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.3,
          stagger: 0.12,
          ease: "expo.out",
          clearProps: "filter,transform",
        }),
    });
    return () => triggers.forEach((t) => t.kill());
  }, []);

  // After a filter change, the remaining cards re-settle quickly.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const cards = grid.current.querySelectorAll("[data-card]");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 30, filter: "blur(8px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.07, ease: "expo.out", clearProps: "filter,transform" }
    );
    ScrollTrigger.refresh();
  }, [active]);

  // Segmented control: the highlight glides to the selected option.
  useLayoutEffect(() => {
    const move = () => {
      const btn = segment.current?.querySelector('[aria-pressed="true"]');
      if (!btn) return;
      gsap.to(indicator.current, { x: btn.offsetLeft, width: btn.offsetWidth, duration: 0.55, ease: "expo.out" });
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [active]);

  return (
    <section
      ref={forwardedRef}
      id="works"
      className="nav-change overflow-hidden my-[10%]"
    >
      <Heading number="03" title="Projects" />

      {/* Filter: Apple-style segmented control */}
      <div className="mt-10 flex justify-center">
        <div
          ref={segment}
          role="group"
          aria-label="Filter projects"
          className="relative flex w-full max-w-full sm:w-auto rounded-full border border-secondary-600/30 bg-secondary-600/10 p-1 backdrop-blur-xl"
        >
          <span
            ref={indicator}
            aria-hidden="true"
            className="absolute bottom-1 left-0 top-1 rounded-full bg-secondary-200 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.6)]"
          />
          {FILTERS.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative z-10 min-h-[44px] flex-auto whitespace-nowrap rounded-full px-2 py-2 font-mono text-[0.6875rem] uppercase tracking-wide sm:text-body-4 sm:tracking-widest transition-colors duration-300 sm:px-5 2xl:text-2xl ${
                  isActive ? "text-accent-400" : "text-secondary-500 hover:text-secondary-300"
                }`}
                aria-pressed={isActive}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={grid} className="mt-12 grid grid-cols-1 gap-16 gap-y-14 md:gap-y-10 md:grid-cols-12">
        {visible.map((p) => (
          <div key={p.id} data-card className={p.layout}>
            <Projects {...p.props} />
          </div>
        ))}
      </div>
    </section>
  );
}
