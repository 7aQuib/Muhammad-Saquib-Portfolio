"use client";

import { useState, useTransition, useRef } from "react";
import { Send, CheckCircle2, ArrowUpRight } from "lucide-react";
import { sendEnquiry } from "@/app/actions/contact";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Contact() {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    setStatus("idle");
    setErrorMessage("");

    startTransition(async () => {
      const result = await sendEnquiry(formData);

      if (result?.error) {
        setStatus("error");
        setErrorMessage(result.error);
      } else {
        setStatus("success");
        formRef.current?.reset();
      }
    });
  }

  return (
    <section id="contact" className="scroll-mt-24 py-14 md:py-20 relative z-10">
      {/* Bold Accessible Vermilion CTA Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-14">
        <div className="bg-accent-solid text-white rounded-[2.5rem] p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-2xl">
          {/* Top meta tags — crisp white for >5.3:1 WCAG AA contrast */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.2em] text-white pb-5 border-b border-white/30">
            <span>NEED SOMETHING BUILT? START HERE.</span>
            <span>VISMORA STUDIO / BRAND & PACKAGING DESIGN</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-6 md:mt-10">
            <div>
              <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-white leading-[1.02]">
                Let's make <br />
                <span className="font-editorial italic font-normal text-white">
                  an impression.
                </span>
              </h2>
            </div>

            <div className="flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  const form = document.getElementById("enquiry-form-card");
                  form?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-white text-[#141414] flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-2xl group cursor-pointer"
                aria-label="Scroll to enquiry form"
              >
                <ArrowUpRight className="w-8 h-8 md:w-12 md:h-12 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 text-[#141414]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-8 md:mt-10 pt-6 border-t border-white/30 flex flex-wrap items-center justify-between gap-6 text-xs md:text-sm font-mono uppercase tracking-widest text-white font-semibold">
            <a href="mailto:mohammadsaquib693@gmail.com" className="hover:underline flex items-center gap-2 py-2 min-h-[44px]">
              <span>mohammadsaquib693@gmail.com</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="https://wa.me/917620884427" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-2 py-2 min-h-[44px]">
              <span>Direct WhatsApp Inquiry</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div id="enquiry-form-card" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-border shadow-xl relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/15 rounded-bl-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/15 rounded-tr-full pointer-events-none" />

          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="inline-block px-3 py-1 bg-card border-2 border-border shadow-hard mb-6 text-sm font-mono font-bold uppercase tracking-wider text-muted-foreground rounded-full">
                07 — Get In Touch
              </div>
              <h2 className="text-4xl font-display text-foreground tracking-tight mb-4">Let's Work Together</h2>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed max-w-xl mx-auto">
                Ready to elevate your brand? Tell me about your goals and I'll get back to you within 24-48 hours.
              </p>
            </div>

            {status === "success" ? (
              <div className="py-12 text-center flex flex-col items-center bg-card rounded-2xl border-2 border-border shadow-hard">
                <div className="w-20 h-20 bg-green-100 text-green-700 rounded-full flex items-center justify-center mb-6 border-2 border-green-700">
                  <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
                </div>
                <h3 className="text-3xl font-display text-foreground tracking-tight mb-4">Message Received!</h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed mb-8 max-w-md px-4">
                  Thank you for reaching out. I'm excited to learn more about your project and will be in touch soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="bg-accent-solid hover:bg-[#a9280a] text-white px-8 py-4 min-h-[48px] rounded-xl font-bold uppercase border-2 border-border shadow-hard hover:translate-y-[2px] transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto">
                <form ref={formRef} action={handleSubmit} className="space-y-6">
                  {/* Honeypot field to catch automated spam bots */}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono text-sm font-bold uppercase mb-2 text-foreground">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={100}
                        className="w-full px-5 py-4 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent shadow-sm"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block font-mono text-sm font-bold uppercase mb-2 text-foreground">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        required
                        maxLength={150}
                        className="w-full px-5 py-4 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent shadow-sm"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block font-mono text-sm font-bold uppercase mb-2 text-foreground">
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      className="w-full px-5 py-4 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent shadow-sm appearance-none cursor-pointer"
                    >
                      <option value="">Select a range...</option>
                      <option value="under-15k">Under ₹15,000</option>
                      <option value="15k-30k">₹15,000 - ₹30,000</option>
                      <option value="30k-50k">₹30,000 - ₹50,000</option>
                      <option value="50k+">₹50,000+</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-details" className="block font-mono text-sm font-bold uppercase mb-2 text-foreground">
                      Project Details
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      required
                      minLength={10}
                      maxLength={3000}
                      rows={5}
                      className="w-full px-5 py-4 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent shadow-sm resize-none"
                      placeholder="Tell me about your project goals, timeline, and what you need help with..."
                    />
                  </div>

                  {status === "error" && (
                    <div role="alert" className="p-4 bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-2 border-red-300 dark:border-red-800 rounded-xl font-mono text-sm">
                      {errorMessage}
                    </div>
                  )}

                  <div className="pt-2">
                    <MagneticButton className="w-full">
                      <button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-accent-solid hover:bg-[#a9280a] text-white px-8 py-5 min-h-[56px] rounded-xl font-bold uppercase tracking-wider border-2 border-border shadow-hard hover:translate-y-[2px] transition-all flex items-center justify-center text-lg disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isPending ? (
                          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" aria-label="Sending" />
                        ) : (
                          <>
                            Send Enquiry
                            <Send className="w-6 h-6 ml-3" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </div>
                </form>

                {/* Alternative Contact Methods */}
                <div className="mt-10 pt-8 border-t-2 border-border border-dashed">
                  <div className="text-center mb-6">
                    <p className="text-muted-foreground font-mono text-sm font-bold uppercase tracking-widest">
                      Or reach out directly
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href="https://wa.me/917620884427?text=Hi!%20I'd%20like%20to%20discuss%20a%20project%20with%20you."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#157A3D] hover:bg-[#116431] text-white px-8 py-4 min-h-[48px] rounded-xl font-bold uppercase tracking-wider border-2 border-border shadow-hard hover:-translate-y-[2px] transition-all"
                    >
                      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" /></svg>
                      WhatsApp
                    </a>

                    <a
                      href="mailto:mohammadsaquib693@gmail.com"
                      className="w-full sm:w-auto flex items-center justify-center gap-3 bg-card text-foreground px-8 py-4 min-h-[48px] rounded-xl font-bold uppercase tracking-wider border-2 border-border shadow-hard hover:-translate-y-[2px] transition-all"
                    >
                      Email Me
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
