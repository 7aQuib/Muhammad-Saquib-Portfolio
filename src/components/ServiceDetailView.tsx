"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, FolderTree, Layers, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Container from "@/components/ui/Container";
import ProcessRoadmap from "@/components/ProcessRoadmap";
import DeliverablesTree from "@/components/DeliverablesTree";
import { EnquiryModal } from "@/components/EnquiryModal";
import {
  SERVICES_NAV_LIST,
  SERVICE_WORKFLOW_STEPS,
  type ServiceCatalogEntry,
} from "@/data/servicesCatalog";

export function ServiceDetailView({ service }: { service: ServiceCatalogEntry }) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans overflow-x-hidden">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-16 md:pb-24">
        {/* 1. TOP BREADCRUMB, SERVICE SWITCHER & EDITORIAL HERO */}
        <section className="pb-14 md:pb-20">
          <Container>
            {/* Top Bar: Back Link + Quick Service Switcher */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 md:mb-10 border-b border-border/80">
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors py-2 min-h-[40px] w-fit"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Services</span>
              </Link>

              <nav aria-label="Switch between services" className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {SERVICES_NAV_LIST.map((item) => {
                  const isCurrent = item.slug === service.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/service/${item.slug}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`px-3.5 py-2 min-h-[40px] rounded-full text-[11px] font-mono uppercase tracking-wider border whitespace-nowrap inline-flex items-center gap-1.5 transition-colors ${
                        isCurrent
                          ? "bg-foreground text-background border-foreground font-bold"
                          : "bg-card text-muted-foreground border-border hover:border-foreground/40 hover:text-foreground"
                      }`}
                    >
                      <span className={isCurrent ? "text-background/70" : "text-accent font-bold"}>
                        {item.indexNumber}
                      </span>
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Hero Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Title, Editorial Kicker, Overview & Scope Strip */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-muted/60 rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground w-fit">
                  <span>01 / SERVICE • {service.indexNumber} OF 04</span>
                </div>

                <div>
                  <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-display font-bold tracking-tight text-foreground leading-[1.03] mb-3">
                    {service.title}
                  </h1>
                  <p className="font-editorial italic text-2xl sm:text-3xl text-foreground/85 leading-snug">
                    {service.italicSubtitle}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl font-light">
                  {service.description}
                </p>

                {/* Highlight Deliverable Pills */}
                <div className="flex flex-wrap gap-2">
                  {service.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-mono text-foreground"
                    >
                      <span className="text-accent" aria-hidden="true">✦</span>
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                {/* Scope Meta Ribbon (surfaces basePrice/timeline cleanly) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-2 border-t border-border/80">
                  <div className="p-4 rounded-2xl bg-card border border-border/80">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                      <Clock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span>Typical Timeline</span>
                    </div>
                    <p className="font-display font-bold text-lg text-foreground">{service.timeline}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-card border border-border/80">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                      <Layers className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span>Investment Guide</span>
                    </div>
                    <p className="font-display font-bold text-lg text-foreground">
                      {service.basePrice} – {service.maxPrice}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-card border border-border/80">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                      <FolderTree className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span>Final Handoff</span>
                    </div>
                    <p className="font-display font-bold text-sm text-foreground leading-snug">
                      {service.deliverableSummary}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Discovery / Project Brief Card (uses <h2> so heading order is sequential) */}
              <div className="lg:col-span-5">
                <div className="bg-card border border-border p-7 sm:p-8 rounded-3xl shadow-lg">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-mono font-bold uppercase tracking-widest text-accent mb-4">
                    FREE 1-ON-1 CONSULTATION
                  </span>

                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-2">
                    Ready to Start?
                  </h2>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                    Share your brand goals and timeline to get a tailored roadmap, scope breakdown, and quote.
                  </p>

                  <ul className="space-y-2.5 mb-7 text-xs sm:text-sm text-foreground/90">
                    {[
                      "Tailored competitive & visual direction review",
                      "Organized vector, print CMYK & RGB source handoff",
                      "Direct collaboration from kickoff to final files",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setIsEnquiryOpen(true)}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-accent-solid hover:bg-[#a9280a] text-white font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                  >
                    <span>Start a Project Brief</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <div className="mt-4 pt-4 border-t border-border/70 flex items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
                    <span>Prefer direct email?</span>
                    <a
                      href="mailto:mohammadsaquib693@gmail.com"
                      className="text-foreground hover:text-accent underline underline-offset-4 truncate"
                    >
                      mohammadsaquib693@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 2. WORKING PROCESS (Non-Trapping Sticky Split Roadmap) */}
        <ProcessRoadmap steps={SERVICE_WORKFLOW_STEPS} />

        {/* 3. WHAT YOU GET (Preserved Interactive Directory Tree Experience) */}
        <section id="deliverables" className="scroll-mt-24 py-16 md:py-24">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-muted/60 rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
                  <span>03 / DELIVERABLES ARCHITECTURE</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
                  What <span className="text-accent">You Get</span>
                </h2>
                <p className="text-muted-foreground font-editorial italic text-xl md:text-2xl mt-1.5">
                  The exact file structures and formats delivered to you.
                </p>
              </div>
            </div>

            <DeliverablesTree data={service.folderTree} />
          </Container>
        </section>

        {/* 4. CLOSING HIGH-CONTRAST CTA BANNER */}
        <section className="pt-4 pb-8">
          <Container>
            <div className="bg-accent-solid text-white rounded-[2rem] p-8 sm:p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
              <div className="max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/90 mb-2">
                  04 / START YOUR PROJECT
                </p>
                <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight leading-tight mb-2">
                  Ready to elevate your {service.title.toLowerCase()}?
                </h2>
                <p className="text-sm sm:text-base text-white/90 font-light">
                  Let&apos;s build a distinct, production-ready system tailored to your customers and sales channels.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setIsEnquiryOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-white text-[#111110] hover:bg-[#F5F5F0] font-mono text-xs font-bold uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Book Discovery Call</span>
                </button>
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[44px] rounded-full border border-white/40 hover:bg-white/15 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <span>Inspect Case Studies</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer variant="service" />
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        defaultProject={service.enquiryProjectType}
      />
    </div>
  );
}
