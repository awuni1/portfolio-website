import { useEffect, useRef } from "react";
import profileImg from "/src/assets/images/wuni.jpeg";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import Heading from "../ui/Heading";
import { prefersReducedMotion } from "../../lib/motion";

export default function About() {
  const profile = useRef(null);
  const frame = useRef(null);
  const aboutSection = useRef(null);
  const heading = useRef(null);
  const body = useRef(null);

  useEffect(() => {
    // Portrait opens from a smaller rounded window while the photo settles.
    const imgReveal = gsap
      .timeline({
        scrollTrigger: { trigger: frame.current, start: "top 85%", toggleActions: "play none none none" },
      })
      .fromTo(
        frame.current,
        { clipPath: "inset(10% 10% 10% 10% round 24px)" },
        { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.6, ease: "expo.out" }
      )
      .fromTo(profile.current, { scale: 1.25 }, { scale: 1.08, duration: 1.8, ease: "expo.out" }, 0);

    // Text sharpens into place.
    const textReveal = gsap
      .timeline({
        scrollTrigger: { trigger: aboutSection.current, start: "top 400px", toggleActions: "play none none none" },
      })
      .fromTo(
        heading.current,
        { filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", ease: "expo.out", duration: 1.4, clearProps: "filter" },
        0
      )
      .fromTo(
        body.current,
        { filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", ease: "expo.out", duration: 1.4, clearProps: "filter" },
        0.15
      );

    // Gentle parallax inside the frame while scrolling.
    let drift;
    if (!prefersReducedMotion) {
      drift = gsap.fromTo(
        profile.current,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }

    return () => {
      [imgReveal, textReveal, drift].forEach((t) => {
        t?.scrollTrigger?.kill();
        t?.kill();
      });
    };
  }, []);

  return (
    <section ref={aboutSection} aria-label="about me">
      <Heading number="01" title="about me" />
      <div className="mt-10 flex flex-col items-start gap-8 md:flex-row lg:gap-10 ">
        <div
          ref={frame}
          className="top-28 overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgba(14,14,12,0.45)] md:sticky md:w-1/2"
        >
          <img
            ref={profile}
            loading="lazy"
            className="aspect-square h-auto w-full scale-110 object-cover object-center will-change-transform md:aspect-auto"
            src={profileImg}
            width="600"
            height="800"
            alt="portrait image of Wuni Abdulai"
          />
        </div>
        <div className="top-20 sm:sticky md:top-28 lg:top-32 md:w-1/2">
          <div className="w-full space-y-4 2xl:space-y-10">
            <h3
              ref={heading}
              className="translate-y-10 text-heading-3 2xl:text-7xl font-semibold leading-tight tracking-[-0.02em] opacity-0"
            >
              A brief intro, who am I?
            </h3>
            <p ref={body} className=" translate-y-10 text-body-1 2xl:text-4xl text-accent-100 opacity-0">
              I am Wuni Abdulai, a full stack developer with a strong passion
              for Artificial Intelligence and software development. I enjoy
              building intelligent systems that solve real-world problems and
              enhance user experiences.
              <br></br>
              <br></br>
              My focus lies in creating efficient, scalable solutions through
              continuous learning and innovation. I am enthusiastic about
              applying AI to various domains and contributing to impactful
              tech projects.
              <br></br>
              <br></br>
              With a growth mindset and a commitment to excellence, I strive
              to make a meaningful difference through technology. Based in
              Kumasi, Ghana.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
