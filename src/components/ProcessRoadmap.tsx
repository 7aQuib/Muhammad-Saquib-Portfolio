"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Container from "@/components/ui/Container";

interface Step {
  step: string;
  title: string;
  desc: string;
}

export default function ProcessRoadmap({ steps }: { steps: Step[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [hasMounted, setHasMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedCount, setRevealedCount] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = hasMounted && Boolean(prefersReducedMotion);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Span full vertical travel of the Roadmap across laptop, 1080p desktop, and mobile
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 40%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Dynamically reveal steps while scrolling down and retract/reverse while scrolling up
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!steps.length) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const segments = Math.max(1, steps.length - 1);
    const nextActive = Math.min(steps.length - 1, Math.round(clamped * segments));
    const nextRevealed = Math.min(steps.length, Math.max(1, Math.floor(clamped * steps.length) + 1));

    setActiveIndex(nextActive);
    setRevealedCount(nextRevealed);
  });

  const handleStepClick = (idx: number) => {
    setActiveIndex(idx);
    setRevealedCount((prev) => Math.max(prev, idx + 1));
    stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  if (!steps.length) return null;

  const currentStep = steps[activeIndex] || steps[0];
  const progressPercent = Math.round(((activeIndex + 1) / steps.length) * 100);

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="scroll-mt-24 bg-muted/20 text-foreground py-20 md:py-28 relative border-y border-border"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Column: Header + Bidirectional Dynamic Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-card rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
                <span>02 / WORKING PROCESS</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight leading-[1.06]">
                Roadmap{" "}
                <span className="font-editorial italic font-normal text-foreground/90 block text-2xl sm:text-3xl mt-1">
                  Scroll to trace every phase.
                </span>
              </h2>
            </div>

            {/* Live Active Phase Spotlight Card */}
            <div className="bg-card rounded-3xl border border-border p-6 sm:p-7 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                  Phase {currentStep.step}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Step {activeIndex + 1} / {steps.length}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentStep.step}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
                >
                  <h3 className="text-2xl font-display font-bold text-foreground mb-2.5">
                    {currentStep.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {currentStep.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Dynamic Scroll Progress Track */}
              <div className="mt-6 pt-4 border-t border-border/70">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
                  <span>Phase Progression</span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full bg-accent-solid rounded-full origin-left"
                    style={{ scaleX: smoothProgress }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bidirectional Scroll-Animated Timeline Rail */}
          <div className="lg:col-span-7">
            <div className="relative pl-8 sm:pl-10 space-y-5">
              {/* Static Base Spine */}
              <div
                aria-hidden="true"
                className="absolute left-3 sm:left-3.5 top-5 bottom-5 w-0.5 bg-border rounded-full"
              />
              {/* Bidirectional Animated Accent Spine */}
              <motion.div
                aria-hidden="true"
                className="absolute left-3 sm:left-3.5 top-5 bottom-5 w-0.5 bg-accent-solid rounded-full origin-top"
                style={{ scaleY: smoothProgress }}
              />

              {steps.map((step, idx) => {
                const isActive = activeIndex === idx;
                const isRevealed = idx < revealedCount;

                return (
                  <button
                    key={step.step}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    aria-expanded={isRevealed}
                    onClick={() => handleStepClick(idx)}
                    className={`relative w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? "bg-card border-accent/55 shadow-lg translate-x-0"
                        : isRevealed
                          ? "bg-card border-border hover:border-foreground/30 translate-x-0 shadow-xs"
                          : "bg-card/60 border-border/60 translate-x-1 sm:translate-x-2"
                    }`}
                  >
                    {/* Dynamic Node Marker Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-8 sm:-left-10 ml-3 sm:ml-3.5 top-6 -translate-x-1/2 w-4 h-4 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                        isActive
                          ? "bg-accent-solid border-background scale-125 ring-4 ring-accent/25"
                          : isRevealed
                            ? "bg-foreground border-background scale-100"
                            : "bg-background border-border scale-90"
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border transition-colors duration-300 ${
                          isActive
                            ? "bg-accent-solid text-white border-accent-solid"
                            : isRevealed
                              ? "bg-foreground text-background border-foreground"
                              : "bg-muted text-muted-foreground border-border"
                        }`}
                      >
                        Step {step.step}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                        {isActive ? "Active Phase" : isRevealed ? "Unlocked" : "Upcoming"}
                      </span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-display font-bold text-foreground">
                      {step.title}
                    </h4>

                    {/* Bidirectional Animated Reveal / Collapse Drawer */}
                    <div
                      className={`grid transition-[grid-template-rows,margin] duration-300 ease-out ${
                        isRevealed ? "grid-rows-[1fr] mt-2" : "grid-rows-[0fr] mt-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
