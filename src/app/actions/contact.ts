"use server";

import { Resend } from "resend";
import { z } from "zod";
import { enforceRateLimit, escapeHtml } from "@/lib/security";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(150, "Email is too long."),
  project: z.string().trim().max(60).optional().default(""),
  budget: z.string().trim().max(40).optional().default(""),
  details: z.string().trim().min(10, "Please share at least a brief sentence (10+ characters) about your project.").max(3000, "Project details exceed 3,000 characters."),
  website: z.string().optional().default(""),
});

export async function sendEnquiry(formData: FormData) {
  const rawDetails = (formData.get("details") ?? formData.get("message") ?? "") as string;

  const parsed = enquirySchema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    project: formData.get("project") ?? "",
    budget: formData.get("budget") ?? "",
    details: rawDetails,
    website: formData.get("website") ?? "",
  });

  // Silent success when automated bots fill the hidden honeypot field
  if (parsed.success && parsed.data.website.trim().length > 0) {
    return { success: true };
  }

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Please check your enquiry inputs and try again." };
  }

  const rate = await enforceRateLimit("enquiry", 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return {
      error: `Too many requests. Please wait ${Math.ceil(rate.retryAfterSeconds / 60)} minute(s) or email mohammadsaquib693@gmail.com directly.`,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[sendEnquiry] RESEND_API_KEY is not configured in environment.");
    return {
      error: "Email delivery is temporarily unavailable. Please email mohammadsaquib693@gmail.com directly or reach out via WhatsApp.",
    };
  }

  const { name, email, project, budget, details } = parsed.data;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeProject = escapeHtml(project || "Not specified");
  const safeBudget = escapeHtml(budget || "Not specified");
  const safeDetails = escapeHtml(details);

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: "Enquiry Form <onboarding@resend.dev>",
      to: ["mohammadsaquib693@gmail.com"],
      subject: `New Project Enquiry from ${name}`,
      html: `
        <div style="font-family: sans-serif; color: #1a1a1a; max-width: 600px;">
          <h2>New Project Enquiry</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Service / Project Type:</strong> ${safeProject}</p>
          <p><strong>Budget:</strong> ${safeBudget}</p>
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
          <h3>Project Details:</h3>
          <p style="white-space: pre-wrap;">${safeDetails}</p>
        </div>
      `,
      replyTo: email,
    });

    if (error) {
      console.error("[sendEnquiry] Resend rejected enquiry:", error.message);
      return {
        error: "Unable to send your enquiry right now. Please try again or email mohammadsaquib693@gmail.com directly.",
      };
    }

    return { success: true };
  } catch (err) {
    console.error("[sendEnquiry] Unexpected error:", err);
    return {
      error: "An unexpected error occurred. Please try again or reach out directly via email or WhatsApp.",
    };
  }
}
