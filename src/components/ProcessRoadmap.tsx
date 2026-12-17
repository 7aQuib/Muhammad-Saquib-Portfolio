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
  const [hasMounted, setHasMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedCount, setRevealedCount] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = hasMounted && Boolean(prefersReducedMotion);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Sticky runway: holds section in viewport from Step 01 until Step 05 completes
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Divide 0..1 sticky runway into equal step buckets so Step 05 unlocks by 80% progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!steps.length) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const bucket = Math.min(steps.length - 1, Math.floor(clamped * steps.length));

    setActiveIndex(bucket);
    setRevealedCount(bucket + 1);
  });

  const handleStepClick = (idx: number) => {
    setActiveIndex(idx);
    setRevealedCount(idx + 1);

    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;
    const rect = el.getBoundingClientRect();
    const absTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (idx + 0.35) / steps.length;
    window.scrollTo({
      top: absTop + targetProgress * scrollable,
      behavior: "smooth",
    });
  };

  if (!steps.length) return null;

  const currentStep = steps[activeIndex] || steps[0];
  const progressPercent = Math.round(((activeIndex + 1) / steps.length) * 100);

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="scroll-mt-24 h-[260vh] lg:h-[320vh] bg-muted/20 text-foreground relative border-y border-border"
    >
      {/* Sticky Viewport Hold: pins cleanly until all 5 steps complete */}
      <div className="sticky top-0 min-h-screen flex items-center pt-24 pb-8 lg:pt-20 lg:pb-6">
        <Container className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Left Column: Header + Live Spotlight + Mobile Compact Stepper */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-card rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-2.5">
                  <span>02 / WORKING PROCESS</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-display font-bold text-foreground tracking-tight leading-[1.06]">
                  Roadmap{" "}
                  <span className="font-editorial italic font-normal text-foreground/90 block text-xl sm:text-2xl lg:text-3xl mt-1">
                    Scroll through all {steps.length} phases.
                  </span>
                </h2>
              </div>

              {/* Active Phase Spotlight Card */}
              <div className="bg-card rounded-3xl border border-border p-5 sm:p-6 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between gap-3 mb-3">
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
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
                  >
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-2">
                      {currentStep.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {currentStep.desc}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Dynamic Scroll Progress Track */}
                <div className="mt-5 pt-4 border-t border-border/70">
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

              {/* Mobile/Tablet Compact 5-Step Progress Selector (fits cleanly inside mobile viewport) */}
              <div className="lg:hidden grid grid-cols-5 gap-2">
                {steps.map((step, idx) => {
                  const isActive = activeIndex === idx;
                  const isRevealed = idx < revealedCount;
                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => handleStepClick(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={`py-2.5 min-h-[44px] rounded-xl font-mono text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                        isActive
                          ? "bg-accent-solid text-white border-accent-solid shadow-sm"
                          : isRevealed
                            ? "bg-foreground text-background border-foreground"
                            : "bg-card text-muted-foreground border-border"
                      }`}
                    >
                      {step.step}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column (Desktop >= lg): Compact 5-Step Animated Rail */}
            <div className="hidden lg:block lg:col-span-7">
              <div className="relative pl-9 space-y-2.5">
                {/* Base Spine */}
                <div
                  aria-hidden="true"
                  className="absolute left-3 top-4 bottom-4 w-0.5 bg-border rounded-full"
                />
                {/* Bidirectional Animated Accent Spine */}
                <motion.div
                  aria-hidden="true"
                  className="absolute left-3 top-4 bottom-4 w-0.5 bg-accent-solid rounded-full origin-top"
                  style={{ scaleY: smoothProgress }}
                />

                {steps.map((step, idx) => {
                  const isActive = activeIndex === idx;
                  const isRevealed = idx < revealedCount;

                  return (
                    <button
                      key={step.step}
                      type="button"
                      aria-current={isActive ? "step" : undefined}
                      aria-expanded={isRevealed}
                      onClick={() => handleStepClick(idx)}
                      className={`relative w-full text-left rounded-2xl border px-4 py-3 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive
                          ? "bg-card border-accent/60 shadow-md translate-x-0"
                          : isRevealed
                            ? "bg-card border-border hover:border-foreground/30 translate-x-0"
                            : "bg-card/60 border-border/60 translate-x-1.5"
                      }`}
                    >
                      {/* Rail Node Marker */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-9 ml-3 top-4 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                          isActive
                            ? "bg-accent-solid border-background scale-125 ring-4 ring-accent/25"
                            : isRevealed
                              ? "bg-foreground border-background scale-100"
                              : "bg-background border-border scale-90"
                        }`}
                      />

                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border transition-colors ${
                              isActive
                                ? "bg-accent-solid text-white border-accent-solid"
                                : isRevealed
                                  ? "bg-foreground text-background border-foreground"
                                  : "bg-muted text-muted-foreground border-border"
                            }`}
                          >
                            Step {step.step}
                          </span>
                          <h4 className="text-base font-display font-bold text-foreground">
                            {step.title}
                          </h4>
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                          {isActive ? "Active Phase" : isRevealed ? "Completed" : "Upcoming"}
                        </span>
                      </div>

                      {/* Expandable Description Drawer */}
                      <div
                        className={`grid transition-[grid-template-rows,margin] duration-300 ease-out ${
                          isRevealed ? "grid-rows-[1fr] mt-1.5" : "grid-rows-[0fr] mt-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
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
      </div>
    </section>
  );
}
