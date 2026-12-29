import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "I create elevating digital experiences that inspire and connect with people through development and design.";
const WORDS = STATEMENT.split(" ");

// Pinned statement: the line holds on screen while each word lights up with scroll.
export default function Role({ forwardedRef }) {
  const inner = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const words = inner.current.querySelectorAll("[data-word]");
    const tween = gsap.fromTo(
      words,
      { opacity: 0.15 },
      { opacity: 1, ease: "none", stagger: 0.1 }
    );
    const st = ScrollTrigger.create({
      trigger: inner.current,
      start: "center center",
      end: () => "+=" + window.innerHeight * (window.innerWidth < 768 ? 0.8 : 1.2),
      pin: true,
      scrub: 0.6,
      refreshPriority: 2,
      animation: tween,
    });
    return () => {
      st.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      ref={forwardedRef}
      id="about"
      aria-label="What I do"
      className="nav-change my-20 select-none md:my-[10%]"
    >
      <div ref={inner} className="flex min-h-[70svh] w-full items-center py-10">
        <h2 className="text-heading-1 font-medium leading-[1.15em] tracking-headings text-secondary-400 md:leading-[1.06em] 2xl:text-[5.5vw]">
          {WORDS.map((w, i) => (
            <span key={i}>
              <span data-word className="inline-block">
                {w}
              </span>{" "}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
