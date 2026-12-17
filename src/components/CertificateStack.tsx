"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import Link from "next/link";
import { Award, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const certificates = [
  { file: "certificate.pdf", title: "Graphic Design Specialization", index: "01" },
  { file: "certificate_00.pdf", title: "Brand Identity & Visual Systems", index: "02" },
  { file: "certificate_02.pdf", title: "Typography & Layout Architecture", index: "03" },
  { file: "certificate_03.pdf", title: "Packaging Design & Prepress", index: "04" },
  { file: "certificate_04.pdf", title: "Adobe Illustrator Mastery", index: "05" },
  { file: "certificate_05.pdf", title: "Digital & Social Media Creative", index: "06" },
  { file: "certificate_06.pdf", title: "Creative Direction Foundations", index: "07" },
];

export function CertificateStack() {
  const [cards, setCards] = useState(certificates);
  const [exitX, setExitX] = useState(0);

  const cycleNext = () => {
    setExitX(-300);
    setCards((prev) => {
      const next = [...prev];
      const first = next.shift();
      if (first) next.push(first);
      return next;
    });
  };

  const cyclePrev = () => {
    setExitX(300);
    setCards((prev) => {
      const next = [...prev];
      const last = next.pop();
      if (last) next.unshift(last);
      return next;
    });
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 50;
    if (info.offset.x > swipeThreshold || info.offset.x < -swipeThreshold) {
      setExitX(info.offset.x);
      setCards((prev) => {
        const newCards = [...prev];
        const removed = newCards.shift();
        if (removed) newCards.push(removed);
        return newCards;
      });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Lightweight Interactive Card Stack (replaces heavy 7x PDF iframe embeds) */}
      <div className="relative w-full aspect-[1.414]">
        <AnimatePresence initial={false}>
          {cards.map((cert, index) => {
            if (index > 2) return null;
            const isTop = index === 0;

            return (
              <motion.div
                key={cert.file}
                className={`absolute inset-0 rounded-2xl overflow-hidden bg-card border-2 border-border p-6 sm:p-8 flex flex-col justify-between ${
                  isTop ? "z-30 cursor-grab active:cursor-grabbing shadow-2xl" :
                  index === 1 ? "z-20 shadow-xl" : "z-10 shadow-lg"
                }`}
                initial={{ scale: 0.9, y: 24, opacity: 0 }}
                animate={{
                  scale: 1 - index * 0.05,
                  y: index * 14,
                  x: isTop ? 0 : index === 1 ? 10 : 20,
                  rotate: isTop ? 0 : index === 1 ? 3 : 6,
                  opacity: 1 - index * 0.15,
                }}
                exit={{
                  x: exitX > 0 ? 300 : -300,
                  opacity: 0,
                  rotate: exitX > 0 ? 15 : -15,
                  transition: { duration: 0.25 }
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                drag={isTop ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={isTop ? handleDragEnd : undefined}
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    <Award className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground bg-muted px-3 py-1 rounded-full">
                    {cert.index} / 0{certificates.length}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-accent font-bold mb-1">
                    Verified Credential
                  </p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground leading-tight">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground mt-1">
                    Mohammad Saquib Ansari
                  </p>
                </div>

                {isTop && (
                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                      PDF Certificate
                    </span>
                    <Link
                      href={`/Documents/${cert.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-foreground text-background px-4 py-2 min-h-[40px] rounded-full font-bold text-xs shadow-md hover:scale-105 transition-transform inline-flex items-center gap-2"
                      onPointerDown={(e) => e.stopPropagation()}
                    >
                      <span>View Full PDF</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Accessible Manual Prev/Next Controls */}
      <div className="mt-10 flex items-center justify-between px-2">
        <button
          type="button"
          onClick={cyclePrev}
          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full border border-border bg-card text-xs font-mono uppercase tracking-wider text-foreground hover:border-accent transition-colors"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Prev<span className="sr-only">ious certificate</span></span>
        </button>
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          Swipe or click
        </span>
        <button
          type="button"
          onClick={cycleNext}
          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full border border-border bg-card text-xs font-mono uppercase tracking-wider text-foreground hover:border-accent transition-colors"
        >
          <span>Next<span className="sr-only"> certificate</span></span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
