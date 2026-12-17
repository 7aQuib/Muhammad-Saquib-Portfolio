"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Loader2, CheckCircle2 } from "lucide-react";
import { submitReview } from "@/app/actions/review";

export interface ReviewData {
  author: string;
  role: string;
  quote: string;
  image: string;
}

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newReview?: ReviewData) => void;
}

export function ReviewModal({ isOpen, onClose, onSuccess }: ReviewModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    quote: "",
    website: ""
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleClose = () => {
    setIsSuccess(false);
    setError("");
    setFormData({ name: "", role: "", quote: "", website: "" });
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim().length < 2 || formData.quote.trim().length < 10) {
      setError("Please enter your name and a review of at least 10 characters.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const timeoutPromise = new Promise<{ error: string }>((_, reject) =>
        setTimeout(() => reject(new Error("Submission timed out. Please check your network and try again.")), 8000)
      );

      const result = await Promise.race([
        submitReview({
          name: formData.name,
          role: formData.role,
          quote: formData.quote,
          website: formData.website,
        }),
        timeoutPromise,
      ]);

      if ("error" in result && result.error) {
        setError(result.error);
        setIsSubmitting(false);
        return;
      }

      if ("success" in result && result.success) {
        setIsSuccess(true);
        if (result.newReview) {
          onSuccess(result.newReview);
        } else {
          onSuccess();
        }
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to submit review. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={handleClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-card border-2 border-border shadow-hard rounded-3xl p-6 md:p-8 z-10"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>

            {isSuccess ? (
              <div className="py-6 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                </div>
                <h2 id="review-modal-title" className="font-display font-bold text-3xl mb-2 text-foreground">Review Submitted!</h2>
                <p className="font-sans text-muted-foreground text-base max-w-sm mb-6">
                  Thank you, <strong className="text-foreground">{formData.name}</strong>! Your feedback has been received for moderation.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full bg-foreground text-background py-3.5 px-6 min-h-[48px] rounded-full font-display font-bold text-base hover:-translate-y-1 hover:shadow-hard transition-all"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 id="review-modal-title" className="font-display font-bold text-3xl mb-1 text-foreground">Leave a Review</h2>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Share your experience</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {error && (
                    <div role="alert" className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-600 dark:text-red-400 text-xs font-mono">
                      {error}
                    </div>
                  )}

                  <div>
                    <label htmlFor="review-author-name" className="block font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="review-author-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={80}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="review-author-role" className="block font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5">
                      Company / Role
                    </label>
                    <input
                      id="review-author-role"
                      name="role"
                      type="text"
                      autoComplete="organization-title"
                      maxLength={100}
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors"
                      placeholder="Founder at XYZ"
                    />
                  </div>

                  <div>
                    <label htmlFor="review-quote" className="block font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5">
                      Review *
                    </label>
                    <textarea
                      id="review-quote"
                      name="quote"
                      required
                      minLength={10}
                      maxLength={1000}
                      rows={4}
                      value={formData.quote}
                      onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                      className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors resize-none"
                      placeholder="How was your experience working with me?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 bg-foreground text-background py-4 px-8 min-h-[52px] rounded-full font-display font-bold text-lg hover:-translate-y-1 hover:shadow-hard transition-all disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" aria-hidden="true" />
                        Submit Review
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
