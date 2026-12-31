"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Layers,
  LayoutGrid,
  MessageCircle,
  Package,
  Palette,
  Printer,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import Container from "@/components/ui/Container";
import {
  BRAND_TOUR_PROFILES,
  type BrandTourProfile,
  type TourArtwork,
} from "@/data/brandTourData";

const FAN_TRANSFORMS = [
  {
    rest: "-translate-x-[36%] translate-y-3 -rotate-[15deg]",
    hover: "group-hover:-translate-x-[48%] group-hover:-translate-y-1 group-hover:-rotate-[19deg]",
    z: "z-[1]",
  },
  {
    rest: "-translate-x-[18%] translate-y-1 -rotate-[7deg]",
    hover: "group-hover:-translate-x-[24%] group-hover:-translate-y-2.5 group-hover:-rotate-[9deg]",
    z: "z-[2]",
  },
  {
    rest: "translate-x-0 translate-y-0 rotate-0",
    hover: "group-hover:translate-x-0 group-hover:-translate-y-4 group-hover:rotate-0",
    z: "z-[3]",
  },
  {
    rest: "translate-x-[18%] translate-y-1 rotate-[7deg]",
    hover: "group-hover:translate-x-[24%] group-hover:-translate-y-2.5 group-hover:rotate-[9deg]",
    z: "z-[2]",
  },
  {
    rest: "translate-x-[36%] translate-y-3 rotate-[15deg]",
    hover: "group-hover:translate-x-[48%] group-hover:-translate-y-1 group-hover:rotate-[19deg]",
    z: "z-[1]",
  },
];

const TOUR_STEPS = [
  { id: "branding", num: "01", label: "Branding & Notes", icon: Palette },
  { id: "social", num: "02", label: "Social Campaigns", icon: Sparkles },
  { id: "packaging", num: "03", label: "Packaging Psychology", icon: Package },
  { id: "printing", num: "04", label: "Print & Hoardings", icon: Printer },
] as const;

type PrintFilter = "All" | "Hoardings" | "Banners" | "Posters";

