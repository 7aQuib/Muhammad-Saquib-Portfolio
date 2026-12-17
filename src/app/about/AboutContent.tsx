"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap, Mail, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Container from "@/components/ui/Container";
import AvatarImage from "@/Assets/Images/Muhammad Saquib Ansari.png";
import { CertificateStack } from "@/components/CertificateStack";
import { EnquiryModal } from "@/components/EnquiryModal";

const DISCIPLINES = [
  {
    num: "01",
    title: "Brand Identity",
    desc: "Strategic positioning, custom wordmarks, typography systems, and master brand guidelines built for authority.",
    deliverables: ["Logomarks", "Visual Systems", "Brand Bibles"],
    href: "/service/branding-identity",
  },
  {
    num: "02",
    title: "Packaging Design",
    desc: "Tactile FMCG & D2C packaging, 360° structural wraps, factory prepress dielines, and studio shelf renders.",
    deliverables: ["SKU Architecture", "Prepress Dielines", "Spot UV & Foil"],
    href: "/service/packaging-design",
  },
  {
    num: "03",
    title: "Social & Campaign Systems",
    desc: "High-retention launch carousels, quick-commerce drops, and conversion-focused display banner suites.",
    deliverables: ["Launch Kits", "IAB Ad Banners", "Motion Teasers"],
    href: "/service/social-media-kits",
  },
];

const EXPERIENCE = [
  {
    company: "RUS Organic Pvt. Ltd.",
    role: "Graphic Designer & Brand Media",
    period: "Apr 2024 – May 2026",
    current: true,
    summary:
      "Led cold-pressed beverage packaging launches, quick-commerce ad suites, and retail POS collaterals.",
  },
  {
    company: "Vismora Studio (Freelance)",
    role: "Independent Brand & Packaging Designer",
    period: "2020 – Present",
    current: true,
    summary:
      "Partnering with ambitious founders worldwide on visual identities, product packaging, and conversion campaigns.",
  },
];

const EDUCATION = [
  {
    degree: "Graphic Design Specialization",
    institution: "Learn with Rajiv Mehta",
    period: "Online Course",
  },
  {
    degree: "BCA (Bachelor of Computer Applications)",
    institution: "Maulana Azad College, Aurangabad",
    period: "Aug 2019 – 2022",
  },
  {
    degree: "B.Com (Bachelor of Commerce)",
    institution: "Swayam Siddhi Mitra Sangh's College",
    period: "May 2016 – 2019",
  },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    icon: "in",
    color: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]",
    link: "https://www.linkedin.com/in/muhammad-saquib-ansari-823621381/",
  },
  {
    label: "Instagram",
    icon: "Ig",
    color: "hover:bg-[#C13584] hover:text-white hover:border-[#C13584]",
    link: "https://www.instagram.com/vismora.studio/",
  },
  {
    label: "Behance",
    icon: "Bē",
    color: "hover:bg-[#1769ff] hover:text-white hover:border-[#1769ff]",
    link: "https://www.behance.net/ansarisaquib3",
  },
  {
    label: "Pinterest",
    icon: "P",
    color: "hover:bg-[#E60023] hover:text-white hover:border-[#E60023]",
    link: "https://in.pinterest.com/mohammadsaquib693/?actingBusinessId=1132936987418857304",
  },
  {
    label: "Facebook",
    icon: "f",
    color: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
    link: "https://www.facebook.com/profile.php?id=61578699250259",
  },
  {
    label: "Threads",
    icon: "@",
    color: "hover:bg-foreground hover:text-background hover:border-foreground",
    link: "https://www.threads.com/@vismora.studio?xmt=AQG0AYavh_ylmxPsIjM51fL1sYuvPBeRacyUdRwd02e_RCU",
  },
];

