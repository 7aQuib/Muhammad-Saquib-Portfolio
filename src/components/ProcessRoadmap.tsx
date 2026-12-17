"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";

interface Step {
  step: string;
  title: string;
  desc: string;
}

export default function ProcessRoadmap({ steps }: { steps: Step[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = steps[activeIndex] || steps[0];

  if (!steps.length) return null;

  return (
    <section
      id="roadmap"
      className="scroll-mt-24 bg-muted/20 text-foreground py-16 md:py-24 relative border-y border-border"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Column: Header + Active Phase Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-card rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
                <span>02 / WORKING PROCESS</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight leading-[1.06]">
                Roadmap{" "}
                <span className="font-editorial italic font-normal text-foreground/90 block text-2xl sm:text-3xl mt-1">
                  How strategy becomes tangible craft.
                </span>
              </h2>
            </div>

            {/* Active Phase Spotlight Card */}
            <div className="bg-card rounded-3xl border border-border p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                  Phase {currentStep.step}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Step {activeIndex + 1} / {steps.length}
                </span>
              </div>

              <h3 className="text-2xl font-display font-bold text-foreground mb-2.5">
                {currentStep.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {currentStep.desc}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Non-Trapping Vertical Rail */}
          <div className="lg:col-span-7">
            <div className="relative pl-7 sm:pl-9 space-y-4 before:content-[''] before:absolute before:left-2.5 sm:before:left-3 before:top-4 before:bottom-4 before:w-px before:bg-border">
              {steps.map((step, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={step.step}
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? "bg-card border-accent/50 shadow-md"
                        : "bg-card/50 border-border/80 hover:border-foreground/30 hover:bg-card"
                    }`}
                  >
                    {/* Rail Marker Dot (safely aligned inside pl-7 padding) */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 sm:-left-9 ml-2.5 sm:ml-3 top-7 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                        isActive
                          ? "bg-accent border-background ring-2 ring-accent/30"
                          : "bg-background border-border"
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border transition-colors ${
                          isActive
                            ? "bg-foreground text-background border-foreground"
                            : "bg-muted/60 text-muted-foreground border-border"
                        }`}
                      >
                        Step {step.step}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                        {isActive ? "Selected" : "Inspect"}
                      </span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-display font-bold text-foreground mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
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
