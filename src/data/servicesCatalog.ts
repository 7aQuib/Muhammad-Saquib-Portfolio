import type { DeliverableTreeData } from "@/components/DeliverablesTree";

export interface ServiceWorkflowStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceCatalogEntry {
  slug: string;
  indexNumber: string;
  title: string;
  italicSubtitle: string;
  basePrice: string;
  maxPrice: string;
  timeline: string;
  deliverableSummary: string;
  description: string;
  enquiryProjectType: string;
  highlights: string[];
  folderTree: DeliverableTreeData;
}

export const SERVICE_WORKFLOW_STEPS: ServiceWorkflowStep[] = [
  {
    step: "01",
    title: "Discovery Call & Discussion",
    desc: "We start with a focused 1-on-1 call to align on your brand vision, target audience, shelf environment, and business goals.",
  },
  {
    step: "02",
    title: "Research & Strategy",
    desc: "I audit category competitors and build a clear visual positioning direction engineered to stand out in both Indian and global markets.",
  },
  {
    step: "03",
    title: "Concept Development",
    desc: "Mood boards, typographic directions, and initial visual concepts are crafted and walked through together to lock the creative direction.",
  },
  {
    step: "04",
    title: "Refinement & Revisions",
    desc: "Using structured feedback rounds, we sharpen every curve, hierarchy detail, and mockup until the identity feels effortless.",
  },
  {
    step: "05",
    title: "Final Delivery & Handoff",
    desc: "Organized digital (RGB), print-ready (CMYK), source vectors, and brand guidelines are packaged cleanly for immediate rollout.",
  },
];

