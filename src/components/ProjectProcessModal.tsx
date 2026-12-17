"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  Layers,
  Sparkles,
  Box,
  Palette,
  Megaphone,
  ArrowUpRight,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import {
  allProjectsCaseStudies,
  showcaseProjectsOrder,
  type ProcessPhase,
  type ProjectDetail,
} from "@/data/caseStudiesProcess";

export type { ProcessPhase, ProjectDetail };
export { allProjectsCaseStudies };

interface ProjectProcessModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string | null;
  onSelectProject?: (projectId: string) => void;
}

const phaseIcons = [Layers, Sparkles, Palette, Box, Megaphone];

export function ProjectProcessModal({
  isOpen,
  onClose,
  projectId,
  onSelectProject,
}: ProjectProcessModalProps) {
  const [lightboxImage, setLightboxImage] = useState<string | StaticImageData | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const project = projectId
    ? allProjectsCaseStudies[projectId] || allProjectsCaseStudies["juice-pop-brand"]
    : null;

  const currentIdx = project
    ? showcaseProjectsOrder.findIndex((item) => item.id === project.id)
    : -1;
  const prevProject =
    currentIdx > 0
      ? showcaseProjectsOrder[currentIdx - 1]
      : showcaseProjectsOrder[showcaseProjectsOrder.length - 1];
  const nextProject =
    currentIdx >= 0 && currentIdx < showcaseProjectsOrder.length - 1
      ? showcaseProjectsOrder[currentIdx + 1]
      : showcaseProjectsOrder[0];

  // Reset scroll & lightbox when switching between case studies
  useEffect(() => {
    setLightboxImage(null);
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [projectId]);

  // Handle ESC key and lock body scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose, lightboxImage]);

  if (!isOpen || !project) return null;

  const scrollToPhase = (phaseNumber: string) => {
    const el = document.getElementById(`phase-${phaseNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-modal-title"
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-8"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ type: "spring", damping: 28, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl max-h-[92vh] bg-card border border-border/90 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col z-10"
        >
          {/* Header Bar */}
          <div className="p-6 md:p-8 border-b border-border/80 bg-card/95 backdrop-blur-md flex items-start justify-between gap-6 flex-shrink-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-[10px] font-mono uppercase tracking-[0.2em] text-accent font-bold">
                  CASE STUDY {project.indexNumber}
                </span>
                <span className="px-3 py-1 bg-muted/60 border border-border rounded-full text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  {project.categoryLabel}
                </span>
                <span className="px-3 py-1 bg-muted/60 border border-border rounded-full text-[10px] font-mono uppercase tracking-wider text-foreground font-bold">
                  {project.headlineMetric.value} — {project.headlineMetric.label}
                </span>
              </div>

              <h2
                id="case-study-modal-title"
                className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground tracking-tight"
              >
                {project.title}{" "}
                <span className="font-editorial italic font-normal text-foreground/90 block sm:inline">
                  — {project.subtitle}
                </span>
              </h2>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="p-2.5 sm:p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-muted/60 hover:bg-foreground hover:text-background text-foreground transition-all duration-200 border border-border/80 flex-shrink-0 cursor-pointer shadow-sm group"
            >
              <X className="w-5 h-5 transition-transform group-hover:rotate-90 duration-200" aria-hidden="true" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div ref={bodyRef} className="overflow-y-auto flex-1 p-6 md:p-8 space-y-8 scrollbar-thin">
            {/* Project Metadata Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 p-5 md:p-6 bg-muted/30 rounded-2xl border border-border/70 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Client</p>
                <p className="font-bold text-foreground">{project.client}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">My Role</p>
                <p className="font-bold text-foreground">{project.role}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Timeframe</p>
                <p className="font-bold text-foreground">{project.timeframe}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Scope</p>
                <p className="font-bold text-foreground truncate" title={project.scope}>
                  {project.scope}
                </p>
              </div>
            </div>

            {/* Project Brief Overview Card */}
            <div className="p-5 md:p-6 bg-card rounded-2xl border border-border/70 shadow-sm">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent font-bold mb-2">
                Project Strategic Brief
              </p>
              <p className="text-sm md:text-base font-sans text-muted-foreground leading-relaxed font-light">
                {project.overview}
              </p>
            </div>

            {/* Quick-Jump Navigation Chips */}
            <div className="sticky top-0 z-20 py-2.5 px-4 bg-card/95 backdrop-blur-md rounded-2xl border border-border/80 shadow-sm flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground font-bold whitespace-nowrap hidden sm:inline">
                Jump to Phase:
              </span>
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-none w-full sm:w-auto">
                {project.phases.map((phase) => (
                  <button
                    key={phase.number}
                    type="button"
                    onClick={() => scrollToPhase(phase.number)}
                    className="px-3 py-1.5 min-h-[36px] rounded-xl text-[11px] font-mono uppercase tracking-wider bg-muted/60 hover:bg-foreground hover:text-background text-foreground transition-all border border-border flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <span className="w-4 h-4 rounded-full bg-accent/20 text-accent text-[9px] font-bold flex items-center justify-center">
                      {phase.number}
                    </span>
                    <span className="hidden md:inline font-sans text-xs">
                      {phase.title.split("&")[0].trim()}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* VERTICAL PROJECT PROCESS TIMELINE */}
            <div>
              <div className="mb-8">
                <span className="text-xs font-mono uppercase tracking-widest text-accent font-bold">
                  Working Methodology Timeline ({project.phases.length} Phases End-to-End)
                </span>
                <h3 className="text-2xl font-display font-bold text-foreground mt-1">
                  How This Project Was Executed
                </h3>
              </div>

              <div className="relative pl-6 sm:pl-10 md:pl-14 space-y-10 md:space-y-12 before:absolute before:left-3 sm:before:left-5 md:before:left-7 before:top-4 before:bottom-6 before:w-0.5 before:bg-gradient-to-b before:from-accent before:via-border before:to-border/40">
                {project.phases.map((phase, idx) => {
                  const IconComponent = phaseIcons[idx % phaseIcons.length] || Layers;
                  return (
                    <div key={phase.number} id={`phase-${phase.number}`} className="relative group scroll-mt-24">
                      {/* Vertical Node Dot */}
                      <div className="absolute -left-6 sm:-left-10 md:-left-14 top-2 -translate-x-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-card border-2 border-accent text-accent font-mono text-xs sm:text-sm font-bold flex items-center justify-center shadow-md z-10 transition-transform group-hover:scale-105">
                        <span>{phase.number}</span>
                      </div>

                      {/* Phase Card Content */}
                      <div className="bg-card rounded-2xl border border-border/80 p-6 md:p-8 shadow-sm hover:border-accent/40 hover:shadow-md transition-all duration-300">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
                          {/* Left Column: Details & Execution */}
                          <div className="lg:col-span-7 space-y-5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20 flex items-center gap-1.5">
                                <IconComponent className="w-3.5 h-3.5" aria-hidden="true" />
                                Phase {phase.number}
                              </span>
                              <span className="text-xs font-mono text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-full border border-border/60">
                                {phase.duration}
                              </span>
                            </div>

                            <div>
                              <h4 className="text-2xl sm:text-3xl font-display font-bold text-foreground tracking-tight mb-2">
                                {phase.title}
                              </h4>
                              <p className="text-xs font-mono uppercase tracking-wider text-accent">
                                Objective: {phase.objective}
                              </p>
                            </div>

                            <p className="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed font-light">
                              {phase.description}
                            </p>

                            {/* Key Execution Steps */}
                            <div className="space-y-2 pt-2">
                              <p className="text-xs font-mono uppercase tracking-wider text-foreground font-bold">
                                Key Execution Steps:
                              </p>
                              {phase.keyActions.map((action, i) => (
                                <div key={i} className="flex items-start gap-2.5">
                                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                                  <span className="text-xs sm:text-sm font-sans text-foreground/85 leading-snug">
                                    {action}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {/* Deliverable & Metric Ribbon */}
                            <div className="pt-4 border-t border-border/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                              <div>
                                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-0.5">
                                  Key Deliverable
                                </p>
                                <p className="text-xs font-bold text-foreground font-mono">{phase.deliverable}</p>
                              </div>
                              <div className="bg-muted/50 px-3.5 py-1.5 rounded-xl border border-border flex items-center gap-2 flex-shrink-0">
                                <span className="text-base font-display font-bold text-accent">
                                  {phase.metric.value}
                                </span>
                                <p className="text-[10px] font-mono text-muted-foreground uppercase">
                                  {phase.metric.label}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Right Column: Clickable High-Res Artwork Visual */}
                          <button
                            type="button"
                            onClick={() => setLightboxImage(phase.image)}
                            aria-label={`Enlarge Phase ${phase.number} visual: ${phase.title}`}
                            className="lg:col-span-5 relative aspect-[16/11] w-full rounded-2xl overflow-hidden bg-muted/40 border border-border/80 shadow-md group/img cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <Image
                              src={phase.image}
                              alt={phase.title}
                              fill
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover object-center transition-all duration-500 group-hover/img:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/25 transition-all flex items-center justify-center">
                              <span className="opacity-0 group-hover/img:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-white text-[11px] font-mono uppercase tracking-widest border border-white/20">
                                Click to Expand
                              </span>
                            </div>
                            <span className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-mono uppercase tracking-widest border border-white/20">
                              Phase {phase.number} Asset
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Additional Project Artboards Gallery Strip */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="pt-6 border-t border-border/80">
                <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-bold mb-3">
                  Project Artboards & Production Assets ({project.gallery.length} Sheets — Click to Enlarge)
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-3">
                  {project.gallery.map((artboard, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setLightboxImage(artboard)}
                      aria-label={`View ${project.title} artboard ${idx + 1}`}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border hover:border-accent cursor-pointer transition-all hover:scale-105 shadow-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Image
                        src={artboard}
                        alt={`${project.title} artboard ${idx + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Sticky Bottom Navigation & Actions Bar */}
          <div className="p-4 sm:p-5 border-t border-border/80 bg-card/95 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
            {/* Case Study Switcher */}
            {onSelectProject ? (
              <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject.id)}
                  className="px-3.5 py-2 min-h-[40px] rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-mono uppercase tracking-wider text-foreground transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  aria-label={`Previous case study: ${prevProject.title}`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <span className="text-[11px] font-mono text-muted-foreground px-1">
                  {project.indexNumber} / {String(showcaseProjectsOrder.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject.id)}
                  className="px-3.5 py-2 min-h-[40px] rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-mono uppercase tracking-wider text-foreground transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  aria-label={`Next case study: ${nextProject.title}`}
                >
                  <span>Next: {nextProject.title.split(" ")[0]}</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="text-xs font-mono text-muted-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                <span>Full End-to-End Design Process Documented</span>
              </div>
            )}

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              {project.externalLink && (
                <a
                  href={project.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 min-h-[44px] rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-mono uppercase tracking-wider text-foreground transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>View on Behance</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              <a
                href="#contact"
                onClick={onClose}
                className="px-6 py-2.5 min-h-[44px] rounded-xl bg-accent-solid hover:bg-[#a9280a] text-white font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Inquire About A Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Fullscreen Lightbox Preview */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-pointer"
              onClick={() => setLightboxImage(null)}
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close lightbox preview"
                className="absolute top-6 right-6 p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer z-10"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
              <div
                className="relative max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={lightboxImage}
                  alt="Artwork Preview"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatePresence>
  );
}
