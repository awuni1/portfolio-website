import { useRef } from "react";
import { hasFinePointer, prefersReducedMotion } from "../../lib/motion";

const TECH_COLORS = {
  React: "#61DAFB",
  "React Native": "#61DAFB",
  "Next.js": "#111111",
  Nextjs: "#111111",
  TailwindCSS: "#06B6D4",
  "Tailwind CSS": "#06B6D4",
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  "Node.js": "#5FA04E",
  Python: "#3776AB",
  Django: "#0C4B33",
  Firebase: "#FFCA28",
  PostgreSQL: "#336791",
  MySQL: "#4479A1",
  "Spring Boot": "#6DB33F",
  "ChatGPT API": "#10A37F",
  HTML: "#E34F26",
  CSS: "#1572B6",
  GSAP: "#88CE02",
  Figma: "#F24E1E",
  Webflow: "#4353FF",
  Expo: "#000020",
};

function colorFor(tool) {
  const key = Object.keys(TECH_COLORS).find(
    (k) => k.toLowerCase() === tool.trim().toLowerCase()
  );
  return key ? TECH_COLORS[key] : "#8C8C73";
}

const SPRING = "transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)";

export default function Projects({ name, img, alt, type, link, year, tools, device = "laptop" }) {
  const cardRef = useRef(null);
  const hasLink = link && link !== "#";
  const tilt = hasFinePointer && !prefersReducedMotion;

  const handleMove = (e) => {
    const card = cardRef.current;
    if (!card || !tilt) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transition = "transform 0.25s ease-out";
    card.style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  };

  // Spring back with a slight overshoot.
  const handleLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = SPRING;
    card.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg) translateY(0)";
  };

  const toolList = tools.split("•").map((t) => t.trim()).filter(Boolean);

  // Cards without a live link render as a non-clickable figure, not a dead link.
  const Card = hasLink ? "a" : "div";
  const linkProps = hasLink
    ? {
        href: link,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": `${name}, opens live site in a new tab`,
      }
    : {};

  const overlay = hasLink && (
    <div
      className={`pointer-events-none absolute inset-0 flex items-end justify-end p-2.5 duration-500 ease-apple sm:p-6 group-hover:opacity-100 group-focus-visible:opacity-100 ${
        hasFinePointer ? "opacity-0" : "opacity-100"
      }`}
      style={{ background: "linear-gradient(to top, rgba(14,14,12,0.55) 0%, rgba(14,14,12,0) 50%)" }}
    >
      <span className="rounded-full border border-white/30 bg-black/50 sm:bg-white/10 px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-wider text-white sm:px-4 sm:py-2 sm:text-xs sm:tracking-widest backdrop-blur-md">
        View live ↗
      </span>
    </div>
  );

  const image = (cls) => (
    <img
      loading="lazy"
      decoding="async"
      className={`${cls} duration-700 ease-apple ${hasLink ? "group-hover:scale-[1.04]" : ""}`}
      src={img}
      alt={alt}
      width="800"
      height="500"
    />
  );

  return (
    <article>
      <Card
        {...linkProps}
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`${hasLink ? "img" : ""} group relative block w-full`}
        style={{ transformStyle: "preserve-3d", transition: SPRING }}
      >
        {device === "laptop" ? (
          <div className="px-[4%] pt-[2%]">
            <div className="device-laptop">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-black">
                {image("h-full w-full object-cover object-top")}
                {overlay}
              </div>
            </div>
            <div className="device-laptop-base" />
          </div>
        ) : (
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{ boxShadow: "0 30px 60px -20px rgba(0,0,0,0.35), 0 10px 20px -10px rgba(0,0,0,0.2)" }}
          >
            {image("h-auto w-full")}
            {overlay}
          </div>
        )}
      </Card>

      <div className="mt-5 md:mt-6">
        <div className="mb-3 flex flex-wrap gap-2">
          <p className="rounded-full border border-secondary-600 bg-transparent px-4 py-1 font-mono text-body-4 text-secondary-600 2xl:text-xl">
            {year}
          </p>
          {toolList.map((tool) => (
            <span
              key={tool}
              className="flex items-center gap-1.5 rounded-full border border-secondary-600/60 bg-transparent px-3 py-1 font-mono text-body-4 text-secondary-500 2xl:text-xl"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: colorFor(tool) }} />
              {tool}
            </span>
          ))}
        </div>
        <div className="space-y-1 2xl:space-y-3">
          <h3 className="text-works-title font-semibold uppercase tracking-headings text-primary-200 2xl:text-4xl">
            {name}
          </h3>
          <p className="text-body-2 font-light text-primary-400 2xl:text-2xl">{type}</p>
        </div>
      </div>
    </article>
  );
}
