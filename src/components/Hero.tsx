"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import heroImg from "@/Assets/Images/muhammad-saquib-graphic-designer-2027.png";
import avatarImg from "@/Assets/Images/Muhammad Saquib Ansari.png";

const DISPLAY_LETTERS = ["D", "E", "S", "I", "G", "N", "E", "R"];

const SPECIALTIES = [
  "brand identities",
  "packaging systems",
  "social creatives",
  "ads campaigns",
];

const HERO_TOOLS = [
  {
    code: "Ai",
    name: "Illustrator",
    badgeClass: "bg-[#330000] text-[#FF9A00] ring-[#FF9A00]/60",
  },
  {
    code: "Ps",
    name: "Photoshop",
    badgeClass: "bg-[#001E36] text-[#31A8FF] ring-[#31A8FF]/60",
  },
  {
    code: "Fg",
    name: "Figma",
    badgeClass: "bg-[#1E1E1E] text-[#FF7262] ring-[#FF7262]/60",
  },
  {
    code: "Ae",
    name: "After Effects",
    badgeClass: "bg-[#00005B] text-[#9999FF] ring-[#9999FF]/60",
  },
  {
    code: "Pr",
    name: "Premiere Pro",
    badgeClass: "bg-[#2A0038] text-[#EA77FF] ring-[#EA77FF]/60",
  },
];

export function Hero() {
  const [specialtyIdx, setSpecialtyIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % SPECIALTIES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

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
      <Container className="relative z-10 -mt-[7vw] sm:-mt-[6vw] md:-mt-[5.5vw] lg:-mt-[76px]">
        <div className="relative mx-auto flex justify-center">
          {/* Concentric Orbital SVG Ring + Revolving Vermilion Satellite */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[6%] aspect-square w-[min(84vw,520px)] -translate-x-1/2"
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

          {/* Transparent Cutout Portrait Centered Over Letterforms */}
          <div className="pointer-events-none select-none relative z-[1] flex justify-center w-full overflow-visible">
            <Image
              src={heroImg}
              alt="Mohammad Saquib — Senior Brand & Packaging Designer"
              priority
              sizes="(max-width: 768px) 820px, 1080px"
              className="relative z-[1] h-[clamp(350px,49svh,440px)] md:h-[clamp(440px,56svh,590px)] w-auto max-w-none drop-shadow-[0_28px_38px_rgba(14,14,13,0.18)] dark:drop-shadow-[0_28px_38px_rgba(0,0,0,0.55)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[2%] w-[min(65vw,320px)] h-6 rounded-[50%] bg-foreground/20 blur-xl"
            />
          </div>

          {/* Floating "that's me" Sticker Callout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[calc(50%+72px)] top-[8%] z-[3] hidden lg:block"
          >
            <p className="ml-8 inline-block -rotate-6 rounded-full bg-card/95 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground border border-border shadow-md">
              that&apos;s me <span className="text-accent font-bold">✦</span>
            </p>
          </div>

          {/* Left Column Floating Stack: Status Card + Identity Pill (Desktop >= lg) */}
          <div className="pointer-events-auto absolute left-0 top-[13%] bottom-5 z-[2] hidden w-[285px] lg:flex flex-col justify-between gap-3">
            <div className="rounded-[20px] border border-border bg-card/90 p-4 xl:p-5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.28)] backdrop-blur-md">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-solid" aria-hidden="true" />
                  Status
                </span>
                <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 font-bold text-[#14532D] dark:bg-[#14532D]/70 dark:text-[#BBF7D0]">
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

            <div className="w-fit flex items-center gap-3 rounded-full bg-[#141414] text-[#F5F5F0] dark:bg-card dark:border dark:border-border py-2 pl-2 pr-3 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]">
              <span className="relative flex-shrink-0">
                <Image
                  src={avatarImg}
                  alt="Mohammad Saquib avatar"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover object-top bg-card"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#141414] dark:border-card bg-[#2FBF55]"
                />
              </span>
              <div className="leading-tight pr-1">
                <p className="text-[13px] font-semibold">Mohammad Saquib</p>
                <p className="font-mono text-[10px] text-[#F5F5F0]/75 dark:text-muted-foreground">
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
            <div className="flex items-center gap-3 rounded-full bg-[#141414] text-[#F5F5F0] dark:bg-card dark:border dark:border-border py-2 pl-2 pr-3 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]">
              <span className="relative flex-shrink-0">
                <Image
                  src={avatarImg}
                  alt=""
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover object-top bg-card"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#141414] dark:border-card bg-[#2FBF55]"
                />
              </span>
              <div className="leading-tight pr-1">
                <p className="text-[13px] font-semibold">Mohammad Saquib</p>
                <p className="font-mono text-[10px] text-[#F5F5F0]/75 dark:text-muted-foreground">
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

          {/* Right Column Floating Stack: Tools Dark Card + Circular Stamp (Desktop >= lg) */}
          <div className="pointer-events-auto absolute right-0 top-[13%] bottom-5 z-[2] hidden w-[225px] lg:flex flex-col items-end justify-between gap-3">
            <div className="w-full overflow-hidden rounded-[20px] bg-[#141414]/95 text-[#F5F5F0] dark:bg-card/95 border border-white/10 dark:border-border shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)] backdrop-blur-md">
              <p className="px-4 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F5F0]/75 dark:text-muted-foreground">
                Tools
              </p>
              <ul className="text-[13px]">
                {HERO_TOOLS.map((tool) => (
                  <li
                    key={tool.code}
                    className="flex items-center gap-3 border-t border-white/10 dark:border-border/70 px-4 py-1.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid w-6 h-6 place-items-center rounded-[5px] font-mono text-[11px] font-bold ring-1 ring-inset ${tool.badgeClass}`}
                    >
                      {tool.code}
                    </span>
                    <span className="font-medium text-[#F5F5F0] dark:text-foreground">
                      {tool.name}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-white/10 dark:border-border/70 px-4 py-2 text-[11px] text-[#F5F5F0]/75 dark:text-muted-foreground">
                <span className="text-[#FF5C35] font-bold" aria-hidden="true">* </span>
                CorelDraw &amp; Lightroom included
              </p>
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

        {/* Bottom Metadata Ribbon */}
        <div className="relative z-[3] border-t border-border/80 bg-background/95 backdrop-blur-xs">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground items-center">
            <span className="text-foreground font-bold">Mohammad Saquib</span>
            <span className="text-right md:text-left whitespace-nowrap">
              Crafts{" "}
              <span className="text-accent font-bold">
                {SPECIALTIES[specialtyIdx]}
              </span>
            </span>
            <span className="hidden md:block">Vismora Studio — India</span>
            <a
              href="#projects"
              className="hidden md:inline-flex justify-self-end items-center gap-1.5 text-foreground hover:text-accent transition-colors font-bold"
            >
              <span>Scroll to work</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          {/* Mobile & Tablet Clean Intro + Primary CTAs (< lg) */}
          <div className="pb-8 pt-2 lg:hidden">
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
