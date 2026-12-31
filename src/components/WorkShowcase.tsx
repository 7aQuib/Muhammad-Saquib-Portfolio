"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import Container from "@/components/ui/Container";
import {
  CLIENT_PHONE_FEEDS,
  FEATURED_SOCIAL_POST,
  FOLDER_DECKS,
  PRINT_MOCKUP_PANELS,
  SOCIAL_GRID_ITEMS,
  type ClientPhoneFeed,
  type FolderDeck,
  type PrintMockupPanel,
  type ShowcaseArtwork,
} from "@/data/showcaseSamples";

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

const RAIL_BG_CLASS: Record<PrintMockupPanel["railTheme"], string> = {
  brand: "bg-accent-solid text-white",
  charcoal: "bg-[#141414] text-[#F5F5F0]",
};

function ArchiveFolderDeck({
  deck,
  onSelectArtwork,
}: {
  deck: FolderDeck;
  onSelectArtwork: (item: ShowcaseArtwork) => void;
}) {
  return (
    <article className="flex flex-col">
      {/* Compact Manila Folder Base Holding Larger Prominence Fanned Creative Cards */}
      <div className="group relative h-[300px] sm:h-[340px] w-full max-w-[460px] mx-auto select-none">
        {/* Compact Folder Back Silhouette (lower 52%) */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[78%] max-w-[335px] h-[52%]"
        >
          {/* Small Folder Index Tab */}
          <div className="absolute top-0 left-0 w-[40%] h-5 rounded-t-[12px] bg-[#D89B28] border-t border-x border-black/15" />
          {/* Folder Back Leaf */}
          <div className="absolute inset-x-0 top-4 bottom-0 rounded-[18px] rounded-tl-none bg-[#E6AB38] border border-black/10 shadow-inner" />
        </div>

        {/* Fanned Creative Artwork Cards — Taller & Wider Than Folder Base */}
        <div className="relative z-10 h-full w-full flex items-end justify-center px-3">
          {deck.cards.map((card, idx) => {
            const fan = FAN_TRANSFORMS[idx] ?? FAN_TRANSFORMS[2];
            return (
              <button
                key={card.src}
                type="button"
                onClick={() => onSelectArtwork(card)}
                aria-label={`Inspect ${card.title} (${card.client})`}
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

        {/* Compact Front Manila Pocket */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-20 w-[78%] max-w-[335px] h-[35%] rounded-[18px] bg-gradient-to-b from-[#FCD363] via-[#F9C646] to-[#EEA928] border-t border-white/50 shadow-[0_-10px_24px_-12px_rgba(0,0,0,0.35)] px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#4E3302]">
              {deck.code}
            </span>
            <span className="inline-flex items-center rounded-full bg-[#141414]/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#3A2501]">
              {deck.cards.length} Shots
            </span>
          </div>

          <div className="flex items-end justify-between gap-3 border-t border-[#4E3302]/20 pt-2">
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#4E3302] truncate">
                {deck.kicker}
              </p>
              <p className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#141414] truncate">
                {deck.title}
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

      {/* Folder Context & Deliverable Pills */}
      <div className="mt-5 max-w-[460px] mx-auto w-full">
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {deck.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {deck.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function ClientPhoneRow({
  feed,
  onSelectArtwork,
}: {
  feed: ClientPhoneFeed;
  onSelectArtwork: (item: ShowcaseArtwork) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activePost = feed.posts[activeIdx] ?? feed.posts[0];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + feed.posts.length) % feed.posts.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % feed.posts.length);

  return (
    <div className="py-10 md:py-14">
      <div className="relative flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8">
        {/* Left Flanking Flat Feed Previews (Desktop) */}
        <div className="hidden lg:grid grid-cols-2 gap-4 w-full max-w-[360px]">
          {feed.posts.slice(0, 2).map((post, idx) => (
            <button
              key={post.src}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Select ${post.title}`}
              className={`relative aspect-[4/5] rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                activeIdx === idx
                  ? "border-accent ring-2 ring-accent/30 scale-[1.02] opacity-100 shadow-lg"
                  : "border-border opacity-55 hover:opacity-90"
              }`}
            >
              <Image
                src={post.src}
                alt={post.alt}
                fill
                sizes="180px"
                className="object-cover object-center"
              />
            </button>
          ))}
        </div>

        {/* Centerpiece Realistic Mobile Mockup Frame */}
        <div className="relative shrink-0 w-[268px] sm:w-[284px] rounded-[40px] bg-[#1b1b1b] p-[9px] text-white shadow-[0_32px_64px_-28px_rgba(0,0,0,0.65),inset_0_0_0_1.5px_#3a3a3a]">
          <div className="rounded-[31px] bg-[#111110] overflow-hidden border border-white/10">
            {/* Phone Status & Notch Bar */}
            <div className="flex items-center justify-between px-5 pt-2.5 pb-2 text-[10px] font-mono text-white/80">
              <span>9:41</span>
              <span aria-hidden="true" className="h-3.5 w-16 rounded-full bg-black border border-white/10" />
              <span>5G</span>
            </div>

            {/* Social Account Header */}
            <div className="flex items-center justify-between px-3.5 py-2 border-y border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <span className="grid w-7 h-7 shrink-0 place-items-center rounded-full bg-[#C8320F] font-mono text-[10px] font-bold text-white">
                  {feed.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="leading-tight truncate">
                  <p className="text-[11px] font-semibold text-white truncate">
                    {feed.handle}
                  </p>
                  <p className="text-[9px] text-white/60 truncate">{feed.name}</p>
                </div>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-wider text-white/50">
                {activeIdx + 1}/{feed.posts.length}
              </span>
            </div>

            {/* Active 4:5 Feed Creative */}
            <button
              type="button"
              onClick={() => onSelectArtwork(activePost)}
              aria-label={`Zoom ${activePost.title}`}
              className="group relative block w-full aspect-[4/5] bg-black overflow-hidden cursor-zoom-in"
            >
              <Image
                src={activePost.src}
                alt={activePost.alt}
                fill
                sizes="270px"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            {/* Bottom Feed Bar & Dot Controls */}
            <div className="px-3.5 pt-2.5 pb-3.5 bg-[#141414]">
              <div className="flex items-center justify-between text-white/85">
                <div className="flex items-center gap-3" aria-hidden="true">
                  <Heart className="w-4 h-4 text-[#FF5C35] fill-[#FF5C35]" />
                  <MessageCircle className="w-4 h-4" />
                  <Send className="w-4 h-4" />
                </div>

                {/* Accessible Prev/Dots/Next Strip */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={`Previous ${feed.name} post`}
                    className="grid w-7 h-7 place-items-center rounded-full hover:bg-white/10 text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <div className="flex items-center gap-0.5">
                    {feed.posts.map((post, idx) => (
                      <button
                        key={post.src}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Show post ${idx + 1} of ${feed.posts.length} for ${feed.name}`}
                        aria-pressed={activeIdx === idx}
                        className="grid w-6 h-8 place-items-center"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all ${
                            activeIdx === idx ? "w-4 bg-[#FF5C35]" : "w-1.5 bg-white/35"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={`Next ${feed.name} post`}
                    className="grid w-7 h-7 place-items-center rounded-full hover:bg-white/10 text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <p className="mt-2 text-[11px] font-medium text-white truncate">
                {activePost.title}
              </p>
            </div>
          </div>
        </div>

        {/* Right Flanking Flat Feed Previews (Desktop) */}
        <div className="hidden lg:grid grid-cols-2 gap-4 w-full max-w-[360px]">
          {feed.posts.slice(2, 4).map((post, idx) => {
            const actualIndex = idx + 2;
            return (
              <button
                key={post.src}
                type="button"
                onClick={() => setActiveIdx(actualIndex)}
                aria-label={`Select ${post.title}`}
                className={`relative aspect-[4/5] rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                  activeIdx === actualIndex
                    ? "border-accent ring-2 ring-accent/30 scale-[1.02] opacity-100 shadow-lg"
                    : "border-border opacity-55 hover:opacity-90"
                }`}
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  sizes="180px"
                  className="object-cover object-center"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean Hairline Footer Below Feed Strip */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-t border-border/70 pt-4">
        <div className="flex items-baseline gap-3">
          <h4 className="font-display text-lg font-bold text-foreground">{feed.name}</h4>
          <span className="font-mono text-xs text-muted-foreground">{feed.handle}</span>
        </div>
        <p className="text-sm text-muted-foreground">{feed.summary}</p>
      </div>
    </div>
  );
}

export function WorkShowcase() {
  const [lightboxItem, setLightboxItem] = useState<ShowcaseArtwork | null>(null);

  const allArtworks = useMemo(() => {
    const items: ShowcaseArtwork[] = [];
    FOLDER_DECKS.forEach((d) => items.push(...d.cards));
    items.push(FEATURED_SOCIAL_POST, ...SOCIAL_GRID_ITEMS);
    CLIENT_PHONE_FEEDS.forEach((f) => items.push(...f.posts));
    PRINT_MOCKUP_PANELS.forEach((p) => items.push(...p.items));
    return items;
  }, []);

  const currentLightboxIndex = lightboxItem
    ? allArtworks.findIndex((a) => a.src === lightboxItem.src && a.title === lightboxItem.title)
    : -1;

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      } else if (e.key === "ArrowRight" && currentLightboxIndex >= 0) {
        setLightboxItem(allArtworks[(currentLightboxIndex + 1) % allArtworks.length]);
      } else if (e.key === "ArrowLeft" && currentLightboxIndex >= 0) {
        setLightboxItem(
          allArtworks[(currentLightboxIndex - 1 + allArtworks.length) % allArtworks.length]
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem, currentLightboxIndex, allArtworks]);

  return (
    <section
      id="work-showcase"
      className="scroll-mt-24 py-16 md:py-24 bg-background text-foreground relative overflow-x-clip"
    >
      <Container className="space-y-20 md:space-y-28">
        {/* 1. Section Header + 2 Interactive Manila Archive Folders */}
        <div>
          <header className="mb-12 md:mb-16">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              <span className="inline-flex items-center gap-2 text-foreground font-bold">
                <span className="w-2 h-2 rounded-full bg-accent-solid" aria-hidden="true" />
                05 / PROJECT SAMPLE SHOWCASE
              </span>
              <span>CURATED CREATIVES, SOCIAL FEEDS &amp; PRINT MOCKUPS</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-foreground leading-[1.02]">
                Built for the{" "}
                <span className="font-editorial italic font-normal text-accent">
                  feed &amp; the shelf.
                </span>
              </h2>
              <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
                A visual archive of shipped client posts, packaging families, and outdoor mockups. Click any artwork to inspect in full detail.
              </p>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12">
            {FOLDER_DECKS.map((deck) => (
              <ArchiveFolderDeck
                key={deck.id}
                deck={deck}
                onSelectArtwork={setLightboxItem}
              />
            ))}
          </div>
        </div>

        {/* 2. Social Media Creative Bento + Featured Instagram Frame */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                Social media creative
              </h3>
              <div className="mt-2 h-[3px] w-24 rounded-full bg-accent-solid" aria-hidden="true" />
            </div>
            <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
              Launch campaigns, festive stories, Blinkit speed-commerce ads, and typographic series crafted for scroll stoppage.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(250px,300px)_1fr] gap-8 lg:gap-10 items-center">
            {/* Left Tilted Live Instagram Frame */}
            <div className="max-w-[300px] mx-auto w-full -rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="rounded-[22px] bg-white text-[#141414] border border-black/10 p-3.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="grid w-7 h-7 place-items-center rounded-full bg-[#C8320F] text-white font-mono text-[10px] font-bold">
                      RÜ
                    </span>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-[#141414]">rus.organic</p>
                      <p className="text-[10px] text-[#5C5C58]">Featured Campaign</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#5C5C58]" aria-hidden="true" />
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxItem(FEATURED_SOCIAL_POST)}
                  aria-label={`Inspect ${FEATURED_SOCIAL_POST.title}`}
                  className="relative block w-full aspect-[4/5] rounded-[12px] overflow-hidden bg-[#f5f5f0] cursor-zoom-in"
                >
                  <Image
                    src={FEATURED_SOCIAL_POST.src}
                    alt={FEATURED_SOCIAL_POST.alt}
                    fill
                    sizes="280px"
                    className="object-cover object-center"
                  />
                </button>

                <div className="mt-2.5 flex items-center justify-between text-[#141414]">
                  <div className="flex items-center gap-3" aria-hidden="true">
                    <Heart className="w-4 h-4 text-[#C8320F] fill-[#C8320F]" />
                    <MessageCircle className="w-4 h-4" />
                    <Send className="w-4 h-4" />
                  </div>
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-[11px] text-[#5C5C58] truncate">
                  <span className="font-semibold text-[#141414]">rus.organic</span> Grab your wellness blend — Say ABC &amp; Save 15%
                </p>
              </div>
            </div>

            {/* Right 4x2 Bento Feed Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 md:gap-4">
              {SOCIAL_GRID_ITEMS.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Inspect ${item.title} (${item.client})`}
                  className="group relative aspect-[4/5] w-full rounded-[14px] overflow-hidden border border-border bg-card shadow-sm hover:-translate-y-1 hover:shadow-xl hover:border-accent/50 transition-all duration-300 cursor-zoom-in"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 23vw, 220px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Interactive Client Feed Phone Carousels */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Client Feed Systems
              </span>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                In-hand campaign previews
              </h3>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Cycle through live campaign posts inside the mobile frame or click side thumbnails to preview.
            </p>
          </div>

          <div className="divide-y divide-border">
            {CLIENT_PHONE_FEEDS.map((feed) => (
              <ClientPhoneRow
                key={feed.id}
                feed={feed}
                onSelectArtwork={setLightboxItem}
              />
            ))}
          </div>
        </div>

        {/* 4. Print, Billboard & Studio Mockup Showcase Panels */}
        <div className="space-y-8">
          {/* Brand Vermilion Showcase Intro Banner */}
          <div className="rounded-[28px] bg-accent-solid text-white p-8 sm:p-12 md:p-14 border border-border shadow-xl relative overflow-hidden">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/95 font-semibold">
              Print, OOH &amp; Brand Collateral Mockups
            </p>
            <h3 className="mt-3 font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-white">
              Mockups off the screen,{" "}
              <span className="font-editorial italic font-normal text-white underline decoration-white/45 underline-offset-8">
                built for reality.
              </span>
            </h3>
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/95 leading-relaxed">
              From hand-held launch posters and golden-hour city billboards to executive stationery, cold-pressed multi-SKU packs, and corporate merchandise.
            </p>
          </div>

          {/* Halftone Studio Panels with Alternating Vertical Typography Rail */}
          <div className="space-y-8">
            {PRINT_MOCKUP_PANELS.map((panel) => (
              <figure
                key={panel.id}
                className={`rounded-[24px] overflow-hidden border border-border shadow-md flex flex-col ${
                  panel.reverseOnDesktop ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                {/* Signature Vertical Typographic Rail */}
                <div
                  className={`shrink-0 lg:w-[96px] xl:w-[118px] py-4 px-6 lg:py-8 lg:px-0 flex items-center justify-center ${RAIL_BG_CLASS[panel.railTheme]}`}
                >
                  <span className="font-display font-bold text-2xl sm:text-3xl lg:text-5xl tracking-tight lg:[writing-mode:vertical-rl] lg:rotate-180 select-none">
                    {panel.railTitle}
                  </span>
                </div>

                {/* Halftone Textured Studio Canvas */}
                <div
                  className="flex-1 bg-[#EEEEEC] dark:bg-[#171716] p-6 sm:p-8 md:p-12 flex flex-col items-center justify-center gap-6"
                  style={{
                    backgroundImage:
                      "radial-gradient(var(--border) 1.2px, transparent 1.2px)",
                    backgroundSize: "12px 12px",
                  }}
                >
                  <div
                    className={`w-full grid gap-6 items-center ${
                      panel.items.length > 1
                        ? "grid-cols-1 md:grid-cols-2 max-w-5xl"
                        : "grid-cols-1 max-w-3xl"
                    }`}
                  >
                    {panel.items.map((item) => (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setLightboxItem(item)}
                        aria-label={`Inspect mockup: ${item.title}`}
                        className="group relative aspect-[4/3] w-full rounded-[10px] overflow-hidden bg-card border border-black/10 dark:border-white/10 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.5)] hover:-translate-y-1 transition-transform duration-300 cursor-zoom-in"
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes={
                            panel.items.length > 1
                              ? "(max-width: 768px) 92vw, 480px"
                              : "(max-width: 768px) 92vw, 760px"
                          }
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>
                    ))}
                  </div>

                  <figcaption className="text-center max-w-2xl">
                    <p className="font-display text-base sm:text-lg font-bold text-foreground">
                      {panel.caption}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                      {panel.subcaption}
                    </p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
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
                {currentLightboxIndex + 1} / {allArtworks.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem(
                      allArtworks[
                        (currentLightboxIndex - 1 + allArtworks.length) % allArtworks.length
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
                      allArtworks[(currentLightboxIndex + 1) % allArtworks.length]
                    )
                  }
                  aria-label="Next artwork"
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 min-h-[40px] text-white transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
