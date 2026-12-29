import { gsap } from "gsap";
import { useRef, useEffect } from "react";

export default function ServiceUi({ title, description, items }) {
  const serviceUi = useRef(null);
  const heading = useRef(null);
  const body = useRef(null);
  const services = useRef(null);
  const line = useRef(null);

  useEffect(() => {
    const blurIn = { opacity: 1, y: 0, filter: "blur(0px)", ease: "expo.out", duration: 1.4, clearProps: "filter" };
    const tl = gsap
      .timeline({
        scrollTrigger: { trigger: serviceUi.current, start: "150px bottom", toggleActions: "play none none none" },
      })
      .fromTo(heading.current, { filter: "blur(10px)" }, blurIn, 0)
      .fromTo(body.current, { filter: "blur(10px)" }, blurIn, 0.15)
      .to(line.current, { width: "100%", ease: "expo.inOut", duration: 1.5 }, 0.2)
      // Each skill rises in on its own, one after another.
      .fromTo(
        services.current.children,
        { opacity: 0, y: 40, filter: "blur(8px)" },
        { ...blurIn, duration: 1.1, stagger: 0.06, clearProps: "filter,transform" },
        0.3
      );
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div ref={serviceUi} className=" mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-24">
      <div className="space-y-6">
        <div className="space-y-3 2xl:space-y-10">
          <h3
            ref={heading}
            className="translate-y-10 text-heading-3 font-semibold leading-tight tracking-[-0.02em] opacity-0 2xl:text-7xl"
          >
            {title}
          </h3>
          <p ref={body} className="max-w-md translate-y-10 text-body-1 text-accent-100 opacity-0 xl:max-w-2xl 2xl:text-3xl">
            {description}
          </p>
        </div>
        <div ref={line} className="h-px w-0 bg-gradient-to-r from-accent-100/60 to-transparent md:hidden"></div>
      </div>

      <div
        ref={services}
        className="flex select-none flex-wrap gap-x-4 leading-[2.3rem] md:block text-secondary-500 md:leading-[2.5rem] lg:leading-[3.4rem]"
      >
        {items.map((item, index) => (
          <p
            key={index}
            className="w-fit font-general text-[1.625rem] md:text-special font-extrabold opacity-0 transition-[color,transform] duration-500 ease-apple hover:translate-x-2 hover:text-accent-300 2xl:text-7xl"
          >
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
