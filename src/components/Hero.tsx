"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import heroImg from "@/Assets/Images/muhammad-saquib-graphic-designer-2027.png";
import avatarImg from "@/Assets/Images/Muhammad Saquib Ansari.png";

const DISPLAY_LETTERS = ["D", "E", "S", "I", "G", "N", "E", "R"];

const CRAFT_ITEMS = [
  {
    primary: "Brand",
    emphasis: "Identities",
    detail: "Systems built for recall",
  },
  {
    primary: "Packaging",
    emphasis: "Systems",
    detail: "Shelf-ready tactile craft",
  },
  {
    primary: "Social Media",
    emphasis: "Creatives",
    detail: "Thumb-stopping visual stories",
  },
  {
    primary: "Ads Campaign",
    emphasis: "Creatives",
    detail: "High-converting creative sets",
  },
  {
    primary: "Creative",
    emphasis: "Direction",
    detail: "Cohesive brand leadership",
  },
];

export function Hero() {
  const [craftIdx, setCraftIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      setCraftIdx((prev) => (prev + 1) % CRAFT_ITEMS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [isPaused]);

  const activeCraft = CRAFT_ITEMS[craftIdx];

  return (
    <section
      id="top"
      className="relative bg-background text-foreground overflow-x-clip pt-24 md:pt-28"
    >
      {/* Subtle architectural poster grid lines */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        className="pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_60%,transparent_100%)]"
      />

      {/* Top Statement Header */}
      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center">
          <p className="font-display text-xs sm:text-xl md:text-2xl font-light uppercase tracking-[0.35em] sm:tracking-[0.42em] text-muted-foreground mb-1">
            Brand &amp; Packaging
          </p>

          <h1 className="sr-only">
            Mohammad Saquib — Senior Brand &amp; Packaging Designer
          </h1>

          {/* Giant Interactive Poster Typography */}
          <div
            aria-hidden="true"
            className="flex justify-center overflow-hidden font-display font-bold leading-[0.84] tracking-[-0.03em] text-foreground select-none"
          >
            <div
              className="flex"
              style={{ fontSize: "clamp(3.35rem, 15vw, 13.75rem)" }}
            >
              {DISPLAY_LETTERS.map((letter, idx) => (
                <span
                  key={`${letter}-${idx}`}
                  className="inline-block origin-bottom-left cursor-default transition-[color,translate] duration-300 ease-out hover:-translate-y-[0.06em] hover:text-accent"
                >
                  {letter}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Layered Portrait + Orbital Ring + Floating Editorial Cards */}
      <Container className="relative z-10 -mt-[10.5vw] sm:-mt-[9.5vw] md:-mt-[9vw] lg:-mt-[108px] xl:-mt-[126px]">
        <div className="relative mx-auto flex justify-center items-end md:min-h-[450px] lg:min-h-[500px] xl:min-h-[530px] pt-2">
          {/* Concentric Orbital SVG Ring + Revolving Vermilion Satellite */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[3%] aspect-square w-[min(90vw,540px)] -translate-x-1/2"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible text-foreground">
              <circle
                cx="50"
                cy="50"
                r="49.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.16"
                strokeWidth="0.25"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.13"
                strokeWidth="0.22"
                strokeDasharray="0.7 1.5"
              />
            </svg>
            <div className="absolute inset-0 animate-spin [animation-duration:18s] motion-reduce:animate-none">
              <span className="absolute left-1/2 top-0 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-solid shadow-[0_0_0_4px_rgba(200,50,15,0.18)]" />
            </div>
          </div>

          {/* Transparent Cutout Portrait Covering Lower Half of "G" with Soft Shoulder Edge Fade */}
          <div
            className="pointer-events-none select-none relative z-[1] flex justify-center w-[min(86vw,350px)] sm:w-[400px] md:w-[455px] lg:w-[485px] xl:w-[525px]"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.18) 6%, rgba(0,0,0,0.65) 14%, black 22%, black 78%, rgba(0,0,0,0.65) 86%, rgba(0,0,0,0.18) 94%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.18) 6%, rgba(0,0,0,0.65) 14%, black 22%, black 78%, rgba(0,0,0,0.65) 86%, rgba(0,0,0,0.18) 94%, transparent 100%)",
            }}
          >
            <Image
              src={heroImg}
              alt="Mohammad Saquib — Senior Brand & Packaging Designer"
              priority
              sizes="(max-width: 768px) 90vw, 540px"
              className="relative z-[1] block h-auto w-full drop-shadow-[0_24px_32px_rgba(14,14,13,0.18)]"
            />
          </div>

          {/* Floating "that's me" Sticker Callout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[calc(50%+150px)] xl:left-[calc(50%+168px)] top-[14%] z-[3] hidden lg:block"
          >
            <p className="inline-block -rotate-6 rounded-full bg-card/95 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground border border-border shadow-md">
              that&apos;s me <span className="text-accent font-bold">✦</span>
            </p>
          </div>

          {/* Left Column Floating Stack: Status Card + Identity Pill (Desktop >= lg) */}
          <div className="pointer-events-auto absolute left-0 top-[20%] xl:top-[19%] bottom-5 z-[2] hidden w-[245px] xl:w-[285px] lg:flex flex-col justify-between gap-3">
            <div className="rounded-[20px] border border-border bg-card/90 p-4 xl:p-5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.28)] backdrop-blur-md">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-solid" aria-hidden="true" />
                  Status
                </span>
                <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 font-bold text-[#14532D]">
                  Available
                </span>
              </div>

              <p className="mt-2 font-display text-[15px] font-bold text-foreground">
                Designer. Crafter. Visual storyteller.
              </p>
              <p className="mt-1.5 text-[13px] leading-snug text-muted-foreground">
                Turning ambitious ideas into distinctive visual identities, shelf-ready packaging, and campaign creatives.
              </p>

              <div className="mt-3 border-t border-border/80 pt-2.5 text-center">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-accent hover:underline"
                >
                  <span>Let&apos;s collaborate</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="w-fit flex items-center gap-3 rounded-full bg-[#141414] text-[#F5F5F0] border border-white/15 py-2 pl-2 pr-3 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]">
              <span className="relative flex-shrink-0">
                <Image
                  src={avatarImg}
                  alt="Mohammad Saquib avatar"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover object-top bg-[#222220]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#141414] bg-[#2FBF55]"
                />
              </span>
              <div className="leading-tight pr-1">
                <p className="text-[13px] font-semibold text-[#F5F5F0]">Mohammad Saquib</p>
                <p className="font-mono text-[10px] text-[#B8B8B2]">
                  brand &amp; packaging
                </p>
              </div>
              <a
                href="mailto:mohammadsaquib693@gmail.com"
                title="Drop a hello: mohammadsaquib693@gmail.com"
                className="ml-1 grid w-9 h-9 place-items-center rounded-full bg-white/15 hover:bg-accent-solid text-white transition-colors"
              >
                <span className="sr-only">Email Mohammad Saquib</span>
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Tablet-Only Identity Pill Fallback (md..lg) */}
          <div className="pointer-events-auto absolute left-0 bottom-5 z-[2] hidden md:block lg:hidden">
            <div className="flex items-center gap-3 rounded-full bg-[#141414] text-[#F5F5F0] border border-white/15 py-2 pl-2 pr-3 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]">
              <span className="relative flex-shrink-0">
                <Image
                  src={avatarImg}
                  alt=""
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover object-top bg-[#222220]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#141414] bg-[#2FBF55]"
                />
              </span>
              <div className="leading-tight pr-1">
                <p className="text-[13px] font-semibold text-[#F5F5F0]">Mohammad Saquib</p>
                <p className="font-mono text-[10px] text-[#B8B8B2]">
                  brand &amp; packaging
                </p>
              </div>
              <a
                href="mailto:mohammadsaquib693@gmail.com"
                title="Drop a hello: mohammadsaquib693@gmail.com"
                className="ml-1 grid w-9 h-9 place-items-center rounded-full bg-white/15 hover:bg-accent-solid text-white transition-colors"
              >
                <span className="sr-only">Email Mohammad Saquib</span>
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column Floating Stack: Animated "Craft" Specialty Card + Circular Stamp (Desktop >= lg) */}
          <div className="pointer-events-auto absolute right-0 top-[20%] xl:top-[19%] bottom-5 z-[2] hidden w-[232px] xl:w-[258px] lg:flex flex-col items-end justify-between gap-3">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="animate-craft-panel w-full overflow-hidden rounded-[20px] bg-[#141414]/95 text-[#F5F5F0] border border-white/15 p-4 xl:p-5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)] backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8B8B2]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C35] animate-pulse motion-reduce:animate-none" aria-hidden="true" />
                  Focus
                </span>
                <span className="font-bold text-[#FF5C35]" aria-hidden="true">
                  0{craftIdx + 1} / 0{CRAFT_ITEMS.length}
                </span>
              </div>

              <p className="sr-only">
                Craft: Brand Identities, Packaging Systems, Social Media Creatives, Ads Campaign Creatives, Creative Direction.
              </p>

              <div aria-hidden="true" className="py-3.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B8B8B2] mb-1.5">
                  Craft
                </p>
                <div className="overflow-hidden h-[78px] xl:h-[82px] flex flex-col justify-center">
                  <div key={craftIdx} className="animate-craft-word">
                    <p className="font-display text-[22px] xl:text-[24px] font-bold leading-[1.08] tracking-tight text-[#F5F5F0]">
                      {activeCraft.primary}
                    </p>
                    <p className="font-editorial italic text-[23px] xl:text-[25px] font-normal leading-[1.08] text-[#FF5C35]">
                      {activeCraft.emphasis}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-tight text-[#B8B8B2] truncate">
                      {activeCraft.detail}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 border-t border-white/10 pt-3" aria-hidden="true">
                {CRAFT_ITEMS.map((item, idx) => (
                  <span
                    key={item.primary + item.emphasis}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      idx === craftIdx
                        ? "w-7 bg-[#FF5C35]"
                        : "w-2 bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            <a
              href="#projects"
              className="group relative grid w-[112px] h-[112px] place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [@media(max-height:740px)]:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full text-foreground animate-spin [animation-duration:22s] motion-reduce:animate-none"
              >
                <defs>
                  <path
                    id="hero-stamp-circle"
                    d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                  />
                </defs>
                <text
                  className="fill-current font-mono"
                  style={{ fontSize: "7.1px", letterSpacing: "0.14em" }}
                >
                  <textPath href="#hero-stamp-circle">
                    OPEN TO WORK · LET&apos;S CREATE ·{" "}
                  </textPath>
                </text>
              </svg>
              <span className="grid w-11 h-11 place-items-center rounded-full bg-foreground text-base text-background transition-colors duration-300 group-hover:bg-accent-solid group-hover:text-white shadow-md">
                <span aria-hidden="true">↓</span>
                <span className="sr-only">Explore selected work</span>
              </span>
            </a>
          </div>
        </div>

        {/* Mobile & Tablet Clean Intro + Primary CTAs (< lg) */}
        <div className="relative z-[3] border-t border-border/80 bg-background/95 backdrop-blur-xs lg:hidden">
          <div className="pb-8 pt-4">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141414] px-3.5 py-1.5 text-[#F5F5F0] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5C35] animate-pulse motion-reduce:animate-none" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8B8B2]">
                Craft
              </span>
              <span className="overflow-hidden inline-flex items-center h-5" aria-hidden="true">
                <span key={craftIdx} className="animate-craft-word font-display text-xs font-semibold text-[#F5F5F0] whitespace-nowrap">
                  {activeCraft.primary}{" "}
                  <span className="font-editorial italic text-[#FF5C35]">{activeCraft.emphasis}</span>
                </span>
              </span>
            </div>

            <p className="font-editorial italic text-xl text-foreground/90 mb-1.5">
              a little structure, a lot of soul.
            </p>
            <p className="max-w-prose text-sm sm:text-base leading-relaxed text-muted-foreground mb-5">
              Senior Brand &amp; Packaging Designer turning ambitious ideas into distinctive visual identities, shelf-ready packaging, and campaign creatives.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-accent-solid hover:bg-[#a9280a] px-6 py-3 min-h-[44px] text-xs font-mono font-bold uppercase tracking-wider text-white shadow-md transition-all"
              >
                <span>Explore My Work</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 min-h-[44px] text-xs font-mono font-bold uppercase tracking-wider text-foreground hover:border-accent transition-all"
              >
                <span>Let&apos;s Collaborate</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
