"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { ArrowUpRight, Check, CheckCircle2, Copy } from "lucide-react";
import { sendEnquiry } from "@/app/actions/contact";

const EMAIL_ADDRESS = "mohammadsaquib693@gmail.com";
const WHATSAPP_URL =
  "https://wa.me/917620884427?text=Hi%20Saquib!%20I%27d%20like%20to%20discuss%20a%20project%20with%20you.";

const SCOPE_OPTIONS = [
  "Branding",
  "Logo Design",
  "Packaging",
  "Social Media",
  "Ads Campaign",
  "Print Media",
  "Motion",
];

const BUDGET_OPTIONS = [
  "Under ₹15k",
  "₹15k – ₹30k",
  "₹30k – ₹50k",
  "₹50k+",
];

const TIMELINE_OPTIONS = [
  "ASAP",
  "This month",
  "Just exploring",
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-saquib-ansari-823621381/" },
  { label: "Behance", href: "https://www.behance.net/ansarisaquib3" },
  { label: "Instagram", href: "https://www.instagram.com/vismora.studio/" },
  { label: "Dribbble", href: "https://dribbble.com/muhammad-saquib-ansari" },
];

export function Contact() {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState("");
  const [selectedTimeline, setSelectedTimeline] = useState("");
  const [notes, setNotes] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("");
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const filledCount =
    (name.trim().length >= 2 && email.includes("@") ? 1 : 0) +
    (selectedScopes.length > 0 ? 1 : 0) +
    (selectedBudget ? 1 : 0) +
    (selectedTimeline ? 1 : 0);

  function toggleScope(scope: string) {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    );
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function resetBrief() {
    setName("");
    setCompany("");
    setEmail("");
    setSelectedScopes([]);
    setSelectedBudget("");
    setSelectedTimeline("");
    setNotes("");
    setErrorMessage("");
    setStatus("idle");
    formRef.current?.reset();
  }

  async function handleSubmit(formData: FormData) {
    setStatus("idle");
    setErrorMessage("");

    const trimmedNotes = notes.trim();
    if (selectedScopes.length === 0 && trimmedNotes.length < 10) {
      setStatus("error");
      setErrorMessage(
        "Please pick at least one service above or add a brief project note (10+ characters)."
      );
      return;
    }

    const composedSections: string[] = [];
    if (company.trim()) composedSections.push(`Company / Brand: ${company.trim()}`);
    if (selectedScopes.length > 0) composedSections.push(`Scope: ${selectedScopes.join(", ")}`);
    if (selectedTimeline) composedSections.push(`Timeline: ${selectedTimeline}`);
    if (trimmedNotes) composedSections.push(`Notes:\n${trimmedNotes}`);

    const submission = new FormData();
    submission.set("name", name.trim());
    submission.set("email", email.trim());
    submission.set("project", selectedScopes.join(", ").slice(0, 60));
    submission.set("budget", selectedBudget);
    submission.set("details", composedSections.join("\n"));
    submission.set("website", String(formData.get("website") ?? ""));

    startTransition(async () => {
      const result = await sendEnquiry(submission);

      if (result?.error) {
        setStatus("error");
        setErrorMessage(result.error);
      } else {
        setStatus("success");
      }
    });
  }

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-24 bg-background text-foreground pt-16 md:pt-24 pb-16 md:pb-24 overflow-x-clip"
    >
      {/* Architectural Grid Canvas Matching Hero */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        className="pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header Strip */}
        <header className="mb-10 md:mb-14">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <span>
              <span className="font-bold text-foreground">07</span> — Contact
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-solid" aria-hidden="true" />
              Taking Projects · Replies Within 24h
            </span>
          </div>
          <div className="mt-3 h-px w-full bg-border" />
        </header>

        {/* Two-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Headline, Copy & Contact Rows */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.75rem,5.4vw,4.9rem)] font-bold leading-[0.94] tracking-[-0.03em] text-foreground">
              <span className="block">Let&apos;s make</span>
              <span className="block">something</span>
              <span className="relative inline-block mt-1">
                <span className="relative z-10">iconic.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 110"
                  fill="none"
                  className="pointer-events-none absolute -inset-x-4 -inset-y-2.5 w-[calc(100%+2rem)] h-[calc(100%+1.25rem)] text-accent overflow-visible"
                >
                  <path
                    d="M14,62 C10,28 74,10 148,14 C216,18 250,42 244,68 C238,94 176,102 104,96 C46,91 8,70 24,42 C38,18 112,8 190,14"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-7 max-w-[38ch] text-[15px] leading-relaxed text-muted-foreground">
              Brand identities, shelf-ready packaging, social creatives, or ad campaigns. Fill in the brief, or reach me directly.
            </p>

            {/* Hairline-Separated Direct Contact Table */}
            <ul className="mt-10 border-t border-border">
              <li className="border-b border-border py-4 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
                <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground pt-0.5">
                  Email
                </span>
                <div className="min-w-0 flex-1">
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="block font-sans text-[15px] font-medium text-foreground hover:text-accent transition-colors break-all"
                  >
                    {EMAIL_ADDRESS}
                  </a>
                  <div className="mt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-accent hover:underline py-2 min-h-[36px]"
                    >
                      <span>Write</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-live="polite"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 min-h-[36px] font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-foreground hover:border-foreground transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#157A3D]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </li>

              <li className="border-b border-border py-4 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Studio
                </span>
                <span className="font-sans text-[15px] font-medium text-foreground tabular-nums">
                  Vismora Studio, India{istTime ? ` · ${istTime} IST` : ""}
                </span>
              </li>

              <li className="border-b border-border py-4 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  WhatsApp
                </span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-[15px] font-medium text-foreground hover:text-accent transition-colors"
                >
                  <span>Direct WhatsApp chat</span>
                  <span className="font-mono text-xs text-accent" aria-hidden="true">↗</span>
                </a>
              </li>

              <li className="border-b border-border py-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Elsewhere
                </span>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-[15px] font-medium text-foreground hover:text-accent transition-colors py-1.5 min-h-[36px]"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] text-muted-foreground" aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Right Column: Editorial "Project Brief" Interactive Letter Card */}
          <div className="lg:col-span-7">
            <div className="relative rounded-xl border border-border bg-card/85 dark:bg-card/90 p-6 sm:p-8 md:p-10 shadow-[0_30px_60px_-40px_rgba(14,14,13,0.35)] backdrop-blur-md">
              {/* Card Mono Metadata Header */}
              <div className="flex items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em]">
                <div>
                  <p className="font-bold text-foreground">Project Brief</p>
                  <p className="mt-0.5 text-muted-foreground">To: Mohammad Saquib</p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground">No. 001</p>
                  <p className="mt-0.5 font-semibold text-accent">{filledCount}/4 Filled</p>
                </div>
              </div>

              {/* Signature Double Hairline Divider */}
              <div className="mt-4" aria-hidden="true">
                <div className="h-px w-full bg-foreground" />
                <div className="mt-[3px] h-px w-full bg-border" />
              </div>

              {status === "success" ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-[#DCFCE7] text-[#14532D] border border-[#14532D]/20 flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-foreground tracking-tight">
                    Brief Received!
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                    Thank you, {name || "friend"}. Your project brief is in my inbox — I&apos;ll review everything and reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={resetBrief}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-foreground text-background hover:bg-accent-solid hover:text-white px-6 py-3 min-h-[44px] font-mono text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form ref={formRef} action={handleSubmit} className="mt-7 space-y-6">
                  {/* Honeypot field to catch automated bots */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Fill-in-the-blank greeting line */}
                  <div className="font-display text-[clamp(1.125rem,1.8vw,1.45rem)] leading-[2.05] text-foreground">
                    <span>Hi Saquib, my name is </span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-label="Your name"
                      placeholder="your name"
                      className="inline-block w-[12ch] sm:w-[14ch] border-b border-foreground/30 focus:border-accent bg-transparent px-1.5 py-0.5 text-accent font-semibold placeholder:font-normal placeholder:text-muted-foreground/70 focus:outline-none transition-colors"
                    />
                    <span> from </span>
                    <input
                      type="text"
                      name="company"
                      autoComplete="organization"
                      maxLength={100}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      aria-label="Your company or brand"
                      placeholder="your brand"
                      className="inline-block w-[12ch] sm:w-[14ch] border-b border-foreground/30 focus:border-accent bg-transparent px-1.5 py-0.5 text-accent font-semibold placeholder:font-normal placeholder:text-muted-foreground/70 focus:outline-none transition-colors"
                    />
                    <span>. Reach me at </span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      maxLength={150}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-label="Your email address"
                      placeholder="your@email.com"
                      className="inline-block w-[16ch] sm:w-[20ch] border-b border-foreground/30 focus:border-accent bg-transparent px-1.5 py-0.5 text-accent font-semibold placeholder:font-normal placeholder:text-muted-foreground/70 focus:outline-none transition-colors"
                    />
                    <span>.</span>
                  </div>

                  {/* Scope Pill Chips */}
                  <div>
                    <div className="font-display text-[clamp(1.08rem,1.6vw,1.35rem)] text-foreground mb-2.5">
                      I need help with
                    </div>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Services needed">
                      {SCOPE_OPTIONS.map((scope) => {
                        const active = selectedScopes.includes(scope);
                        return (
                          <button
                            key={scope}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleScope(scope)}
                            className={`rounded-full border px-3.5 py-1.5 min-h-[36px] font-sans text-[13px] font-medium transition-all ${
                              active
                                ? "bg-foreground text-background border-foreground shadow-xs"
                                : "border-border bg-background/60 text-foreground/85 hover:border-foreground hover:text-foreground"
                            }`}
                          >
                            {active ? "✓ " : "+ "}
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Pill Chips */}
                  <div>
                    <div className="font-display text-[clamp(1.08rem,1.6vw,1.35rem)] text-foreground mb-2.5">
                      My budget is
                    </div>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Estimated budget">
                      {BUDGET_OPTIONS.map((budget) => {
                        const active = selectedBudget === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              setSelectedBudget((prev) => (prev === budget ? "" : budget))
                            }
                            className={`rounded-full border px-3.5 py-1.5 min-h-[36px] font-sans text-[13px] font-medium transition-all ${
                              active
                                ? "bg-foreground text-background border-foreground shadow-xs"
                                : "border-border bg-background/60 text-foreground/85 hover:border-foreground hover:text-foreground"
                            }`}
                          >
                            {active ? "✓ " : "+ "}
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Timeline Pill Chips */}
                  <div>
                    <div className="font-display text-[clamp(1.08rem,1.6vw,1.35rem)] text-foreground mb-2.5">
                      and I&apos;d like to start
                    </div>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Desired timeline">
                      {TIMELINE_OPTIONS.map((timeline) => {
                        const active = selectedTimeline === timeline;
                        return (
                          <button
                            key={timeline}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              setSelectedTimeline((prev) => (prev === timeline ? "" : timeline))
                            }
                            className={`rounded-full border px-3.5 py-1.5 min-h-[36px] font-sans text-[13px] font-medium transition-all ${
                              active
                                ? "bg-foreground text-background border-foreground shadow-xs"
                                : "border-border bg-background/60 text-foreground/85 hover:border-foreground hover:text-foreground"
                            }`}
                          >
                            {active ? "✓ " : "+ "}
                            {timeline}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* P.S. Project Details Field */}
                  <div className="pt-2">
                    <label
                      htmlFor="contact-notes"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
                    >
                      P.S. Anything Else
                    </label>
                    <textarea
                      id="contact-notes"
                      name="details"
                      rows={3}
                      maxLength={2500}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Links, references, deliverables, or the wild idea..."
                      className="mt-2 block w-full resize-none border-b border-border focus:border-accent bg-transparent py-2 font-sans text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus:outline-none transition-colors"
                    />
                  </div>

                  {status === "error" && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/60 px-4 py-3 font-mono text-xs text-red-700 dark:text-red-300"
                    >
                      {errorMessage}
                    </div>
                  )}

                  {/* Submit Footer Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="font-sans text-[12px] text-muted-foreground">
                      Delivered directly to Saquib&apos;s inbox — replies within 24 hours.
                    </p>

                    <button
                      type="submit"
                      disabled={isPending}
                      className="group inline-flex w-fit items-center gap-4 rounded-full bg-foreground text-background hover:bg-accent-solid hover:text-white py-2 pl-5 pr-2 text-[15px] font-medium transition-all duration-300 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
                    >
                      <span>{isPending ? "Sending..." : "Send the brief"}</span>
                      <span className="grid w-9 h-9 place-items-center rounded-full bg-background text-foreground group-hover:bg-white group-hover:text-accent-solid transition-transform duration-300 group-hover:rotate-45">
                        {isPending ? (
                          <span
                            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
