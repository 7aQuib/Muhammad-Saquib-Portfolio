"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import { ProjectProcessModal } from "@/components/ProjectProcessModal";

import imgBranding from "@/Assets/Images/Branding.png";
import imgPackaging from "@/Assets/Images/Packaging design.png";
import imgSocial from "@/Assets/Images/social media kit.png";

type Category = "All" | "Branding" | "Packaging" | "Social Media Creative" | "Ads Campaign Creatives";

interface ProjectItem {
  id: string;
  title: string;
  category: Category;
  categoryLabel: string;
  tag: string;
  description: string;
  image: any;
  externalLink?: string;
}

const projectsData: ProjectItem[] = [
  {
    id: "juice-pop-brand",
    title: "JUICE POP — Brand Identity",
    category: "Branding",
    categoryLabel: "Brand Identity",
    tag: "Custom Lettering & 3D Brandmark",
    description: "Bespoke inflated wordmark with vibrant, tactile pop aesthetics designed for instant youth recognition.",
    image: "/images/Design Gallery/juice-pop/Artboard 1.jpg"
  },
  {
    id: "juice-pop-packaging",
    title: "JUICE POP — Packaging System",
    category: "Packaging",
    categoryLabel: "Packaging Design",
    tag: "360° Can Graphics & Flavour Architecture",
    description: "Five-sku fruit soda line with high-saturation chromatic coding, spot UV textures, and bold shelf standout.",
    image: "/images/Design Gallery/juice-pop/Artboard 2.jpg"
  },
  {
    id: "kus-organic",
    title: "KUS Organic — Litchi Lemonade",
    category: "Packaging",
    categoryLabel: "Packaging Design",
    tag: "Beverage Packaging & Art Direction",
    description: "Art-directed bottle label and 3D splash visualization for a premium organic fruit beverage line.",
    image: imgPackaging,
    externalLink: "https://www.behance.net/ansarisaquib3"
  },
  {
    id: "display-ads-campaign",
    title: "Omnichannel Ads Campaign Creatives",
    category: "Ads Campaign Creatives",
    categoryLabel: "Ads Campaign",
    tag: "High-Conversion Performance Banners",
    description: "Multi-format digital banner suites, performance ad variations, and billboard creatives that drive commercial ROI.",
    image: "/images/Design Gallery/Display Banners/Artboard 4.png",
    externalLink: "https://www.behance.net/ansarisaquib3"
  },
  {
    id: "social-launch-kit",
    title: "Dynamic Social Media Creative System",
    category: "Social Media Creative",
    categoryLabel: "Social Creative",
    tag: "Instagram Carousels & Launch Creatives",
    description: "Thumb-stopping social templates, promotional teasers, and cohesive story kits for modern consumer brands.",
    image: imgSocial,
    externalLink: "https://www.behance.net/ansarisaquib3"
  },
  {
    id: "vismora-identity",
    title: "Strategic Brand Identity Architecture",
    category: "Branding",
    categoryLabel: "Brand Identity",
    tag: "Comprehensive Visual Guidelines",
    description: "Scalable corporate guidelines, typography hierarchy, responsive vector logomarks, and brand bible assets.",
    image: imgBranding,
    externalLink: "https://www.behance.net/ansarisaquib3"
  }
];

export function CategoryProjects() {
  const [activeTab, setActiveTab] = useState<Category>("All");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const categories: Category[] = [
    "All",
    "Branding",
    "Packaging",
    "Social Media Creative",
    "Ads Campaign Creatives"
  ];

  const filteredProjects = activeTab === "All"
    ? projectsData
    : projectsData.filter((item) => item.category === activeTab);

  return (
    <>
      <section id="projects" className="scroll-mt-24 py-14 md:py-20 bg-background border-t border-border/80 relative">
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
                Click any project to inspect case study
              </span>
              <Link
                href="https://www.behance.net/ansarisaquib3"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors py-2 min-h-[40px]"
              >
                <span>View all projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div role="tablist" aria-label="Filter projects by category" className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 md:mb-8 scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat)}
                  className={`px-5 py-2.5 min-h-[44px] rounded-full text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer border ${
                    isActive
                      ? "bg-foreground text-background border-foreground font-bold shadow-sm"
                      : "bg-card/70 text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  {cat === "All" ? "All Works" : cat}
                </button>
              );
            })}
          </div>

          {/* 2-Column Responsive Card Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.button
                  key={project.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedProjectId(project.id)}
                  className="group relative flex flex-col bg-card rounded-3xl border border-border overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:border-accent/40 transition-all duration-500 hover:-translate-y-1.5 cursor-pointer text-left w-full"
                  data-cursor="hover"
                  data-cursor-label="CASE STUDY"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/40">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Category pill on image */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-black/75 text-white backdrop-blur-md border border-white/15 font-bold">
                        {project.categoryLabel}
                      </span>
                    </div>

                    {/* Pop-up trigger badge */}
                    <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-white text-[#141414] flex items-center gap-1.5 opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 shadow-md">
                      <Sparkles className="w-3.5 h-3.5 text-[#C8320F]" aria-hidden="true" />
                      <span className="text-[10px] font-mono uppercase tracking-wider font-bold">Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Card Meta Content */}
                  <div className="p-6 md:p-8 flex flex-col justify-between flex-1 w-full">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <h3 className="text-xl md:text-2xl font-display font-bold text-foreground group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <span className="text-muted-foreground group-hover:text-accent transition-colors">
                          <ArrowUpRight className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">
                        {project.tag}
                      </p>
                      <p className="text-sm font-sans text-muted-foreground line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between w-full">
                      <span className="text-xs font-mono uppercase tracking-wider text-accent font-bold group-hover:underline flex items-center gap-1">
                        <span>Inspect Working Process</span>
                        <span aria-hidden="true">→</span>
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        5 Phases Breakdown
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      {/* Case Study Working Process Pop-up Window */}
      <ProjectProcessModal
        isOpen={!!selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
        projectId={selectedProjectId}
      />
    </>
  );
}
