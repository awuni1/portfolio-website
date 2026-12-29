import { Icon } from "@iconify/react";
import { useEffect, useState, useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import Heading from "../ui/Heading";
import { hasFinePointer, prefersReducedMotion } from "../../lib/motion";

const EMAIL = "Wuniabdulai19@gmail.com";

export default function Contact() {
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Accra" })
  );
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errors, setErrors] = useState({});

  const heading = useRef(null);
  const body = useRef(null);
  const contactSection = useRef(null);
  const sendBtn = useRef(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: contactSection.current,
      start: "180px bottom",
      animation: gsap
        .timeline()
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
        )
        .fromTo(
          "#contact form, #contact [data-details]",
          { opacity: 0, y: 40, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", ease: "expo.out", duration: 1.4, stagger: 0.15, clearProps: "filter,transform" },
          0.3
        ),
      toggleActions: "play none none none",
    });
    ScrollTrigger.refresh();
  }, [contactSection]);

  useEffect(() => {
    const id = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Accra" })
      );
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Magnetic Send button
  useEffect(() => {
    const el = sendBtn.current;
    if (!el || !hasFinePointer || prefersReducedMotion) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(el, {
        x: x * 0.25,
        y: y * 0.25,
        duration: 0.4,
        ease: "power3.out",
      });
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

  const handleCopy = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const validate = (data) => {
    const errs = {};
    if (!data.name?.trim()) errs.name = "Name is required";
    if (!data.email?.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      errs.email = "Please enter a valid email";
    if (!data.message?.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed");
      setStatus("success");
      e.target.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section
      id="contact"
      className="my-[10%] overflow-hidden pb-10 md:pb-20"
      aria-label="contact me"
    >
      <Heading number="04" title="Contact" />
      <div
        ref={contactSection}
        className="mt-10 flex flex-col gap-14 md:grid md:grid-cols-6 md:px-12"
      >
        <div className="col-span-4">
          <h3
            ref={heading}
            className="max-w-xl 2xl:max-w-4xl text-[clamp(1.5rem,7.6vw,2rem)] sm:text-heading-3 2xl:text-7xl font-semibold leading-tight translate-y-10 opacity-0"
          >
            <span className="block font-general">Have an awesome idea?</span>{" "}
            <span className="block font-general">Let&apos;s bring it to life.</span>
          </h3>
          <p
            ref={body}
            className="mt-4 max-w-md 2xl:max-w-2xl text-body-2 2xl:text-4xl text-accent-100 translate-y-10 opacity-0 flex items-center gap-3"
          >
            <span className="relative inline-flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500"></span>
            </span>
            Available for work.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-10 font-grotesk"
            noValidate
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
              <div className="relative z-0">
                <input
                  type="text"
                  autoComplete="name"
                  autoCapitalize="words"
                  id="name"
                  name="name"
                  className="peer block w-full appearance-none border-0 border-b border-accent-100 bg-transparent px-0 py-2.5 focus:outline-none focus:ring-0"
                  placeholder=" "
                />
                <label
                  htmlFor="name"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 2xl:text-body-2 text-secondary-600 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75"
                >
                  Your name
                </label>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-accent-400 transition-transform duration-700 ease-apple peer-focus:scale-x-100"
                />
                {errors.name && (
                  <p className="absolute -bottom-6 left-0 font-mono text-xs text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="relative z-0">
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  name="email"
                  id="email"
                  className="peer block w-full appearance-none border-0 border-b border-accent-100 bg-transparent px-0 py-2.5 focus:outline-none focus:ring-0"
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 2xl:text-body-2 text-secondary-600 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75"
                >
                  Your email
                </label>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-accent-400 transition-transform duration-700 ease-apple peer-focus:scale-x-100"
                />
                {errors.email && (
                  <p className="absolute -bottom-6 left-0 font-mono text-xs text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>
              <div className="relative z-0 sm:col-span-2">
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="peer block w-full appearance-none border-0 border-b border-accent-100 bg-transparent px-0 py-2.5 focus:outline-none focus:ring-0"
                  placeholder=" "
                ></textarea>
                <label
                  htmlFor="message"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 2xl:text-body-2 text-secondary-600 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75"
                >
                  Your message
                </label>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-accent-400 transition-transform duration-700 ease-apple peer-focus:scale-x-100"
                />
                {errors.message && (
                  <p className="absolute -bottom-6 left-0 font-mono text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                ref={sendBtn}
                type="submit"
                disabled={status === "loading"}
                className="button spring-press group relative border shadow-[0_12px_30px_-14px_rgba(14,14,12,0.7)] duration-200 hover:border-accent-400 hover:bg-transparent hover:shadow-none disabled:opacity-60"
              >
                <span className="relative flex items-center gap-2">
                  {status === "loading" && (
                    <span className="h-3 w-3 animate-spin rounded-full border-2 border-secondary-200 border-t-transparent"></span>
                  )}
                  <span className="absolute bottom-0 h-[0.1em] w-0 bg-secondary-700 opacity-90 duration-300 ease-out group-hover:w-full"></span>
                  <span className="group-hover:text-accent-400">
                    {status === "loading"
                      ? "Sending…"
                      : status === "success"
                      ? "Sent ✓"
                      : "Send Message"}
                  </span>
                </span>
              </button>
              {status === "success" && (
                <span className="font-mono text-sm text-green-600">
                  Thanks — I&apos;ll get back to you soon.
                </span>
              )}
              {status === "error" && (
                <span className="font-mono text-sm text-red-600">
                  Something went wrong. Try emailing me directly.
                </span>
              )}
            </div>
          </form>
        </div>
        <div
          data-details
          className="col-span-2 grid h-fit grid-cols-1 gap-x-4 gap-y-8 rounded-3xl border border-white/80 bg-white/[0.55] p-6 md:p-7 text-accent-300 shadow-[0_12px_30px_-22px_rgba(14,14,12,0.4)] md:shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_30px_70px_-35px_rgba(14,14,12,0.35)] backdrop-blur-2xl backdrop-saturate-150 sm:grid-cols-2 md:grid-cols-1 md:gap-y-10 2xl:p-12"
        >
          <div className="space-y-3 ">
            <h4 className="text-body-1 2xl:text-4xl font-semibold">
              Contact Details
            </h4>
            <div className="flex flex-col space-y-3 text-body-2 2xl:text-2xl">
              <button
                onClick={handleCopy}
                className="group relative flex min-h-[44px] w-fit max-w-full items-center gap-2 cursor-pointer text-left"
                aria-label="Copy email to clipboard"
              >
                <span className="min-w-0 break-all">{EMAIL}</span>
                <Icon
                  icon={copied ? "mdi:check-circle" : "mdi:content-copy"}
                  className={`flex-shrink-0 ${copied ? "text-green-600" : "text-secondary-600"}`}
                />
                <span className="absolute -bottom-0 left-0 h-[0.12em] w-0 rounded-full bg-secondary-600 duration-300 ease-in-out group-hover:w-full"></span>
                {copied && (
                  <span className="absolute -top-9 left-0 animate-fadeInUp rounded-full bg-accent-400/[0.85] px-3 py-1.5 font-mono text-xs text-[#FAFAF9] shadow-lg backdrop-blur-md [animation-duration:300ms]">
                    Copied!
                  </span>
                )}
              </button>
            </div>
          </div>
          <div className="space-y-3 ">
            <h4 className="text-body-1 2xl:text-4xl font-semibold">
              My Digital Spaces
            </h4>
            <div className="text-body-2 2xl:text-3xl">
              <a
                href="https://github.com/awuni1"
                className="group flex min-h-[44px] w-fit items-center space-x-2"
                target="_blank"
                rel="noreferrer"
              >
                <Icon icon="mdi:github" color="#666" />
                <div className="relative">
                  <span>Github</span>
                  <span className="absolute bottom-0 left-0 h-[0.10em] w-0 rounded-full bg-secondary-600 duration-300 ease-in-out group-hover:w-full"></span>
                </div>
              </a>
              <a
                href="https://linkedin.com/in/wuni-abdulai-2524052a7"
                className="group flex min-h-[44px] w-fit items-center space-x-2"
                target="_blank"
                rel="noreferrer"
              >
                <Icon icon="mdi:linkedin" color="#666" />
                <div className="relative">
                  <span>LinkedIn</span>
                  <span className="absolute bottom-0 left-0 h-[0.12em] w-0 rounded-full bg-secondary-600 duration-300 ease-in-out group-hover:w-full"></span>
                </div>
              </a>
            </div>
          </div>
          <div className="space-y-3 ">
            <h4 className="text-body-1 font-semibold 2xl:text-4xl">Location</h4>
            <div className="space-y-2 text-body-2 2xl:text-3xl">
              <p className="font-mono">
                Kumasi, Ghana <br></br>
                {time}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