export function AboutContent() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans overflow-x-hidden">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36">
        {/* 1. EDITORIAL HERO & PORTRAIT */}
        <section className="pb-16 md:pb-24">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left: Editorial Intro, CTAs & Stats */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-muted/60 rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    01 / ABOUT THE DESIGNER
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-card rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.16em] text-accent font-bold">
                    <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                    AVAILABLE FOR PROJECTS
                  </span>
                </div>

                <div>
                  <p className="font-editorial italic text-2xl sm:text-3xl text-foreground/85 mb-2">
                    Crafting visual identities with structure &amp; soul.
                  </p>
                  <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.25rem] tracking-tight leading-[1.03] text-foreground">
                    I&apos;m{" "}
                    <span className="text-foreground">Mohammad Saquib</span>
                    <span className="text-accent">.</span>
                  </h1>
                </div>

                <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl font-light">
                  A design-driven creative specializing in standout{" "}
                  <span className="text-foreground font-medium">brand identities</span>, high-converting{" "}
                  <span className="text-foreground font-medium">product packaging</span>, and{" "}
                  <span className="text-foreground font-medium">scroll-stopping campaign systems</span>. From print prepress to launch visuals, if it involves sharp typography, colour, or shelf presence — I craft it end to end.
                </p>

                {/* Primary & Secondary Actions */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsEnquiryOpen(true)}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[44px] rounded-full bg-accent-solid hover:bg-[#a9280a] text-white font-mono text-xs font-bold uppercase tracking-[0.16em] shadow-md transition-all cursor-pointer"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-card border border-border hover:border-foreground/40 text-foreground font-mono text-xs font-bold uppercase tracking-[0.16em] transition-all"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {/* Semantic Metrics Strip (using <p> instead of <h4> to preserve strict heading order) */}
                <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 mt-2 border-t border-border/80">
                  {[
                    { value: "3+", label: "Years Experience" },
                    { value: "40+", label: "Projects Delivered" },
                    { value: "20+", label: "Clients Worldwide" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display font-bold text-3xl sm:text-4xl text-foreground tracking-tight">
                        {stat.value}
                      </p>
                      <p className="font-mono text-[10px] sm:text-xs text-muted-foreground uppercase tracking-widest mt-1">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Studio Portrait */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-2xl group max-w-md mx-auto lg:max-w-none">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={AvatarImage}
                      alt="Portrait of Mohammad Saquib Ansari, Brand & Packaging Designer"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 sm:p-5 bg-card border-t border-border flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display font-bold text-sm sm:text-base text-foreground">
                        Mohammad Saquib Ansari
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Vismora Studio • India
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
                      Design Director
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 2. COMPACT CORE DISCIPLINES (clickable links to service pages) */}
        <section className="py-14 md:py-20 border-t border-border/80 bg-muted/20">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-card rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
                  <span>02 / CORE DISCIPLINES</span>
                </div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground">
                  What I build{" "}
                  <span className="font-editorial italic font-normal text-foreground/90">
                    for ambitious brands.
                  </span>
                </h2>
              </div>

              <Link
                href="/#services"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors py-2 min-h-[40px]"
              >
                <span>View all capabilities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DISCIPLINES.map((item) => (
                <Link
                  key={item.num}
                  href={item.href}
                  className="group bg-card rounded-3xl border border-border/90 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-accent/50 hover:-translate-y-1 transition-all duration-300 shadow-xs hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="font-display font-bold text-4xl text-foreground group-hover:text-accent transition-colors tracking-tight">
                        {item.num}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-muted/60 border border-border flex items-center justify-center text-muted-foreground group-hover:bg-accent-solid group-hover:text-white group-hover:border-accent-solid transition-colors">
                        <Sparkles className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl text-foreground group-hover:text-accent transition-colors mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {item.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.deliverables.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-muted/60 border border-border/80 text-[11px] font-mono text-foreground/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider font-bold text-accent group-hover:underline inline-flex items-center gap-1.5">
                      <span>Explore Service</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* 3. EXPERIENCE & EDUCATION TIMELINE (clean aligned rail on all viewports) */}
        <section className="py-14 md:py-20 border-t border-border/80">
          <Container>
            <div className="mb-8 md:mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-muted/60 rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
                <span>03 / EXPERIENCE &amp; EDUCATION</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground">
                Background &amp;{" "}
                <span className="font-editorial italic font-normal text-foreground/90">
                  design journey.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {/* Experience Column */}
              <div className="bg-card rounded-3xl border border-border p-6 sm:p-8 shadow-xs">
                <div className="flex items-center gap-3 mb-7 pb-4 border-b border-border/70">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    <Briefcase className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground">
                    Experience
                  </h3>
                </div>

                <div className="relative pl-7 space-y-8 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-border">
                  {EXPERIENCE.map((item) => (
                    <div key={item.company} className="relative group">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-7 top-1.5 ml-2.5 -translate-x-1/2 w-3 h-3 rounded-full border-2 ${
                          item.current
                            ? "bg-accent border-card ring-2 ring-accent/30"
                            : "bg-card border-border group-hover:border-accent"
                        }`}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h4 className="font-display font-bold text-lg sm:text-xl text-foreground">
                          {item.company}
                        </h4>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
                          {item.period}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-muted-foreground mb-2">{item.role}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Column */}
              <div className="bg-card rounded-3xl border border-border p-6 sm:p-8 shadow-xs">
                <div className="flex items-center gap-3 mb-7 pb-4 border-b border-border/70">
                  <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-foreground">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground">
                    Education &amp; Training
                  </h3>
                </div>

                <div className="relative pl-7 space-y-7 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-border">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="relative group">
                      <span
                        aria-hidden="true"
                        className="absolute -left-7 top-1.5 ml-2.5 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-border group-hover:bg-accent transition-colors"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h4 className="font-display font-bold text-lg text-foreground">
                          {edu.degree}
                        </h4>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          {edu.period}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-muted-foreground">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 4. SKILLS, TOOLKIT & VERIFIED CERTIFICATIONS */}
        <section className="py-14 md:py-20 bg-card/50 border-t border-border">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
              {/* Left Column: Specialities & Software */}
              <div className="lg:col-span-7 flex flex-col gap-12">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-background rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
                    <span>04 / TOOLKIT &amp; SPECIALITIES</span>
                  </div>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-foreground mb-6">
                    Skills &amp; Craft Focus
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { num: "01", title: "Branding & Visual Identity" },
                      { num: "02", title: "Packaging & Dieline Prepress" },
                      { num: "03", title: "Social Media Campaign Systems" },
                      { num: "04", title: "Performance Ads & Hoardings" },
                      { num: "05", title: "Motion Graphics & Teasers" },
                    ].map((skill) => (
                      <div
                        key={skill.num}
                        className="flex items-center gap-4 p-4 rounded-2xl bg-background border border-border/80"
                      >
                        <span className="font-mono text-xs font-bold text-accent">{skill.num}</span>
                        <span className="font-display font-bold text-base text-foreground">
                          {skill.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground mb-6">
                    Design &amp; Editing Software
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-background border border-border/80">
                      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
                        Design &amp; Layout
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {["Figma", "Illustrator (Ai)", "Photoshop (Ps)", "CorelDraw"].map((tool) => (
                          <span
                            key={tool}
                            className="px-3.5 py-1.5 rounded-full border border-border bg-card text-xs font-mono text-foreground"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-background border border-border/80">
                      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
                        Motion &amp; Retouching
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {["After Effects (Ae)", "Premiere Pro (Pr)", "Lightroom (Lr)"].map((tool) => (
                          <span
                            key={tool}
                            className="px-3.5 py-1.5 rounded-full border border-border bg-card text-xs font-mono text-foreground"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Certificate Deck */}
              <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-border">
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-foreground mb-6">
                  Certifications
                </h2>
                <CertificateStack />
              </div>
            </div>

            {/* Connect Strip & Closing Project CTA */}
            <div className="mt-16 pt-12 border-t border-border space-y-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground text-center md:text-left">
                    Connect Across Platforms
                  </h2>
                  <p className="font-mono text-xs text-muted-foreground mt-1 text-center md:text-left">
                    Drop a hello:{" "}
                    <a
                      href="mailto:mohammadsaquib693@gmail.com"
                      className="text-foreground hover:text-accent underline underline-offset-4"
                    >
                      mohammadsaquib693@gmail.com
                    </a>
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2.5">
                  {SOCIAL_LINKS.map((social) => (
                    <Link
                      key={social.label}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full bg-background border border-border font-mono text-xs font-bold uppercase tracking-wider text-foreground transition-all duration-300 hover:-translate-y-0.5 ${social.color}`}
                    >
                      <span aria-hidden="true" className="opacity-70">
                        {social.icon}
                      </span>
                      <span>{social.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* High-Contrast Vermilion Closing Banner */}
              <div className="bg-accent-solid text-white rounded-[2rem] p-8 sm:p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
                <div className="max-w-xl">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/90 mb-2">
                    05 / WORK WITH ME
                  </p>
                  <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-2">
                    Ready to build a brand that commands attention?
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 font-light">
                    Share your project brief and timeline — let&apos;s turn your product or startup into an unforgettable visual identity.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsEnquiryOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-white text-[#111110] hover:bg-[#F5F5F0] font-mono text-xs font-bold uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Start a Project</span>
                  </button>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[44px] rounded-full border border-white/40 hover:bg-white/15 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <span>Full Enquiry Form</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
      <EnquiryModal isOpen={isEnquiryOpen} onClose={() => setIsEnquiryOpen(false)} />
    </div>
  );
}
