"use server";

import { Resend } from "resend";
import { z } from "zod";
import { enforceRateLimit, escapeHtml } from "@/lib/security";

const checklistSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(150, "Email is too long."),
  website: z.string().optional().default(""),
});

export async function requestChecklist(formData: FormData) {
  const parsed = checklistSchema.safeParse({
    email: formData.get("email") ?? "",
    website: formData.get("website") ?? "",
  });

  if (parsed.success && parsed.data.website.trim().length > 0) {
    return { success: true, downloadUrl: "/downloads/brand-identity-audit-checklist.html" };
  }

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Please enter a valid email address." };
  }

  const rate = await enforceRateLimit("checklist", 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return { error: "Too many requests. Please wait a few minutes and try again." };
  }

  const { email } = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY;

  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: "Vismora Resources <onboarding@resend.dev>",
        to: ["mohammadsaquib693@gmail.com"],
        subject: `Checklist Requested: ${email}`,
        html: `
          <div style="font-family: sans-serif; color: #1a1a1a; max-width: 600px;">
            <h2>New Brand Identity Audit Checklist Download</h2>
            <p><strong>Visitor Email:</strong> ${escapeHtml(email)}</p>
            <p>They unlocked and opened the Vismora Studio Brand Identity Audit Checklist from the Services section.</p>
          </div>
        `,
        replyTo: email,
      });
    } catch (err) {
      console.warn("[requestChecklist] Lead notification email failed:", err);
    }
  }

  return {
    success: true,
    downloadUrl: "/downloads/brand-identity-audit-checklist.html",
  };
}
