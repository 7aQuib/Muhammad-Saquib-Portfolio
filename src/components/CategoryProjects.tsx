"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import { ProjectProcessModal } from "@/components/ProjectProcessModal";
import {
  allProjectsCaseStudies,
  showcaseProjectsOrder,
  type ProjectDetail,
  type ShowcaseCategory,
} from "@/data/caseStudiesProcess";

const CATEGORIES: ShowcaseCategory[] = [
  "All",
  "Branding",
  "Packaging",
  "Social Media Creative",
  "Ads Campaign Creatives",
];

function getCategoryCount(cat: ShowcaseCategory): number {
  if (cat === "All") return showcaseProjectsOrder.length;
  return showcaseProjectsOrder.filter((item) => item.category === cat).length;
}

/**
 * Determine whether a card should span full width (featured split card)
 * so every filter view forms balanced rows without orphan blank slots.
 */
function isFeaturedSplitCard(index: number, total: number): boolean {
  if (total === 1) return true;
  if (total % 2 === 1) return index === 0;
  // Bracket 6+ item views with a flagship opener and closing enterprise feature
  return total >= 6 && (index === 0 || index === total - 1);
}

interface ProjectCardProps {
  project: ProjectDetail;
  featured: boolean;
  onSelect: (id: string) => void;
}