function BrandFolderVisual({
  brand,
  onInspectArtwork,
}: {
  brand: BrandTourProfile;
  onInspectArtwork: (item: TourArtwork) => void;
}) {
  return (
    <div className="group relative h-[300px] sm:h-[340px] w-full max-w-[460px] mx-auto select-none">
      {/* Compact Manila Folder Base (smaller than fanned creative cards above it) */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[78%] max-w-[335px] h-[52%]"
      >
        <div className="absolute top-0 left-0 w-[40%] h-5 rounded-t-[12px] bg-[#D89B28] border-t border-x border-black/15" />
        <div className="absolute inset-x-0 top-4 bottom-0 rounded-[18px] rounded-tl-none bg-[#E6AB38] border border-black/10 shadow-inner" />
      </div>

      {/* Large Fanned Artwork Cards Emerging Proud of Folder */}
      <div className="relative z-10 h-full w-full flex items-end justify-center px-3">
        {brand.folderCards.map((card, idx) => {
          const fan = FAN_TRANSFORMS[idx] ?? FAN_TRANSFORMS[2];
          return (
            <button
              key={card.src}
              type="button"
              onClick={() => onInspectArtwork(card)}
              aria-label={`Inspect ${card.title} (${brand.name})`}
              className={`absolute bottom-[15%] w-[41%] max-w-[186px] aspect-[4/5] rounded-[10px] overflow-hidden bg-white shadow-[0_18px_36px_-14px_rgba(0,0,0,0.6)] ring-1 ring-black/15 transition-all duration-500 ease-out hover:z-30 hover:scale-105 cursor-pointer ${fan.rest} ${fan.hover} ${fan.z}`}
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(max-width: 768px) 38vw, 200px"
                className="object-cover object-center"
              />
            </button>
          );
        })}
      </div>

      {/* Compact Front Manila Folder Pocket */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-20 w-[78%] max-w-[335px] h-[35%] rounded-[18px] bg-gradient-to-b from-[#FCD363] via-[#F9C646] to-[#EEA928] border-t border-white/50 shadow-[0_-10px_24px_-12px_rgba(0,0,0,0.35)] px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#4E3302]">
            {brand.code}
          </span>
          <span className="inline-flex items-center rounded-full bg-[#141414]/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#3A2501]">
            {brand.folderCards.length} Samples
          </span>
        </div>

        <div className="flex items-end justify-between gap-3 border-t border-[#4E3302]/20 pt-2">
          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#4E3302] truncate">
              {brand.kicker}
            </p>
            <p className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#141414] truncate">
              {brand.name}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="grid w-7 h-7 place-items-center rounded-full bg-[#141414] text-white text-xs shrink-0"
          >
            ↗
          </span>
        </div>
      </div>
    </div>
  );
}

function BrandingStageView({
  brand,
  onInspectArtwork,
}: {
  brand: BrandTourProfile;
  onInspectArtwork: (item: TourArtwork) => void;
}) {
  const [pointerIdx, setPointerIdx] = useState(0);
  const pointers = brand.branding.pointers;
  const activePointer = pointers[pointerIdx] ?? pointers[0];

  useEffect(() => {
    setPointerIdx(0);
  }, [brand.id]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-border pb-4">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent font-bold">
            Step 01 · Branding &amp; Doodle Case Notes
          </span>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            {brand.branding.primaryBoard.title}
          </h3>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          {brand.branding.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Annotated Artboard + Interactive Onboarding Hotspot Pointers */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-2xl border border-border bg-[#FAF8F2] dark:bg-[#191917] p-3 sm:p-5 shadow-lg overflow-hidden">
            {/* Corner Masking Tape Accents */}
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute top-2 left-6 w-14 h-4 -rotate-6 bg-[#E9DCAE]/85 border border-black/10 z-20"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute top-2 right-6 w-14 h-4 rotate-6 bg-[#E9DCAE]/85 border border-black/10 z-20"
            />

            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-white dark:bg-[#111110] border border-border/80">
              <Image
                src={brand.branding.primaryBoard.src}
                alt={brand.branding.primaryBoard.alt}
                fill
                sizes="(max-width: 1024px) 94vw, 56vw"
                className="object-contain p-2 sm:p-4"
              />

              {/* Interactive Onboarding Beacon Hotspot Pins */}
              {pointers.map((ptr, idx) => {
                const isActive = idx === pointerIdx;
                return (
                  <button
                    key={ptr.id}
                    type="button"
                    onClick={() => setPointerIdx(idx)}
                    aria-label={`Inspect doodle pointer ${ptr.number}: ${ptr.headline}`}
                    aria-pressed={isActive}
                    style={{ left: `${ptr.xPct}%`, top: `${ptr.yPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 grid w-9 h-9 sm:w-10 sm:h-10 place-items-center rounded-full font-mono text-xs font-bold shadow-xl transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-accent-solid text-white scale-115 ring-4 ring-[#C8320F]/35"
                        : "bg-[#141414] text-white border-2 border-white/80 hover:scale-110 hover:bg-accent-solid"
                    }`}
                  >
                    {ptr.number}
                  </button>
                );
              })}

              {/* Zoom Artwork Button */}
              <button
                type="button"
                onClick={() => onInspectArtwork(brand.branding.primaryBoard)}
                aria-label={`Zoom ${brand.branding.primaryBoard.title}`}
                className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#141414]/85 text-white px-3 py-1.5 min-h-[34px] font-mono text-[10px] uppercase tracking-wider hover:bg-accent-solid transition-colors cursor-pointer"
              >
                <Expand className="w-3 h-3" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#5C5C58] dark:text-muted-foreground">
              <span>Click numbered pins (01–03) to reveal studio annotations</span>
              <span className="font-bold text-accent">
                Active Pin: {activePointer.number} / 0{pointers.length}
              </span>
            </div>
          </div>

          {/* Secondary Brand Boards Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {brand.branding.secondaryBoards.map((board) => (
              <button
                key={board.src}
                type="button"
                onClick={() => onInspectArtwork(board)}
                aria-label={`Inspect ${board.title}`}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-2.5 text-left hover:border-accent transition-colors cursor-pointer"
              >
                <div className="relative w-20 h-14 shrink-0 rounded-lg overflow-hidden bg-muted border border-border/60">
                  <Image
                    src={board.src}
                    alt={board.alt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">
                    {board.category}
                  </p>
                  <p className="font-display text-sm font-bold text-foreground truncate group-hover:text-accent transition-colors">
                    {board.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Doodle Notes & Highlighter Callout Coach-Mark Card */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="relative rounded-2xl border-2 border-dashed border-foreground/20 bg-[#FCFBF7] dark:bg-[#191917] p-6 sm:p-7 shadow-md">
            {/* Doodle Squiggle & Coach-Mark Header */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-border/80">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-bold">
                <span className="grid w-6 h-6 place-items-center rounded-full bg-accent-solid text-white text-[11px]">
                  {activePointer.number}
                </span>
                {activePointer.doodleTag}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#5C5C58] dark:text-muted-foreground">
                Doodle Callout
              </span>
            </div>

            <div className="mt-4">
              <span className="inline-block -rotate-1 bg-[#FEF08A] text-[#141414] px-2.5 py-0.5 rounded-sm font-mono text-xs font-bold tracking-wide shadow-xs">
                ✦ {activePointer.highlightPhrase}
              </span>

              <h4 className="mt-3 font-editorial italic text-2xl sm:text-[1.75rem] leading-tight text-foreground">
                {activePointer.headline}
              </h4>

              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                {activePointer.note}
              </p>
            </div>

            {/* Interactive Pointer Prev/Next Step Controls */}
            <div className="mt-6 pt-4 border-t border-border/70 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {pointers.map((ptr, idx) => (
                  <button
                    key={ptr.id}
                    type="button"
                    onClick={() => setPointerIdx(idx)}
                    aria-label={`Select doodle pointer ${ptr.number}`}
                    aria-pressed={idx === pointerIdx}
                    className={`px-2.5 py-1 min-h-[34px] rounded-full font-mono text-[11px] font-bold transition-colors ${
                      idx === pointerIdx
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {ptr.number}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPointerIdx((prev) => (prev + 1) % pointers.length)}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-accent hover:underline py-1.5 min-h-[36px]"
              >
                <span>Next Pointer</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground mb-1.5">
              Identity Strategy Summary
            </p>
            <p className="text-sm text-foreground/90 leading-relaxed">
              {brand.branding.doodleSummary}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialStageView({
  brand,
  onInspectArtwork,
}: {
  brand: BrandTourProfile;
  onInspectArtwork: (item: TourArtwork) => void;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const campaigns = brand.social.campaigns;
  const activeItem = campaigns[selectedIdx] ?? campaigns[0];

  useEffect(() => {
    setSelectedIdx(0);
  }, [brand.id]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-border pb-4">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent font-bold">
            Step 02 · Social Media Creatives &amp; Campaigns
          </span>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Scroll-stopping feed architecture
          </h3>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          {brand.social.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Live Phone Feed Simulator + Interactive Onboarding Strategy Tip */}
        <div className="lg:col-span-5 flex flex-col items-center gap-5">
          <div className="w-full max-w-[290px] rounded-[38px] bg-[#1b1b1b] p-[8px] text-white shadow-[0_28px_56px_-26px_rgba(0,0,0,0.65),inset_0_0_0_1.5px_#3a3a3a]">
            <div className="rounded-[30px] bg-[#111110] overflow-hidden border border-white/10">
              <div className="flex items-center justify-between px-5 pt-2.5 pb-2 text-[10px] font-mono text-white/80">
                <span>9:41</span>
                <span aria-hidden="true" className="h-3.5 w-14 rounded-full bg-black border border-white/10" />
                <span>5G</span>
              </div>

              <div className="flex items-center justify-between px-3.5 py-2 border-y border-white/10">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="grid w-7 h-7 shrink-0 place-items-center rounded-full bg-[#C8320F] font-mono text-[10px] font-bold text-white">
                    {brand.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="leading-tight truncate">
                    <p className="text-[11px] font-semibold text-white truncate">
                      {brand.handle}
                    </p>
                    <p className="text-[9px] text-white/60 truncate">
                      {activeItem.platform}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-[#FF8D70] font-bold">
                  {selectedIdx + 1}/{campaigns.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onInspectArtwork(activeItem)}
                aria-label={`Inspect ${activeItem.title} fullscreen`}
                className="group relative block w-full aspect-[4/5] bg-black overflow-hidden cursor-zoom-in"
              >
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="290px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>

              <div className="px-3.5 pt-2.5 pb-3.5 bg-[#141414]">
                <div className="flex items-center justify-between text-white/85">
                  <div className="flex items-center gap-3" aria-hidden="true">
                    <Heart className="w-4 h-4 text-[#FF5C35] fill-[#FF5C35]" />
                    <MessageCircle className="w-4 h-4" />
                    <Send className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIdx(
                          (prev) => (prev - 1 + campaigns.length) % campaigns.length
                        )
                      }
                      aria-label="Previous social campaign"
                      className="grid w-7 h-7 place-items-center rounded-full hover:bg-white/10 text-white transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIdx((prev) => (prev + 1) % campaigns.length)
                      }
                      aria-label="Next social campaign"
                      className="grid w-7 h-7 place-items-center rounded-full hover:bg-white/10 text-white transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-xs font-semibold text-white truncate">
                  {activeItem.title}
                </p>
              </div>
            </div>
          </div>

          {/* Active Campaign Onboarding Strategy Card */}
          <div className="w-full rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="rounded-full border border-accent/30 bg-background text-accent px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                {activeItem.metricBadge}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {activeItem.category}
              </span>
            </div>
            <p className="font-display text-base font-bold text-foreground">
              {activeItem.hookType}
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
              {activeItem.strategyNote}
            </p>
          </div>
        </div>

        {/* Right: Interactive 3x2 Creative Selector Grid */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
            {campaigns.map((item, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <div
                  key={item.src}
                  className={`group relative rounded-[16px] border overflow-hidden transition-all duration-300 ${
                    isSelected
                      ? "border-accent ring-2 ring-accent/40 shadow-lg -translate-y-0.5"
                      : "border-border hover:border-foreground/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-label={`Preview ${item.title} inside phone`}
                    aria-pressed={isSelected}
                    className="relative block aspect-[4/5] w-full bg-muted cursor-pointer overflow-hidden"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 240px"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </button>
                  <div className="bg-card px-3 py-2.5 flex items-center justify-between gap-2 border-t border-border/70">
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] uppercase tracking-wider text-accent font-bold truncate">
                        {item.category}
                      </p>
                      <p className="font-display text-xs sm:text-sm font-bold text-foreground truncate">
                        {item.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectArtwork(item)}
                      aria-label={`Zoom ${item.title}`}
                      className="grid w-8 h-8 shrink-0 place-items-center rounded-full bg-muted hover:bg-accent-solid hover:text-white text-foreground transition-colors"
                    >
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function PackagingStageView({
  brand,
  onInspectArtwork,
}: {
  brand: BrandTourProfile;
  onInspectArtwork: (item: TourArtwork) => void;
}) {
  const [layerIdx, setLayerIdx] = useState(0);
  const layers = brand.packaging.psychologyLayers;
  const activeLayer = layers[layerIdx] ?? layers[0];

  useEffect(() => {
    setLayerIdx(0);
  }, [brand.id]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-border pb-4">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent font-bold">
            Step 03 · Packaging Concept Psychology &amp; Real Mockups
          </span>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Why it wins on the physical shelf
          </h3>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          {brand.packaging.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Interactive Concept Psychology Selector Stack */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
          {layers.map((layer, idx) => {
            const isActive = idx === layerIdx;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setLayerIdx(idx)}
                aria-pressed={isActive}
                className={`w-full text-left rounded-2xl border p-5 transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-card border-accent shadow-md ring-2 ring-accent/25"
                    : "bg-card/55 border-border hover:border-foreground/30 hover:bg-card"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                    <span
                      className={`grid w-6 h-6 place-items-center rounded-full text-[11px] ${
                        isActive
                          ? "bg-accent-solid text-white"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {layer.number}
                    </span>
                    {layer.principle}
                  </span>
                </div>

                <h4 className="font-display text-lg font-bold text-foreground leading-snug">
                  {layer.cueTitle}
                </h4>

                {isActive && (
                  <div className="mt-3 pt-3 border-t border-border/70 space-y-2.5">
                    <span className="inline-block bg-[#FEF08A] text-[#141414] px-2 py-0.5 rounded-sm font-mono text-[11px] font-bold uppercase tracking-wide">
                      Psychology Cue: {layer.highlightWord}
                    </span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {layer.explanation}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Synchronized Real-Life Mockup Inspection Stage */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 rounded-2xl border border-border bg-[#EEEEEC] dark:bg-[#171716] p-5 sm:p-8 flex flex-col justify-between gap-5 shadow-md"
            style={{
              backgroundImage: "radial-gradient(var(--border) 1.2px, transparent 1.2px)",
              backgroundSize: "12px 12px",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#141414] text-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                {activeLayer.specChip}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-foreground">
                Real-Life Mockup · {activeLayer.number}/0{layers.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onInspectArtwork(activeLayer.mockup)}
              aria-label={`Zoom packaging mockup: ${activeLayer.mockup.title}`}
              className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-card border border-black/10 dark:border-white/10 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.5)] cursor-zoom-in"
            >
              <Image
                src={activeLayer.mockup.src}
                alt={activeLayer.mockup.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 56vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-lg font-bold text-foreground">
                  {activeLayer.mockup.title}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  {activeLayer.mockup.client} · {activeLayer.mockup.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onInspectArtwork(activeLayer.mockup)}
                className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-4 py-2 min-h-[38px] font-mono text-xs font-bold uppercase tracking-wider text-foreground hover:border-accent hover:text-accent transition-colors"
              >
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect Fullshot</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PrintStageView({
  brand,
  onInspectArtwork,
}: {
  brand: BrandTourProfile;
  onInspectArtwork: (item: TourArtwork) => void;
}) {
  const [filter, setFilter] = useState<PrintFilter>("All");
  const [selectedPrintIdx, setSelectedPrintIdx] = useState(0);

  const materials = useMemo(() => {
    if (filter === "All") return brand.printing.materials;
    const filtered = brand.printing.materials.filter((m) => m.format === filter);
    return filtered.length > 0 ? filtered : brand.printing.materials;
  }, [brand.printing.materials, filter]);

  useEffect(() => {
    setFilter("All");
    setSelectedPrintIdx(0);
  }, [brand.id]);

  useEffect(() => {
    setSelectedPrintIdx(0);
  }, [filter]);

  const activeMaterial = materials[selectedPrintIdx] ?? materials[0];

  return (
    <div className="space-y-6">
      {/* Brand Vermilion Banner Header */}
      <div className="rounded-2xl bg-accent-solid text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-md">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/95 font-semibold">
            Step 04 · Printing Materials (Hoardings, Banners &amp; Posters)
          </span>
          <h3 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Built for streets, stalls &amp; press runs.
          </h3>
        </div>

        {/* Interactive Medium Tabs */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter print medium">
          {(["All", "Hoardings", "Banners", "Posters"] as PrintFilter[]).map((tab) => {
            const hasItems =
              tab === "All" ||
              brand.printing.materials.some((m) => m.format === tab);
            if (!hasItems) return null;
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-2 min-h-[38px] font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  active
                    ? "bg-[#141414] text-white shadow-md"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Halftone Print Showcase Panel with Brand Rail */}
      <div className="rounded-[24px] overflow-hidden border border-border shadow-md flex flex-col lg:flex-row">
        {/* Vertical Brand Typographic Rail */}
        <div className="shrink-0 lg:w-[96px] py-4 px-6 lg:py-8 lg:px-0 flex items-center justify-center bg-accent-solid text-white">
          <span className="font-display font-bold text-2xl sm:text-3xl lg:text-5xl tracking-tight lg:[writing-mode:vertical-rl] lg:rotate-180 select-none">
            {activeMaterial.format}
          </span>
        </div>

        {/* Halftone Canvas + Interactive Print Selector */}
        <div
          className="flex-1 bg-[#EEEEEC] dark:bg-[#171716] p-6 sm:p-8 lg:p-10 space-y-6"
          style={{
            backgroundImage: "radial-gradient(var(--border) 1.2px, transparent 1.2px)",
            backgroundSize: "12px 12px",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Focused Print Mockup */}
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onInspectArtwork(activeMaterial)}
                aria-label={`Inspect ${activeMaterial.title}`}
                className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-card border border-black/10 dark:border-white/10 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.5)] cursor-zoom-in"
              >
                <Image
                  src={activeMaterial.src}
                  alt={activeMaterial.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 52vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            </div>

            {/* Print Production Specs Onboarding Card */}
            <div className="lg:col-span-5 rounded-2xl bg-card border border-border p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border/70 pb-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                  {activeMaterial.category}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Spec Sheet 0{selectedPrintIdx + 1}
                </span>
              </div>

              <h4 className="font-display text-2xl font-bold text-foreground leading-tight">
                {activeMaterial.title}
              </h4>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {activeMaterial.notes}
              </p>

              <dl className="grid grid-cols-1 gap-2 pt-2 border-t border-border/70 font-mono text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Dimensions</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {activeMaterial.dimensions}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Print Stock</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {activeMaterial.finish}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Sightline</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {activeMaterial.viewingDistance}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Interactive Print Piece Switcher Thumbnails */}
          {materials.length > 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-border/70">
              {materials.map((item, idx) => {
                const active = idx === selectedPrintIdx;
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setSelectedPrintIdx(idx)}
                    aria-pressed={active}
                    className={`rounded-xl border p-2 text-left transition-all cursor-pointer bg-card ${
                      active
                        ? "border-accent ring-2 ring-accent/30 shadow-md"
                        : "border-border opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-muted mb-2">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                    </div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-accent font-bold truncate">
                      {item.format}
                    </p>
                    <p className="font-display text-xs font-bold text-foreground truncate">
                      {item.title}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function WorkShowcase() {
  const [activeBrandIdx, setActiveBrandIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"tour" | "all">("tour");
  const [lightboxItem, setLightboxItem] = useState<TourArtwork | null>(null);
  const tourStageRef = useRef<HTMLDivElement>(null);

  const activeBrand = BRAND_TOUR_PROFILES[activeBrandIdx] ?? BRAND_TOUR_PROFILES[0];

  const allBrandArtworks = useMemo(() => {
    const list: TourArtwork[] = [];
    list.push(
      ...activeBrand.folderCards,
      activeBrand.branding.primaryBoard,
      ...activeBrand.branding.secondaryBoards,
      ...activeBrand.social.campaigns,
      ...activeBrand.packaging.psychologyLayers.map((l) => l.mockup),
      ...activeBrand.printing.materials
    );
    return list;
  }, [activeBrand]);

  const currentLightboxIdx = lightboxItem
    ? allBrandArtworks.findIndex(
        (a) => a.src === lightboxItem.src && a.title === lightboxItem.title
      )
    : -1;

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      } else if (e.key === "ArrowRight" && currentLightboxIdx >= 0) {
        setLightboxItem(
          allBrandArtworks[(currentLightboxIdx + 1) % allBrandArtworks.length]
        );
      } else if (e.key === "ArrowLeft" && currentLightboxIdx >= 0) {
        setLightboxItem(
          allBrandArtworks[
            (currentLightboxIdx - 1 + allBrandArtworks.length) %
              allBrandArtworks.length
          ]
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem, currentLightboxIdx, allBrandArtworks]);

  function startTourAtStep(step: number) {
    setViewMode("tour");
    setActiveStepIdx(step);
    tourStageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function switchBrand(idx: number) {
    setActiveBrandIdx(idx);
    setActiveStepIdx(0);
  }

  const progressPct = ((activeStepIdx + 1) / TOUR_STEPS.length) * 100;

  return (
    <section
      id="work-showcase"
      className="scroll-mt-24 py-16 md:py-24 bg-background text-foreground relative overflow-x-clip"
    >
      <Container className="space-y-14 md:space-y-18">
        {/* Section Header + Brand Selector Tabs */}
        <header>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="inline-flex items-center gap-2 text-foreground font-bold">
              <span className="w-2 h-2 rounded-full bg-accent-solid" aria-hidden="true" />
              05 / PROJECT SAMPLE SHOWCASE
            </span>
            <span>INTERACTIVE SEQUENTIAL BRAND TOUR</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-foreground leading-[1.02]">
                Built for the{" "}
                <span className="font-editorial italic font-normal text-accent">
                  feed &amp; the shelf.
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                Pick a brand world below to walk sequentially from foundational doodle notes and social campaigns to packaging psychology and print hoardings.
              </p>
            </div>

            {/* Interactive Brand World Selector Pills */}
            <div
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border bg-card p-1.5 shadow-sm self-start lg:self-end"
              role="group"
              aria-label="Select brand portfolio tour"
            >
              {BRAND_TOUR_PROFILES.map((brand, idx) => {
                const isSelected = idx === activeBrandIdx;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => switchBrand(idx)}
                    className={`rounded-full px-4 py-2 min-h-[40px] font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isSelected
                        ? "bg-accent-solid text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {brand.indexNumber} · {brand.name}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* STEP 00: 2-Column Grid — Left: Main Brand Folder · Right: Brand Briefing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center rounded-[28px] border border-border bg-card/65 p-6 sm:p-10 shadow-sm">
          {/* Left Column: One Main Interactive Brand Folder */}
          <div className="lg:col-span-6">
            <BrandFolderVisual
              brand={activeBrand}
              onInspectArtwork={setLightboxItem}
            />
          </div>

          {/* Right Column: Brand Briefing + Guided Tour Launch */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <span className="rounded-full border border-accent/30 bg-background text-accent font-bold px-3 py-1">
                {activeBrand.kicker}
              </span>
              <span>{activeBrand.timeline}</span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-[1.1]">
                {activeBrand.briefHeadline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {activeBrand.briefSummary}
              </p>
            </div>

            {/* Highlighted Challenge Brief Box */}
            <div className="rounded-2xl border border-border bg-background/80 p-4 sm:p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent mb-1.5">
                Core Brand Brief &amp; Challenge
              </p>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {activeBrand.challenge}
              </p>
            </div>

            {/* Clickable 4-Step Quick Deliverables Roadmap */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeBrand.deliverables.map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => startTourAtStep(idx)}
                  className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 min-h-[42px] text-left font-mono text-[11px] font-medium text-foreground hover:border-accent hover:text-accent transition-colors cursor-pointer"
                >
                  <span className="truncate">{item}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 ml-2" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => startTourAtStep(0)}
                className="inline-flex items-center gap-2 rounded-full bg-accent-solid hover:bg-[#a9280a] text-white px-6 py-3 min-h-[44px] font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                <span>Start Interactive Brand Tour</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Role: {activeBrand.role}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Onboarding Tour HUD + Sequential 4-Stage Walkthrough */}
        <div ref={tourStageRef} className="scroll-mt-24 space-y-8">
          {/* Tour Progress Stepper Bar */}
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-solid text-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                  {activeBrand.name} Tour
                </span>
                <span className="font-mono text-xs font-bold text-foreground">
                  {viewMode === "tour"
                    ? `Step ${activeStepIdx + 1} of ${TOUR_STEPS.length}`
                    : "All 4 Sequential Stages"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setViewMode((prev) => (prev === "tour" ? "all" : "tour"))
                  }
                  aria-pressed={viewMode === "all"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 min-h-[36px] font-mono text-[11px] font-bold uppercase tracking-wider text-foreground hover:border-accent transition-colors cursor-pointer"
                >
                  {viewMode === "tour" ? (
                    <>
                      <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Expand All 4 Steps</span>
                    </>
                  ) : (
                    <>
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Guided Step Mode</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Linear Progress Indicator */}
            {viewMode === "tour" && (
              <div
                aria-hidden="true"
                className="h-1.5 w-full rounded-full bg-muted overflow-hidden"
              >
                <div
                  className="h-full bg-accent-solid rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            )}

            {/* 4 Step Tabs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {TOUR_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = viewMode === "tour" && idx === activeStepIdx;
                const isDone = viewMode === "tour" && idx < activeStepIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      setViewMode("tour");
                      setActiveStepIdx(idx);
                    }}
                    aria-pressed={isActive}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 min-h-[44px] text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-foreground text-background border-foreground shadow-sm"
                        : "bg-background/70 text-foreground border-border hover:border-accent/60"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive
                          ? "text-background"
                          : isDone
                          ? "text-[#157A3D]"
                          : "text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p
                        className={`font-mono text-[9px] uppercase tracking-wider ${
                          isActive ? "text-background/90" : "text-muted-foreground"
                        }`}
                      >
                        Step {step.num}
                      </p>
                      <p className="font-display text-xs sm:text-sm font-bold truncate">
                        {step.label}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Walkthrough Stage Content */}
          {viewMode === "tour" ? (
            <div className="rounded-[28px] border border-border bg-card/50 p-5 sm:p-8 md:p-10 shadow-sm space-y-8">
              {activeStepIdx === 0 && (
                <BrandingStageView
                  brand={activeBrand}
                  onInspectArtwork={setLightboxItem}
                />
              )}
              {activeStepIdx === 1 && (
                <SocialStageView
                  brand={activeBrand}
                  onInspectArtwork={setLightboxItem}
                />
              )}
              {activeStepIdx === 2 && (
                <PackagingStageView
                  brand={activeBrand}
                  onInspectArtwork={setLightboxItem}
                />
              )}
              {activeStepIdx === 3 && (
                <PrintStageView
                  brand={activeBrand}
                  onInspectArtwork={setLightboxItem}
                />
              )}

              {/* Bottom Onboarding Step Navigation Bar */}
              <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={activeStepIdx === 0}
                  onClick={() => setActiveStepIdx((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 min-h-[44px] font-mono text-xs font-bold uppercase tracking-wider text-foreground hover:border-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous Step</span>
                </button>

                {activeStepIdx < TOUR_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStepIdx((prev) => prev + 1);
                      tourStageRef.current?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-accent-solid hover:bg-[#a9280a] text-white px-6 py-2.5 min-h-[44px] font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                  >
                    <span>
                      Next: {TOUR_STEPS[activeStepIdx + 1]?.label}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        switchBrand(
                          (activeBrandIdx + 1) % BRAND_TOUR_PROFILES.length
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 min-h-[44px] font-mono text-xs font-bold uppercase tracking-wider text-foreground hover:border-accent transition-all cursor-pointer"
                    >
                      <span>
                        Tour{" "}
                        {
                          BRAND_TOUR_PROFILES[
                            (activeBrandIdx + 1) % BRAND_TOUR_PROFILES.length
                          ].name
                        }
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-accent-solid hover:bg-[#a9280a] text-white px-6 py-2.5 min-h-[44px] font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Book Similar Brand Tour</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-12">
              <div className="rounded-[28px] border border-border bg-card/50 p-5 sm:p-8 md:p-10 shadow-sm">
                <BrandingStageView
                  brand={activeBrand}
                  onInspectArtwork={setLightboxItem}
                />
              </div>
              <div className="rounded-[28px] border border-border bg-card/50 p-5 sm:p-8 md:p-10 shadow-sm">
                <SocialStageView
                  brand={activeBrand}
                  onInspectArtwork={setLightboxItem}
                />
              </div>
              <div className="rounded-[28px] border border-border bg-card/50 p-5 sm:p-8 md:p-10 shadow-sm">
                <PackagingStageView
                  brand={activeBrand}
                  onInspectArtwork={setLightboxItem}
                />
              </div>
              <div className="rounded-[28px] border border-border bg-card/50 p-5 sm:p-8 md:p-10 shadow-sm">
                <PrintStageView
                  brand={activeBrand}
                  onInspectArtwork={setLightboxItem}
                />
              </div>
            </div>
          )}
        </div>
      </Container>

      {/* Accessible Lightbox Preview Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Previewing ${lightboxItem.title}`}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl bg-[#141414] border border-white/15 text-[#F5F5F0] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF5C35]">
                  {lightboxItem.client} · {lightboxItem.category}
                </p>
                <p className="font-display text-lg font-bold truncate">
                  {lightboxItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close preview"
                className="grid w-11 h-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-accent-solid text-white transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative h-[58vh] sm:h-[68vh] w-full bg-[#0b0b0b]">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                fill
                sizes="90vw"
                className="object-contain p-3 sm:p-6"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-xs text-white/75">
              <span>
                {currentLightboxIdx >= 0
                  ? `${currentLightboxIdx + 1} / ${allBrandArtworks.length}`
                  : "Artwork Preview"}
              </span>
              {currentLightboxIdx >= 0 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem(
                        allBrandArtworks[
                          (currentLightboxIdx - 1 + allBrandArtworks.length) %
                            allBrandArtworks.length
                        ]
                      )
                    }
                    aria-label="Previous artwork"
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 min-h-[40px] text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem(
                        allBrandArtworks[
                          (currentLightboxIdx + 1) % allBrandArtworks.length
                        ]
                      )
                    }
                    aria-label="Next artwork"
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 min-h-[40px] text-white transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
