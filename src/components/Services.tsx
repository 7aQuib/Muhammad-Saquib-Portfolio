"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { services } from "@/data/services";
import { ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { requestChecklist } from "@/app/actions/checklist";

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPending, startTransition] = useTransition();
  const [checklistState, setChecklistState] = useState<{ status: "idle" | "success" | "error"; message?: string; downloadUrl?: string }>({ status: "idle" });

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLAnchorElement>('.service-card');

    cards.forEach((card, index) => {
      if (index === cards.length - 1) return;

      const nextCard = cards[index + 1];

      gsap.to(card, {
        scale: 0.94,
        filter: "brightness(0.4)",
        scrollTrigger: {
          trigger: nextCard,
          start: "top center",
          end: `top top+=${96 + ((index + 1) * 32)}`,
          scrub: true,
        }
      });
    });
  }, { scope: containerRef });

  const handleChecklistSubmit = (formData: FormData) => {
    setChecklistState({ status: "idle" });
    startTransition(async () => {
      const res = await requestChecklist(formData);
      if (res?.error) {
        setChecklistState({ status: "error", message: res.error });
      } else {
        setChecklistState({
          status: "success",
          downloadUrl: res.downloadUrl || "/downloads/brand-identity-audit-checklist.html",
        });
      }
    });
  };

  return (
    <section id="services" className="scroll-mt-24 py-14 md:py-20 relative bg-background border-y border-border" ref={containerRef}>
      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-card rounded-full border border-border text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3 shadow-sm">
              <span>04 / SERVICES & CAPABILITY</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-foreground tracking-tight mb-4 font-bold">
              Your vision.{" "}
              <span className="font-editorial italic font-normal text-foreground/90 block sm:inline">
                My craft.
              </span>
            </h2>
            <p className="text-base md:text-lg font-light text-muted-foreground leading-relaxed">
              From initial brand strategy to final shelf execution. Specialized design services focused on elevating your market perception and driving real business results.
            </p>
          </div>
        </div>

        {/* Sticky Card Stack */}
        <div className="flex flex-col gap-8 md:gap-14 pb-6 md:pb-10">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <Link
                key={index}
                href={`/service/${service.slug}`}
                className="service-card sticky group flex flex-col lg:flex-row bg-card rounded-[2.5rem] border-2 border-border overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 focus:outline-none focus:ring-4 focus:ring-accent/50 w-full max-w-5xl mx-auto origin-top"
                style={{ top: `calc(6rem + ${index * 2}rem)` }}
              >
                {/* Optimized Next.js Image container (replaces 5.7 MB unoptimized CSS PNGs) */}
                <div className={`relative h-72 sm:h-96 lg:h-auto lg:min-h-[380px] lg:w-1/2 overflow-hidden bg-muted ${!isEven ? 'lg:order-last' : ''}`}>
                  <Image
                    src={service.image}
                    alt={`${service.title} showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Floating Action Button */}
                  <div className={`absolute top-6 ${!isEven ? 'left-6' : 'right-6'} w-12 h-12 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/20 transition-all duration-500 group-hover:bg-accent-solid group-hover:border-accent-solid group-hover:-rotate-12 group-hover:scale-110 shadow-lg`}>
                    <ArrowUpRight className="w-6 h-6 text-white transition-transform" aria-hidden="true" />
                  </div>

                  {/* Icon at bottom of image */}
                  <div className={`absolute bottom-6 ${!isEven ? 'right-8' : 'left-8'} flex items-center justify-center w-14 h-14 bg-white rounded-2xl shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500`}>
                    <Icon className="w-7 h-7 text-black" strokeWidth={2.5} aria-hidden="true" />
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center lg:w-1/2 bg-card">
                  <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 tracking-tight group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="font-medium font-sans text-muted-foreground mb-6 uppercase tracking-widest text-sm border-l-2 border-accent pl-4">
                    {service.tagline}
                  </p>
                  <p className="text-foreground/85 font-sans text-lg leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* 3 Impact Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="p-8 rounded-3xl bg-card border border-border shadow-sm">
            <span className="text-3xl md:text-4xl font-display font-bold text-accent mb-2 block">10+ Brands</span>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Helped scale or launch ambitious brands across consumer goods, retail, and tech.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-card border border-border shadow-sm">
            <span className="text-3xl md:text-4xl font-display font-bold text-accent mb-2 block">50+ SKUs & Packs</span>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Executed for physical packaging production, retail coolers, and real-world shelves.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-card border border-border shadow-sm">
            <span className="text-3xl md:text-4xl font-display font-bold text-accent mb-2 block">98% Delivery</span>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Delivered on milestone deadlines with clear, transparent communication and support.
            </p>
          </div>
        </div>

        {/* Lead Magnet Box — functional form + accessible WCAG contrast */}
        <div className="mt-20 bg-accent-solid text-white border-2 border-border shadow-hard rounded-[2.5rem] p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div className="absolute top-[-50%] right-[-10%] w-[50%] h-[200%] bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-block px-4 py-1.5 bg-background text-foreground rounded-full text-xs font-mono font-bold tracking-wider mb-6 shadow-sm uppercase">
              Free Resource
            </span>
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-4 tracking-tight text-white">Not sure where to start?</h3>
            <p className="text-white font-sans text-lg md:text-xl leading-relaxed mb-0">
              Download my free "Brand Identity Audit Checklist" to see if your current visual identity is holding your business back.
            </p>
          </div>

          <div className="relative z-10 w-full lg:w-auto">
            {checklistState.status === "success" ? (
              <div className="bg-background text-foreground p-6 rounded-2xl border-2 border-border shadow-lg flex flex-col gap-3 max-w-sm">
                <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-bold font-display text-lg">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Checklist Ready!</span>
                </div>
                <p className="text-xs font-sans text-muted-foreground">
                  Your copy of the 12-Point Brand Identity Audit Checklist is unlocked below.
                </p>
                <a
                  href={checklistState.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-foreground text-background px-5 py-3 min-h-[44px] rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span>Open Checklist</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <form action={handleChecklistSubmit} className="flex flex-col gap-3">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <div className="flex flex-col sm:flex-row gap-4">
                  <label htmlFor="checklist-email" className="sr-only">Email address for Brand Identity Audit Checklist</label>
                  <input
                    id="checklist-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={150}
                    placeholder="Enter your email"
                    className="px-6 py-4 rounded-xl text-foreground font-sans bg-background border-2 border-border focus:outline-none focus:ring-4 focus:ring-black/20 dark:focus:ring-white/20 w-full sm:min-w-[260px] shadow-inner text-lg"
                  />
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full sm:w-auto bg-[#141414] hover:bg-black text-white px-8 py-4 min-h-[56px] rounded-xl font-bold text-lg border-2 border-transparent shadow-hard hover:shadow-hard-hover hover:-translate-y-1 transition-all whitespace-nowrap disabled:opacity-70"
                    >
                      {isPending ? "Preparing..." : "Get Checklist"}
                    </button>
                  </MagneticButton>
                </div>
                {checklistState.status === "error" && (
                  <p role="alert" className="text-xs font-mono bg-black/40 text-white px-3 py-1.5 rounded-lg">
                    {checklistState.message}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
