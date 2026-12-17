"use client";

import { useState, useTransition, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, Send, CheckCircle2 } from "lucide-react";
import { sendEnquiry } from "@/app/actions/contact";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProject?: string;
}

export function EnquiryModal({ isOpen, onClose, defaultProject = "" }: EnquiryModalProps) {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background scroll & bind ESC key when open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    setStatus("idle");
    setErrorMessage("");
    onClose();
  };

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
      }
    });
  }

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-background/60 backdrop-blur-sm"
      />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-lg bg-background rounded-2xl border-2 border-border shadow-hard overflow-hidden z-10 flex flex-col max-h-[calc(100vh-2rem)] sm:max-h-[85vh] animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex-shrink-0 flex items-center justify-between p-6 border-b-2 border-border bg-card z-20">
          <h2 id="enquiry-modal-title" className="font-display text-2xl">Start a Project</h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 bg-card/50 overflow-y-auto flex-1 min-h-0">
          {status === "success" ? (
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl mb-2">Message Sent!</h3>
              <p className="text-muted-foreground font-sans text-base mb-6">
                Thanks for reaching out. I'll get back to you within 24-48 hours.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="bg-accent-solid hover:bg-[#a9280a] text-white px-6 py-3 min-h-[44px] rounded-xl font-bold uppercase border-2 border-border shadow-hard hover:translate-y-[2px] transition-all"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form action={handleSubmit} className="space-y-4">
              {/* Hidden honeypot for spam bots */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div>
                <label htmlFor="modal-enquiry-name" className="block font-mono text-sm font-bold uppercase mb-2 text-foreground">
                  Your Name
                </label>
                <input
                  type="text"
                  id="modal-enquiry-name"
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="modal-enquiry-email" className="block font-mono text-sm font-bold uppercase mb-2 text-foreground">
                  Email Address
                </label>
                <input
                  type="email"
                  id="modal-enquiry-email"
                  name="email"
                  autoComplete="email"
                  required
                  maxLength={150}
                  className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="modal-enquiry-project" className="block font-mono text-sm font-bold uppercase mb-2 text-foreground">
                  Project Type
                </label>
                <select
                  key={defaultProject}
                  id="modal-enquiry-project"
                  name="project"
                  required
                  defaultValue={defaultProject}
                  className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select a service...</option>
                  <option value="Brand Identity">Brand Identity</option>
                  <option value="Packaging Design">Packaging Design</option>
                  <option value="Social Media Kit">Social Media Kit</option>
                  <option value="Custom Illustration">Custom Illustration</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="modal-enquiry-budget" className="block font-mono text-sm font-bold uppercase mb-2 text-foreground">
                  Estimated Budget
                </label>
                <select
                  id="modal-enquiry-budget"
                  name="budget"
                  required
                  defaultValue=""
                  className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select a range...</option>
                  <option value="under-15k">Under ₹15,000</option>
                  <option value="15k-30k">₹15,000 - ₹30,000</option>
                  <option value="30k-50k">₹30,000 - ₹50,000</option>
                  <option value="50k+">₹50,000+</option>
                </select>
              </div>

              <div>
                <label htmlFor="modal-enquiry-details" className="block font-mono text-sm font-bold uppercase mb-2 text-foreground">
                  Project Details
                </label>
                <textarea
                  id="modal-enquiry-details"
                  name="details"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={4}
                  className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  placeholder="Tell me a bit about your goals, timeline, and what you're looking to achieve..."
                ></textarea>
              </div>

              {errorMessage && (
                <div role="alert" className="p-4 bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 rounded-xl border border-red-200 dark:border-red-800 font-sans text-sm">
                  {errorMessage}
                </div>
              )}

              <div className="pt-4 pb-2">
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-accent-solid hover:bg-[#a9280a] text-white px-8 py-4 min-h-[52px] rounded-xl font-bold uppercase border-2 border-border shadow-hard hover:translate-y-[2px] transition-all flex items-center justify-center group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isPending ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Inquiry
                      <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
