"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Milestone {
  number: string;
  phase: string;
  title: string;
  duration: string;
  description: string;
  tags: string[];
}

const milestones: Milestone[] = [
  {
    number: "01",
    phase: "Phase One",
    title: "Discovery & Problem Definition",
    duration: "Week 01",
    description: "Before sketching or touching pixels, we dissect your business objectives, competitive landscape, and audience psychology. We define what success looks like commercially.",
    tags: ["Market Audit", "Customer Psychology", "Whitespace Analysis"]
  },
  {
    number: "02",
    phase: "Phase Two",
    title: "Visual Strategy & Architecture",
    duration: "Week 02",
    description: "Establishing the creative blueprint. We explore distinct visual directions, typography hierarchy, and color palettes chosen not for fleeting trends, but for psychological authority and longevity.",
    tags: ["Moodboards", "Color Psychology", "Art Direction"]
  },
  {
    number: "03",
    phase: "Phase Three",
    title: "Craft, Lettering & System Design",
    duration: "Week 03 - 04",
    description: "Sculpting the identity. We develop custom letterforms, bespoke logomarks, dynamic graphic devices, and responsive layout systems with rigorous optical precision.",
    tags: ["Custom Lettering", "Vector Craft", "Design Tokens"]
  },
  {
    number: "04",
    phase: "Phase Four",
    title: "Real-World Prototyping & Shelf Testing",
    duration: "Week 05 - 06",
    description: "We stress-test every visual asset in its real-world environment—from 3-second supermarket shelf impact to mobile feed scroll-stoppers and billboard scale.",
    tags: ["3D Packaging", "Shelf Standout", "Prepress Proofing"]
  },
  {
    number: "05",
    phase: "Phase Five",
    title: "Final Delivery & Brand Guidelines",
    duration: "Week 07+",
    description: "Delivering an unshakeable design system. You receive full vector asset suites, print-ready prepress dielines, and an exhaustive brand bible ensuring seamless scaling across any agency or team.",
    tags: ["Brand Bible", "Print Dielines", "Asset Library"]
  }
];

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);

  // Measure horizontal overflow accurately whenever viewport or track changes
  useEffect(() => {
    const updateRange = () => {
      if (trackRef.current) {
        const totalWidth = trackRef.current.scrollWidth;
        const visibleWidth = window.innerWidth;
        setScrollRange(Math.max(0, totalWidth - visibleWidth + 96));
      }
    };

    updateRange();
    const observer = typeof ResizeObserver !== "undefined" && trackRef.current
      ? new ResizeObserver(updateRange)
      : null;

    if (observer && trackRef.current) {
      observer.observe(trackRef.current);
    }
    window.addEventListener("resize", updateRange);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateRange);
    };
  }, []);

  // Track vertical scroll progress across the desktop container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -scrollRange]);
  const scaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="scroll-mt-24 relative md:h-[260vh] bg-background border-t-2 border-border/80"
    >
      {/* MOBILE FRIENDLY INTERACTIVE VIEW (< md): No awkward 260vh vertical trap or navbar overlap */}
      <div className="block md:hidden pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-card rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3 shadow-sm">
              <span>03 / THE METHODOLOGY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-foreground leading-[1.1] mb-4">
              The Process{" "}
              <span className="font-editorial italic font-normal text-foreground/90 block sm:inline">
                that turns ideas into authority.
              </span>
            </h2>

            {/* Mobile Step Switcher Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {milestones.map((m, idx) => (
                <button
                  key={m.number}
                  type="button"
                  onClick={() => setMobileActiveIdx(idx)}
                  className={`px-4 py-2 min-h-[44px] rounded-full text-xs font-mono font-bold transition-all whitespace-nowrap border ${
                    mobileActiveIdx === idx
                      ? "bg-accent-solid text-white border-accent-solid shadow-sm"
                      : "bg-card text-muted-foreground border-border"
                  }`}
                >
                  Phase {m.number}
                </button>
              ))}
            </div>
          </div>

          {/* Active Mobile Milestone Card */}
          <div className="bg-card p-6 rounded-3xl border border-border shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                {milestones[mobileActiveIdx].phase}
              </span>
              <span className="text-xs font-mono text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-full border border-border">
                {milestones[mobileActiveIdx].duration}
              </span>
            </div>

            <h3 className="text-2xl font-display font-bold text-foreground tracking-tight mb-3">
              {milestones[mobileActiveIdx].title}
            </h3>

            <p className="text-sm font-sans text-muted-foreground leading-relaxed font-light mb-5">
              {milestones[mobileActiveIdx].description}
            </p>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-border/70 mb-5">
              {milestones[mobileActiveIdx].tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-muted/60 text-muted-foreground border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border/60">
              <button
                type="button"
                onClick={() => setMobileActiveIdx((prev) => (prev - 1 + milestones.length) % milestones.length)}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl border border-border bg-background text-xs font-mono uppercase text-foreground"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Prev
              </button>
              <span className="text-xs font-mono text-muted-foreground">
                {mobileActiveIdx + 1} / {milestones.length}
              </span>
              <button
                type="button"
                onClick={() => setMobileActiveIdx((prev) => (prev + 1) % milestones.length)}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl bg-foreground text-background text-xs font-mono uppercase font-bold"
              >
                Next <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP STICKY HORIZONTAL SCROLL TIMELINE (>= md) — pt-28 clears floating navbar completely */}
      <div className="hidden md:flex sticky top-0 h-screen w-full flex-col justify-between pt-28 pb-10 overflow-hidden z-10">

        {/* Top: Section Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-shrink-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-card rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3 shadow-sm">
                <span>03 / THE METHODOLOGY</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-foreground leading-[1.1]">
                The Process{" "}
                <span className="font-editorial italic font-normal text-foreground/90 block sm:inline">
                  that turns ideas into authority.
                </span>
              </h2>
            </div>

            {/* Scroll Progress Indicator & Step Count */}
            <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground flex-shrink-0">
              <span>Scroll to explore</span>
              <div className="w-32 sm:w-36 h-2 bg-muted/60 border border-border rounded-full overflow-hidden p-[1px]">
                <motion.div
                  style={{ scaleX, originX: 0 }}
                  className="h-full bg-accent rounded-full"
                />
              </div>
              <span className="text-foreground font-bold font-mono">05 Milestones</span>
            </div>
          </div>
        </div>

        {/* Middle: Horizontal Process Track & Cards */}
        <div className="w-full relative my-auto">

          {/* Static Background Horizontal Guide Track */}
          <div className="absolute top-[23px] left-0 right-0 h-1 bg-border/80 z-0" />

          {/* Animated Scroll-Driven Active Progress Line */}
          <motion.div
            style={{ scaleX, originX: 0 }}
            className="absolute top-[23px] left-0 right-0 h-1.5 bg-accent z-10 shadow-[0_0_15px_rgba(255,77,36,0.45)]"
          />

          {/* Horizontally Moving Cards Track */}
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex gap-8 px-12 md:px-20 w-max relative z-20 pt-1"
          >
            {milestones.map((milestone) => (
              <div
                key={milestone.number}
                className="w-[380px] lg:w-[430px] shrink-0 flex flex-col group"
              >
                {/* Horizontal Timeline Node Dot */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-card border-2 border-border group-hover:border-accent text-foreground group-hover:text-accent font-mono font-bold text-xs sm:text-sm flex items-center justify-center shadow-md transition-colors relative z-20">
                    <span>{milestone.number}</span>
                  </div>
                  <div className="h-0.5 flex-1 bg-border/60" />
                </div>

                {/* Milestone Card Content */}
                <div className="bg-card p-7 rounded-3xl border border-border shadow-sm hover:border-accent/40 hover:shadow-hard transition-all duration-300 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent bg-accent/10 px-2.5 py-0.5 rounded-full border border-accent/20">
                        {milestone.phase}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground bg-muted/50 px-2.5 py-0.5 rounded-full border border-border">
                        {milestone.duration}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground tracking-tight mb-3">
                      {milestone.title}
                    </h3>

                    <p className="text-sm font-sans text-muted-foreground leading-relaxed font-light mb-5">
                      {milestone.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border/70">
                    {milestone.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-muted/60 text-muted-foreground border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Helper Bar — static text preserves WCAG AA contrast (>6.1:1) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between text-xs font-mono text-muted-foreground flex-shrink-0">
          <span>End-to-End Creative Execution</span>
          <span>↓ Keep scrolling down to proceed</span>
        </div>

      </div>
    </section>
  );
}
