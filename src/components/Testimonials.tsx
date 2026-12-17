"use client";

import { useState, useEffect } from "react";
import { motion, PanInfo } from "framer-motion";
import { ReviewModal, ReviewData } from "./ReviewModal";

// Static fallback testimonials for Indian Audience (English & Hinglish)
const initialTestimonials = [
  {
    quote: "Saquib's work is an example of who he is - innovative, succinct and expeditious. Working with him has been such a pleasure and kept me at ease. He understands what the client wants clearly and executes in a prompt fashion that makes the entire process refreshingly easy. I cannot recommend Saquib enough for his proficiency and professional attitude. He has been a joy to work with.",
    author: "Ujvala V",
    role: "Director, Rus Organic / Bot Organic",
    image: "https://api.dicebear.com/7.x/notionists/svg?seed=Ujvala&backgroundColor=e5e5e5"
  },
  {
    quote: "Bhai, what a transformation! The branding completely changed how our customers perceive us. Conversion rates straight up 40% badh gaye pehle mahine mein hi. Ek number kaam!",
    author: "Rahul Sharma",
    role: "Founder, Chai & Co.",
    image: "https://api.dicebear.com/7.x/notionists/svg?seed=Rahul&backgroundColor=e5e5e5"
  },
  {
    quote: "Absolutely brilliant work on our packaging design. Shelves pe alag hi dikhta hai hamara product ab. We've received endless compliments from retailers and customers alike.",
    author: "Priya Desai",
    role: "CEO, Organic Roots",
    image: "https://api.dicebear.com/7.x/notionists/svg?seed=Priya&backgroundColor=e5e5e5"
  },
  {
    quote: "The social media kit is a total lifesaver. Pehle ghanto lagte the post banane mein, ab within minutes stunning posts ready ho jaate hain. Highly recommended!",
    author: "Arjun Verma",
    role: "Marketing Head, TechStart India",
    image: "https://api.dicebear.com/7.x/notionists/svg?seed=Arjun&backgroundColor=e5e5e5"
  },
  {
    quote: "Top-notch quality! Typography aur modern aesthetics ki understanding inki next level hai. Our brand finally looks premium and trustworthy in the market.",
    author: "Neha Kapoor",
    role: "Creative Director, Studio Aura",
    image: "https://api.dicebear.com/7.x/notionists/svg?seed=Neha&backgroundColor=e5e5e5"
  }
];

export function Testimonials() {
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews");
      if (!res.ok) return;
      const data = await res.json();
      const dynamicReviews = Array.isArray(data?.reviews) ? data.reviews : [];

      if (dynamicReviews.length > 0) {
        setTestimonials([...dynamicReviews, ...initialTestimonials]);
      }
    } catch {
      // Keep static testimonials fallback gracefully
    }
  };

  const handleReviewSuccess = (newReview?: ReviewData) => {
    if (newReview) {
      setTestimonials((prev) => [newReview, ...prev]);
    }
    fetchReviews();
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const duplicatedTestimonials = [...testimonials, ...testimonials];

  const handleDragEnd = (_e: unknown, info: PanInfo) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold || info.offset.x > swipeThreshold) {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }
  };

  return (
    <section id="testimonials" className="scroll-mt-24 py-12 md:py-16 bg-background border-y-2 border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
          <div className="text-center md:text-left">
            <div className="inline-block px-3 py-1 bg-card border-2 border-border shadow-hard rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-3 text-muted-foreground">
              06 — Client Love
            </div>
            <h2 className="text-4xl font-display text-foreground tracking-tight mb-2 md:mb-4">Don't just take my word for it.</h2>
            <p className="text-muted-foreground block md:hidden mb-2 text-sm font-mono">
              (Swipe card to read next review)
            </p>
          </div>
          <div className="text-center md:text-right">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-6 py-3 min-h-[44px] rounded-full font-bold font-mono text-sm tracking-widest uppercase hover:-translate-y-1 hover:shadow-hard transition-all"
            >
              Leave a Review
            </button>
          </div>
        </div>

        {/* DESKTOP LAYOUT (Infinite Slider) */}
        <div className="hidden md:block w-full overflow-hidden py-4 group relative">
          <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div className="flex gap-8 w-max animate-marquee">
            {duplicatedTestimonials.map((t, i) => (
              <div key={i} className="w-[450px] shrink-0 bg-card p-8 rounded-2xl border-2 border-border shadow-hard flex flex-col hover:-translate-y-2 transition-transform duration-300">
                <div className="text-accent mb-6" aria-hidden="true">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.017 21L16.417 14.591V3H21V14.591L18.6 21H14.017ZM3 21L5.4 14.591V3H9.983V14.591L7.583 21H3Z" />
                  </svg>
                </div>
                <p className="text-lg font-sans text-muted-foreground mb-6 flex-grow leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center gap-4 pt-6 border-t-2 border-border border-dashed">
                  <img src={t.image} alt={t.author} width={56} height={56} loading="lazy" className="w-14 h-14 rounded-full object-cover border-2 border-border" />
                  <div>
                    <h3 className="font-display text-xl text-foreground">{t.author}</h3>
                    <p className="font-mono text-sm font-bold text-muted-foreground uppercase">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE LAYOUT (Stacked Swappable Cards) */}
        <div className="block md:hidden relative h-[430px] w-full max-w-sm mx-auto mt-8">
          {testimonials.map((t, i) => {
            let offset = i - activeIndex;
            if (offset < 0) offset += testimonials.length;
            const isTop = offset === 0;
            return (
              <motion.div
                key={i + "-" + t.author}
                className="absolute top-0 left-0 w-full h-full bg-card p-6 sm:p-8 rounded-3xl border-2 border-border shadow-2xl flex flex-col"
                style={{
                  zIndex: testimonials.length - offset,
                  cursor: isTop ? "grab" : "auto"
                }}
                animate={{
                  y: offset * 20,
                  scale: 1 - offset * 0.05,
                  opacity: offset > 2 ? 0 : 1
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                drag={isTop ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={isTop ? handleDragEnd : undefined}
                whileDrag={{ cursor: "grabbing", scale: 1.02 }}
              >
                <div className="text-accent mb-3 shrink-0" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.017 21L16.417 14.591V3H21V14.591L18.6 21H14.017ZM3 21L5.4 14.591V3H9.983V14.591L7.583 21H3Z" />
                  </svg>
                </div>
                <p className="text-sm sm:text-base font-sans text-muted-foreground mb-4 flex-grow leading-relaxed overflow-y-auto pr-1">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t-2 border-border border-dashed mt-auto shrink-0">
                  <img src={t.image} alt={t.author} width={48} height={48} loading="lazy" className="w-12 h-12 rounded-full object-cover border-2 border-border bg-background" />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg text-foreground truncate">{t.author}</h3>
                    <p className="font-mono text-xs font-bold text-muted-foreground uppercase truncate">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      <ReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleReviewSuccess}
      />
    </section>
  );
}