export const SERVICES_CATALOG: Record<string, ServiceCatalogEntry> = {
  "branding-identity": {
    slug: "branding-identity",
    indexNumber: "01",
    title: "Brand Identity",
    italicSubtitle: "Visual systems built to command authority.",
    basePrice: "₹14,999",
    maxPrice: "₹45,000+",
    timeline: "3 – 5 Weeks",
    deliverableSummary: "Logo Suite, Guidelines & Source Vault",
    description:
      "Complete visual identity systems including custom logomarks, typography hierarchy, color palettes, and brand guidelines built to make your business unmistakable.",
    enquiryProjectType: "Brand Identity",
    highlights: ["Responsive Logo System", "Print & Digital Tokens", "Brand Guidelines Bible"],
    folderTree: {
      rootName: "Brand Logo Suite",
      topLevelFolders: [
        {
          name: "Primary Logo",
          type: "folder",
          children: [
            {
              name: "Digital (RGB)",
              type: "folder",
              children: [
                { name: "01 Color Background", type: "folder", formats: ["EPS", "JPG", "PDF", "PNG", "SVG"] },
                { name: "02 No Background", type: "folder", formats: ["EPS", "PDF", "PNG", "SVG"] },
                { name: "03 Black & White", type: "folder", formats: ["EPS", "JPG", "PDF", "PNG", "SVG"] },
              ],
            },
            {
              name: "Print (CMYK)",
              type: "folder",
              children: [
                { name: "01 Color Background", type: "folder", formats: ["EPS", "PDF"] },
                { name: "02 No Background", type: "folder", formats: ["EPS", "PDF"] },
                { name: "03 Black & White", type: "folder", formats: ["EPS", "PDF"] },
              ],
            },
          ],
        },
        {
          name: "Secondary Logo",
          type: "folder",
          children: [
            { name: "Digital (RGB)", type: "folder", formats: ["EPS", "JPG", "PNG", "SVG"] },
            { name: "Print (CMYK)", type: "folder", formats: ["EPS", "PDF"] },
          ],
        },
        {
          name: "Wordmark",
          type: "folder",
          children: [
            { name: "Digital (RGB)", type: "folder", formats: ["EPS", "JPG", "PNG", "SVG"] },
            { name: "Print (CMYK)", type: "folder", formats: ["EPS", "PDF"] },
          ],
        },
        {
          name: "Logomark / Favicon",
          type: "folder",
          children: [
            { name: "Favicon 16x16", type: "folder", formats: ["ICO", "PNG"] },
            { name: "Favicon 32x32", type: "folder", formats: ["ICO", "PNG"] },
            { name: "App Icon 512x512", type: "folder", formats: ["PNG", "SVG"] },
          ],
        },
        {
          name: "Brand Guidelines",
          type: "folder",
          children: [
            { name: "Digital Guideline", type: "folder", formats: ["PDF"] },
            { name: "Print Guideline", type: "folder", formats: ["PDF"] },
            { name: "Source File", type: "folder", formats: ["INDD", "AI"] },
          ],
        },
      ],
    },
  },
  "packaging-design": {
    slug: "packaging-design",
    indexNumber: "02",
    title: "Packaging Design",
    italicSubtitle: "Shelf-ready craft engineered for conversion.",
    basePrice: "₹11,999",
    maxPrice: "₹35,000+",
    timeline: "2 – 4 Weeks",
    deliverableSummary: "Dielines, Labels & 3D Renders",
    description:
      "Premium, shelf-ready packaging that tells your product's story, survives cold-chain or factory printing cleanly, and creates a memorable unboxing moment.",
    enquiryProjectType: "Packaging Design",
    highlights: ["Factory Prepress Dielines", "3D Product Stills", "Spot UV / Foil Masks"],
    folderTree: {
      rootName: "Packaging Delivery",
      topLevelFolders: [
        {
          name: "Dielines",
          type: "folder",
          children: [
            { name: "Primary Box", type: "folder", formats: ["PDF", "AI", "DXF"] },
            { name: "Insert/Tray", type: "folder", formats: ["PDF", "AI"] },
          ],
        },
        {
          name: "Label Graphics",
          type: "folder",
          children: [
            { name: "Front Label", type: "folder", formats: ["PDF", "AI", "EPS"] },
            { name: "Back/Info Label", type: "folder", formats: ["PDF", "AI"] },
          ],
        },
        {
          name: "3D Renderings",
          type: "folder",
          children: [
            { name: "Studio Lighting", type: "folder", formats: ["JPG", "PNG"] },
            { name: "Transparent BG", type: "folder", formats: ["PNG"] },
            { name: "Lifestyle Mockup", type: "folder", formats: ["JPG", "PSD"] },
          ],
        },
        {
          name: "Print-Ready Files",
          type: "folder",
          children: [
            { name: "Box Structure (CMYK)", type: "folder", formats: ["PDF", "EPS"] },
            { name: "Foil/Emboss Masks", type: "folder", formats: ["PDF"] },
          ],
        },
      ],
    },
  },
  "social-media-kits": {
    slug: "social-media-kits",
    indexNumber: "03",
    title: "Social Media Kits",
    italicSubtitle: "Scroll-stopping systems built to scale.",
    basePrice: "₹9,999",
    maxPrice: "₹25,000/mo",
    timeline: "1 – 2 Weeks",
    deliverableSummary: "Carousels, Ad Suites & Templates",
    description:
      "Cohesive, high-retention templates, seamless launch carousels, and performance ad suites tailored for Instagram, LinkedIn, and quick-commerce drops.",
    enquiryProjectType: "Social Media Kit",
    highlights: ["Multi-Ratio Templates", "Campaign Ad Suites", "Editable Source Kits"],
    folderTree: {
      rootName: "Social Media Arsenal",
      topLevelFolders: [
        {
          name: "Profile Optimization",
          type: "folder",
          children: [
            { name: "Profile Pictures", type: "folder", formats: ["JPG", "PNG"] },
            { name: "Cover Banners (LinkedIn/FB)", type: "folder", formats: ["JPG", "PNG"] },
            { name: "Highlight Covers (IG)", type: "folder", formats: ["JPG", "PNG"] },
          ],
        },
        {
          name: "Post Templates",
          type: "folder",
          children: [
            { name: "Instagram Feed (1080x1080)", type: "folder", formats: ["PSD", "Canva"] },
            { name: "Portrait Feed (1080x1350)", type: "folder", formats: ["PSD", "Canva"] },
            { name: "Stories / Reels (1080x1920)", type: "folder", formats: ["PSD", "Canva"] },
          ],
        },
        {
          name: "Ad Creatives",
          type: "folder",
          children: [
            { name: "Static Ads", type: "folder", formats: ["PSD", "Canva", "JPG"] },
            { name: "Carousel Templates", type: "folder", formats: ["PSD", "Canva"] },
          ],
        },
      ],
    },
  },
  "printing-design": {
    slug: "printing-design",
    indexNumber: "04",
    title: "Printing Design",
    italicSubtitle: "Tactile print craft calibrated for press.",
    basePrice: "₹7,999",
    maxPrice: "₹20,000+",
    timeline: "1 – 2 Weeks",
    deliverableSummary: "Brochures, Hoardings & Stationery",
    description:
      "Production-calibrated print media including executive brochures, exhibition banners, outdoor hoardings, and tactile corporate stationery.",
    enquiryProjectType: "Other",
    highlights: ["CMYK Bleed Calibrated", "Large-Format Hoardings", "Executive Stationery"],
    folderTree: {
      rootName: "Print Ready Files",
      topLevelFolders: [
        {
          name: "Brochures",
          type: "folder",
          children: [
            { name: "Web Quality (RGB)", type: "folder", formats: ["PDF"] },
            { name: "Print Quality (CMYK)", type: "folder", formats: ["PDF", "INDD"] },
          ],
        },
        {
          name: "Banners & Hoardings",
          type: "folder",
          children: [
            { name: "Large Format (Bleed)", type: "folder", formats: ["PDF", "EPS", "TIFF"] },
            { name: "Source Files", type: "folder", formats: ["AI", "PSB"] },
          ],
        },
        {
          name: "Stationery",
          type: "folder",
          children: [
            { name: "Business Cards", type: "folder", formats: ["PDF", "AI"] },
            { name: "Letterheads", type: "folder", formats: ["PDF", "DOCX"] },
            { name: "Envelopes", type: "folder", formats: ["PDF", "AI"] },
          ],
        },
      ],
    },
  },
};

export const SERVICES_NAV_LIST = [
  SERVICES_CATALOG["branding-identity"],
  SERVICES_CATALOG["packaging-design"],
  SERVICES_CATALOG["social-media-kits"],
  SERVICES_CATALOG["printing-design"],
];