function ProjectShowcaseCard({ project, featured, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      onClick={() => onSelect(project.id)}
      className={`group relative flex flex-col bg-card rounded-3xl border border-border/90 overflow-hidden shadow-[0_8px_28px_rgba(0,0,0,0.03)] hover:shadow-[0_22px_54px_rgba(0,0,0,0.08)] hover:border-accent/45 transition-all duration-500 hover:-translate-y-1 cursor-pointer text-left w-full focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 ${
        featured ? "md:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch" : ""
      }`}
      data-cursor="hover"
      data-cursor-label="CASE STUDY"
    >
      {/* Pure, Unobstructed Artwork Frame (zero floating badges covering design work) */}
      <div
        className={`relative w-full overflow-hidden bg-muted/40 ${
          featured
            ? "aspect-[16/10] lg:aspect-auto lg:min-h-[410px] lg:col-span-7"
            : "aspect-[16/10]"
        }`}
      >
        <Image
          src={project.heroImage}
          alt={project.shortTitle}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 768px) 100vw, 50vw"}
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {/* Secondary artboard crossfade on desktop hover */}
        <Image
          src={project.hoverImage}
          alt=""
          aria-hidden="true"
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 768px) 100vw, 50vw"}
          className="hidden md:block object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
        />
      </div>

      {/* Editorial Card Body & Commercial Proof */}
      <div
        className={`p-6 sm:p-7 md:p-8 flex flex-col justify-between flex-1 w-full ${
          featured ? "lg:col-span-5 lg:border-l lg:border-border/60" : ""
        }`}
      >
        <div>
          {/* Compact Metadata Eyebrow */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
              <span className="text-accent font-bold">{project.indexNumber}</span>
              <span aria-hidden="true" className="text-border">•</span>
              <span className="text-foreground font-semibold">{project.categoryLabel}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
              <Clock className="w-3 h-3" aria-hidden="true" />
              <span>{project.timeframe}</span>
            </div>
          </div>

          {/* Case Title (primary accessible button covering card via after:inset-0) */}
          <h3
            className={`font-display font-bold text-foreground group-hover:text-accent transition-colors leading-[1.15] mb-1.5 ${
              featured ? "text-2xl sm:text-3xl lg:text-[2rem]" : "text-xl sm:text-2xl"
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(project.id);
              }}
              className="text-left focus:outline-none after:content-[''] after:absolute after:inset-0 after:z-10"
            >
              {project.shortTitle}
            </button>
          </h3>

          <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider mb-3">
            {project.client} — {project.tag}
          </p>

          <p
            className={`text-sm font-sans text-muted-foreground leading-relaxed ${
              featured ? "line-clamp-3 mb-5" : "line-clamp-2 mb-4"
            }`}
          >
            {project.cardSummary}
          </p>

          {/* Deliverables tags (surfaced cleanly on featured split cards) */}
          {featured && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-full bg-muted/60 border border-border/80 text-[11px] font-mono text-foreground/90"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Single Clear Action + Proof Metric Footer */}
        <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between gap-3 w-full">
          <div className="inline-flex items-baseline gap-2 min-w-0">
            <span className="text-sm sm:text-base font-display font-bold text-foreground whitespace-nowrap">
              {project.headlineMetric.value}
            </span>
            <span className="text-[11px] font-mono text-muted-foreground truncate">
              {project.headlineMetric.label}
            </span>
          </div>

          <span className="text-xs font-mono uppercase tracking-wider text-accent font-bold inline-flex items-center gap-1.5 whitespace-nowrap group-hover:underline">
            <span>Explore Case Study</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function CategoryProjects() {
  const [activeTab, setActiveTab] = useState<ShowcaseCategory>("All");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  // Sync deep-linked ?case=<id> on mount and handle browser Back/Forward
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const caseParam = params.get("case");
      if (caseParam && allProjectsCaseStudies[caseParam]) {
        setSelectedProjectId(caseParam);
      } else {
        setSelectedProjectId(null);
      }
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const openProjectModal = useCallback((projectId: string) => {
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      openerRef.current = document.activeElement;
    }
    setSelectedProjectId(projectId);

    const url = new URL(window.location.href);
    const currentCase = url.searchParams.get("case");
    url.searchParams.set("case", projectId);
    if (!url.hash) url.hash = "projects";

    if (currentCase) {
      window.history.replaceState({ caseId: projectId }, "", url.toString());
    } else {
      window.history.pushState({ caseId: projectId }, "", url.toString());
    }
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProjectId(null);

    const url = new URL(window.location.href);
    if (url.searchParams.has("case")) {
      url.searchParams.delete("case");
      window.history.replaceState({}, "", url.toString());
    }

    // Restore focus cleanly to the card that opened the modal
    requestAnimationFrame(() => {
      openerRef.current?.focus();
    });
  }, []);

  const filteredProjects =
    activeTab === "All"
      ? showcaseProjectsOrder
      : showcaseProjectsOrder.filter((item) => item.category === activeTab);

  return (
    <>
      <section
        id="projects"
        className="scroll-mt-24 py-14 md:py-20 bg-background border-t border-border/80 relative"
      >
        <Container>
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-muted/60 rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
                <span>01 / SELECTED WORK</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-foreground leading-[1.08]">
                A few things{" "}
                <span className="font-editorial italic font-normal text-foreground/90 block sm:inline">
                  I've put into the world.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-xs font-mono text-muted-foreground uppercase tracking-wider">
                Select any project to read the case study
              </span>
              <Link
                href="https://www.behance.net/ansarisaquib3"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors py-2 min-h-[40px]"
              >
                <span>View on Behance</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Category Filter Tabs with Item Counts */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 md:mb-8 scrollbar-none"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat;
              const count = getCategoryCount(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat)}
                  className={`px-4 sm:px-5 py-2.5 min-h-[44px] rounded-full text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer border inline-flex items-center gap-2 ${
                    isActive
                      ? "bg-foreground text-background border-foreground font-bold shadow-sm"
                      : "bg-card/70 text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  <span>{cat === "All" ? "All Works" : cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive ? "bg-background/20 text-background" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Featured-First Editorial Bento Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectShowcaseCard
                  key={project.id}
                  project={project}
                  featured={isFeaturedSplitCard(index, filteredProjects.length)}
                  onSelect={openProjectModal}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      {/* Case Study Working Process Pop-up Window */}
      <ProjectProcessModal
        isOpen={!!selectedProjectId}
        onClose={closeProjectModal}
        projectId={selectedProjectId}
        onSelectProject={openProjectModal}
      />
    </>
  );
}
