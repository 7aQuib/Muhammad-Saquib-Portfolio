"use server";

import { Resend } from "resend";
import { z } from "zod";
import { enforceRateLimit, escapeHtml } from "@/lib/security";

export interface SubmitReviewInput {
  name: string;
  role?: string;
  quote: string;
  website?: string;
}

const reviewSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(80, "Name is too long."),
  role: z.string().trim().max(100, "Company / Role is too long.").optional().default(""),
  quote: z.string().trim().min(10, "Please share at least 10 characters in your review.").max(1000, "Review text must be 1,000 characters or fewer."),
  website: z.string().optional().default(""),
});

export async function submitReview(data: SubmitReviewInput) {
  const parsed = reviewSchema.safeParse({
    name: data.name ?? "",
    role: data.role ?? "",
    quote: data.quote ?? "",
    website: data.website ?? "",
  });

  if (parsed.success && parsed.data.website.trim().length > 0) {
    return { success: true, savedToFirestore: false };
  }

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Name and review text are required." };
  }

  const rate = await enforceRateLimit("review", 3, 30 * 60 * 1000);
  if (!rate.allowed) {
    return { error: "Too many review submissions. Please try again later." };
  }

  const name = parsed.data.name;
  const role = parsed.data.role || "Client";
  const quote = parsed.data.quote;
  const image = `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(name)}&backgroundColor=e5e5e5`;
  const newReview = { author: name, role, quote, image };

  // 1. Send Email Notification to Saquib
  const resendApiKey = process.env.RESEND_API_KEY;
  let sentEmail = false;
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const { error } = await resend.emails.send({
        from: "Portfolio Reviews <onboarding@resend.dev>",
        to: ["mohammadsaquib693@gmail.com"],
        subject: `⭐ New Client Review from ${name}`,
        html: `
          <div style="font-family: sans-serif; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #eaeaea; border-radius: 12px; background: #fafafa;">
            <h2 style="color: #C8320F; margin-top: 0; font-size: 22px;">New Client Review Received (Pending Approval)</h2>
            <p style="font-size: 15px; margin: 6px 0;"><strong>Client Name:</strong> ${escapeHtml(name)}</p>
            <p style="font-size: 15px; margin: 6px 0;"><strong>Company / Role:</strong> ${escapeHtml(role)}</p>
            <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 18px 0;" />
            <p style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: #666; margin-bottom: 8px;">Review Content:</p>
            <blockquote style="font-size: 16px; font-style: italic; color: #222; margin: 0; padding: 12px 16px; background: #ffffff; border-left: 4px solid #C8320F; border-radius: 4px;">
              "${escapeHtml(quote)}"
            </blockquote>
            <p style="font-size: 12px; color: #888; margin-top: 20px;">Submitted from Muhammad Saquib's Portfolio website.</p>
          </div>
        `,
      });
      if (!error) sentEmail = true;
    } catch (err) {
      console.warn("[submitReview] Resend email notification failed:", err);
    }
  } else {
    console.warn("[submitReview] RESEND_API_KEY missing in environment.");
  }

  // 2. Attempt to save to Firestore as "pending" so unmoderated public content isn't published automatically
  let savedToFirestore = false;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const firebaseApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

  if (projectId && firebaseApiKey) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/reviews?key=${firebaseApiKey}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          fields: {
            author: { stringValue: name },
            role: { stringValue: role },
            quote: { stringValue: quote },
            image: { stringValue: image },
            status: { stringValue: "pending" },
            createdAt: { timestampValue: new Date().toISOString() },
          },
        }),
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        savedToFirestore = true;
      } else {
        const errData = await res.json().catch(() => ({}));
        console.warn("[submitReview] Firestore write response status:", res.status, errData?.error?.message || "");
      }
    } catch (err) {
      console.warn("[submitReview] Firestore write skipped or timed out:", err);
    }
  }

  if (!sentEmail && !savedToFirestore) {
    return {
      error: "Unable to record your review right now. Please email it directly to mohammadsaquib693@gmail.com.",
    };
  }

  return {
    success: true,
    savedToFirestore,
    newReview,
  };
}
