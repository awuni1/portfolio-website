export default function Footer() {
  // Smooth scroll back to the top (Lenis follows native smooth scrolling).
  function toTop() {
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <footer className="mx-5 mt-6 md:mt-14 flex items-center justify-between border-t border-accent-300/10 pb-24 pt-5 md:pb-6 md:pt-6 text-body-4 md:mx-10 md:text-body-3 xl:mx-20 2xl:mx-28">
      <div className="flex flex-col justify-between gap-1 md:w-[62.5vw] md:flex-row lg:w-[57.5vw]">
        <div className="flex space-x-1">
          <span>&copy;</span>
          <span>{new Date().getFullYear()}</span>
          <span className="font-extrabold uppercase 2xl:text-body-1">Wuni Abdulai</span>
        </div>
        <div>
          <span className="text-body-4 text-secondary-700 2xl:text-body-1">stay humbly, code boldly.</span>
        </div>
      </div>
      <button
        onClick={toTop}
        className="spring-press group flex w-fit items-center gap-3 whitespace-nowrap min-h-[44px] rounded-full border border-accent-300/[0.15] bg-white/50 py-2 pl-4 pr-2 backdrop-blur-md transition-colors duration-300 hover:bg-accent-300 hover:text-[#FAFAF9] 2xl:text-body-1"
      >
        <span className="font-extrabold uppercase">Back to top</span>
        <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-accent-300 text-[#FAFAF9] transition-colors duration-300 group-hover:bg-[#FAFAF9] group-hover:text-accent-300">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 transition-transform duration-500 ease-apple group-hover:-translate-y-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </span>
      </button>
    </footer>
  );
}
