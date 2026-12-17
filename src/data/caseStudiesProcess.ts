import type { StaticImageData } from "next/image";

export type ShowcaseCategory =
  | "All"
  | "Branding"
  | "Packaging"
  | "Social Media Creative"
  | "Ads Campaign Creatives";

export interface ProcessPhase {
  number: string;
  title: string;
  duration: string;
  objective: string;
  description: string;
  keyActions: string[];
  deliverable: string;
  metric: { value: string; label: string };
  image: string | StaticImageData;
}

export interface ProjectDetail {
  id: string;
  indexNumber: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: Exclude<ShowcaseCategory, "All">;
  categoryLabel: string;
  tag: string;
  client: string;
  role: string;
  timeframe: string;
  scope: string;
  overview: string;
  cardSummary: string;
  headlineMetric: { value: string; label: string };
  deliverables: string[];
  heroImage: string | StaticImageData;
  hoverImage: string | StaticImageData;
  externalLink?: string;
  phases: ProcessPhase[];
  gallery?: string[];
}

export const allProjectsCaseStudies: Record<string, ProjectDetail> = {
  "juice-pop-brand": {
    id: "juice-pop-brand",
    indexNumber: "01",
    title: "JUICE POP",
    shortTitle: "JUICE POP — Brand Identity",
    subtitle: "Brand Identity & Custom Lettering Architecture",
    category: "Branding",
    categoryLabel: "Brand Identity",
    tag: "Custom Lettering & 3D Brandmark",
    client: "Juice Pop Co.",
    role: "Lead Brand Designer & Letterer",
    timeframe: "4 Weeks",
    scope: "Custom Wordmark, 3D Curves, Chromatic System & Master Brand Bible",
    overview:
      "A vibrant, tactile identity system created for a youth-focused FMCG fruit soda startup. Built from scratch with hand-drawn lettering, tactile 3D volume, and an energetic palette engineered to disrupt conventional supermarket beverage coolers.",
    cardSummary:
      "Hand-drawn inflated wordmark, tactile Pantone palette, and illustrated fruit mascots built for 3-second shelf standout.",
    headlineMetric: { value: "3 Sec", label: "Shelf Decision Hook" },
    deliverables: ["3D Custom Wordmark", "Pantone Color System", "Mascot & Sticker Vault"],
    heroImage: "/images/Design Gallery/juice-pop/Artboard 1.jpg",
    hoverImage: "/images/Design Gallery/juice-pop/Artboard 10.jpg",
    gallery: [
      "/images/Design Gallery/juice-pop/Artboard 1.jpg",
      "/images/Design Gallery/juice-pop/Artboard 10.jpg",
      "/images/Design Gallery/juice-pop/Artboard 5.jpg",
      "/images/Design Gallery/juice-pop/Artboard 6.jpg",
      "/images/Design Gallery/juice-pop/Artboard 7.jpg",
      "/images/Design Gallery/juice-pop/Artboard 11.jpg",
      "/images/Design Gallery/juice-pop/Artboard 12.jpg",
    ],
    phases: [
      {
        number: "01",
        title: "Discovery & Retail Category Audit",
        duration: "Week 1",
        objective: "Identify retail whitespace in crowded FMCG beverage aisles.",
        description:
          "Audited 40+ competitor cans in supermarket coolers. Defined sensory cues that trigger Gen-Z impulse buys in under 3 seconds, targeting tactile 3D pop graphics as the winning whitespace.",
        keyActions: [
          "Supermarket cooler audit and visual fatigue analysis",
          "Audience sensory mapping (fizzy carbonation & nostalgia cues)",
          "Formulated 3 conceptual visual territories (Retro-Pop, Minimal Craft, Maximalist Energy)",
        ],
        deliverable: "Strategic Brand Territory & Category Whitespace Document",
        metric: { value: "3 Sec", label: "Shelf Decision Benchmark" },
        image: "/images/Design Gallery/juice-pop/Artboard 1.jpg",
      },
      {
        number: "02",
        title: "Custom Lettering & 3D Wordmark",
        duration: "Week 2",
        objective: "Sculpt bouncy, hand-drawn vector typography that radiates carbonated fizz.",
        description:
          "Explored 30+ thumbnail sketches testing bubble volume and italic tilt. Engineered custom vector curves with bespoke bevels, drop shadows, and an integrated soda can pull-tab hidden in the 'O'.",
        keyActions: [
          "Hand-drawn thumbnail lettering sketches exploring organic curves",
          "Engineered precision vector paths with 3D bevel and highlight layers",
          "Stress-tested optical balance from 24px favicon to 10ft billboard scale",
        ],
        deliverable: "Master Vector Wordmark, Secondary Lockups, & Pull-Ring Iconography",
        metric: { value: "100%", label: "Custom Hand-Crafted Lettering" },
        image: "/images/Design Gallery/juice-pop/Artboard 10.jpg",
      },
      {
        number: "03",
        title: "Chromatic Palette & Typography Tokens",
        duration: "Week 3",
        objective: "Establish chromatic identification visible across retail aisles.",
        description:
          "Calibrated high-saturation spot colors engineered for maximum shelf punch under retail cooler lighting. Paired the bubbly custom wordmark with crisp grotesque geometric typography.",
        keyActions: [
          "Formulated Pantone spot colors for accurate high-vibrancy printing",
          "Engineered hierarchical typography tokens for digital & physical touchpoints",
          "Built standardized chromatic tokens for multi-flavor consistency",
        ],
        deliverable: "Chromatic Tokens & Typographic Hierarchy System",
        metric: { value: "5 Tones", label: "Pantone Color Calibrated" },
        image: "/images/Design Gallery/juice-pop/Artboard 5.jpg",
      },
      {
        number: "04",
        title: "Brand Illustrations & Sticker Assets",
        duration: "Week 3 - 4",
        objective: "Develop playful secondary brand assets that add tactile personality.",
        description:
          "Created bespoke fruit sticker characters, dynamic liquid splash vectors, and pull-ring badges to give the identity endless flexibility across merchandise, packaging, and social campaigns.",
        keyActions: [
          "Illustrated expressive fruit mascot characters and splash motifs",
          "Developed customizable sticker & stamp badge library",
          "Formulated surface texture patterns for secondary collateral",
        ],
        deliverable: "Character Illustration Library & Secondary Patterns",
        metric: { value: "24+ Icons", label: "Sticker & Illustration Assets" },
        image: "/images/Design Gallery/juice-pop/Artboard 6.jpg",
      },
      {
        number: "05",
        title: "Master Brand Guidelines Bible",
        duration: "Week 4",
        objective: "Provide a cohesive design system blueprint for internal teams & vendors.",
        description:
          "Compiled the entire identity architecture into a comprehensive PDF handbook covering clear-space rules, typography pairing, color breakdowns, and manufacturing print profiles.",
        keyActions: [
          "Authored 48-page comprehensive brand guidelines bible",
          "Mapped digital & physical touchpoints (Merch, Billboards, POS)",
          "Handed over layered master Adobe Illustrator & Figma packages",
        ],
        deliverable: "48-Page Brand Guidelines Bible & Vector Vault",
        metric: { value: "48 Pages", label: "Unified Design Documentation" },
        image: "/images/Design Gallery/juice-pop/Artboard 7.jpg",
      },
    ],
  },

  "juice-pop-packaging": {
    id: "juice-pop-packaging",
    indexNumber: "02",
    title: "JUICE POP PACKAGING",
    shortTitle: "JUICE POP — Packaging System",
    subtitle: "360° Aluminium Can Architecture & Prepress Production",
    category: "Packaging",
    categoryLabel: "Packaging Design",
    tag: "360° Can Graphics & Flavour Architecture",
    client: "Juice Pop Co.",
    role: "Lead Packaging Designer & Production Director",
    timeframe: "6 Weeks",
    scope: "5-SKU Aluminium Can Packaging, Dielines, Tactile Print Finishes & Wholesale Displays",
    overview:
      "A five-flavour aluminum can packaging suite engineered for instant retail visibility and tactile delight. Combines 360-degree seamless illustrations with metallic aluminum underlays and selective Spot UV textures.",
    cardSummary:
      "Five-SKU soda can line featuring 360° seamless illustrations, Spot-UV condensation textures, and wholesale shipper trays.",
    headlineMetric: { value: "+45%", label: "Q1 Retail Sell-Through" },
    deliverables: ["5-SKU Can Architecture", "Factory Prepress Dielines", "Retail Shipper Trays"],
    heroImage: "/images/Design Gallery/juice-pop/Artboard 2.jpg",
    hoverImage: "/images/Design Gallery/juice-pop/Artboard 3.jpg",
    gallery: [
      "/images/Design Gallery/juice-pop/Artboard 2.jpg",
      "/images/Design Gallery/juice-pop/Artboard 3.jpg",
      "/images/Design Gallery/juice-pop/Artboard 4.jpg",
      "/images/Design Gallery/juice-pop/Artboard 8.jpg",
      "/images/Design Gallery/juice-pop/Artboard 9.jpg",
    ],
    phases: [
      {
        number: "01",
        title: "SKU Flavour Architecture & Coding",
        duration: "Week 1 - 2",
        objective: "Differentiate 5 vibrant flavors while preserving monolithic brand blocking.",
        description:
          "Mapped distinct flavor personality codes: Mango Splash, Berry Blast, Zesty Lime, Crisp Apple, and Orange Fizz. Structured front-facing label grids that lock shopper eyes effortlessly.",
        keyActions: [
          "Assigned primary high-saturation color codes per flavor SKU",
          "Engineered scalable illustration placement across all variants",
          "Tested shelf block appearance in virtual store mockups",
        ],
        deliverable: "5-SKU Flavour Coding & Packaging System Blueprint",
        metric: { value: "5 SKUs", label: "Distinct Flavour Lineup" },
        image: "/images/Design Gallery/juice-pop/Artboard 2.jpg",
      },
      {
        number: "02",
        title: "360° Seamless Can Illustration",
        duration: "Week 2 - 3",
        objective: "Wrap dynamic fruit art organically around a curved 330ml aluminum surface.",
        description:
          "Built wrap-around illustration sequences that flow smoothly behind the nutrition panel without awkward seams, turning any facing angle in a cooler into a hero brand view.",
        keyActions: [
          "360-degree cylinder layout optimization eliminating dead angles",
          "Balanced front-facing wordmark with regulatory nutritional facts",
          "Integrated dynamic fruit splashes wrapping around the can seam",
        ],
        deliverable: "Continuous 360° Aluminium Can Artwork",
        metric: { value: "360°", label: "Zero Dead-Spot Flow" },
        image: "/images/Design Gallery/juice-pop/Artboard 3.jpg",
      },
      {
        number: "03",
        title: "Prepress Dielines & Print Proofing",
        duration: "Week 4",
        objective: "Ensure 100% vector accuracy for high-speed manufacturing lines.",
        description:
          "Created factory-ready dielines with exact bleed, overlap, barcode specifications, and nutritional information compliance according to FSSAI/FDA standards.",
        keyActions: [
          "Engineered 330ml sleek dielines with print margins and registration marks",
          "Integrated barcodes, QR codes, and nutritional panels",
          "Verified plate separations for CMYK + 2 Spot Pantones",
        ],
        deliverable: "Factory-Ready Vector Dielines with Prepress Proofs",
        metric: { value: "0 Errors", label: "Factory Run Accuracy" },
        image: "/images/Design Gallery/juice-pop/Artboard 4.jpg",
      },
      {
        number: "04",
        title: "Tactile Finishes & Spot UV Textures",
        duration: "Week 5",
        objective: "Elevate sensory touchpoint beyond visual appeal.",
        description:
          "Specified tactile matte finish on the can body with selective spot UV gloss on fruit illustrations and condensation drops to generate a crisp, cold sensory feel in consumers' hands.",
        keyActions: [
          "Created UV varnish separation masks in vector layers",
          "Specified cold-touch aluminium substrate coat",
          "Supervised physical sample print runs with manufacturing partner",
        ],
        deliverable: "Substrate & Coating Specification Sheets",
        metric: { value: "Dual Finish", label: "Matte Body + Gloss Accents" },
        image: "/images/Design Gallery/juice-pop/Artboard 8.jpg",
      },
      {
        number: "05",
        title: "Secondary Packaging & Shipper Trays",
        duration: "Week 6",
        objective: "Extend the brand into multi-packs and retail supermarket shippers.",
        description:
          "Designed 4-can cluster packs and corrugated supermarket display shipper trays that transform retail bulk stacks into eye-catching billboards.",
        keyActions: [
          "Corrugated shipper box graphics for wholesale delivery",
          "4-pack paperboard sleeve dielines with easy-carry handles",
          "Supermarket pallet stack optimization visual guides",
        ],
        deliverable: "Multi-Pack Sleeves & Corrugated Display Trays",
        metric: { value: "+45%", label: "Q1 Retail Sell-Through Rate" },
        image: "/images/Design Gallery/juice-pop/Artboard 9.jpg",
      },
    ],
  },

  "kus-organic": {
    id: "kus-organic",
    indexNumber: "03",
    title: "Rüs Organic",
    shortTitle: "Rüs Organic — Beverage Packaging Line",
    subtitle: "Cold-Pressed Beverage Packaging & Botanical Art Direction",
    category: "Packaging",
    categoryLabel: "Packaging Design",
    tag: "Cold-Pressed Packaging & 3D Direction",
    client: "Rüs Organic Beverages",
    role: "Packaging Designer & Art Director",
    timeframe: "3 Weeks",
    scope: "Multi-Flavour Bottle Labels, Botanical Illustrations, Quick-Commerce & Storefront Visuals",
    overview:
      "A gourmet cold-pressed juice line combining botanical fruit illustrations, crystal-clear flavour hierarchy, and studio 3D compositions to stand out across modern grocery shelves and quick-commerce apps.",
    cardSummary:
      "Hand-crafted botanical bottle labels and studio 3D compositions across multi-SKU cold-pressed organic beverages.",
    headlineMetric: { value: "2.4x", label: "Store Conversion Lift" },
    deliverables: ["Multi-SKU Bottle Labels", "3D Studio Hero Renders", "POS & Quick-Commerce Kit"],
    heroImage: "/images/Design Gallery/Trio Pack_v2.png",
    hoverImage: "/images/Design Gallery/Artboard 1.png",
    externalLink: "https://www.behance.net/ansarisaquib3",
    gallery: [
      "/images/Design Gallery/Trio Pack_v2.png",
      "/images/Design Gallery/Artboard 1.png",
      "/images/Design Gallery/Ruby/Artboard 7.png",
      "/images/Design Gallery/Hero Banner.png",
      "/images/Design Gallery/Amazon_WebStore.jpg",
      "/images/Design Gallery/MixPack Var-2.jpg",
    ],
    phases: [
      {
        number: "01",
        title: "Organic Market Positioning & Shelf Audit",
        duration: "Week 1",
        objective: "Position the product as an unadulterated cold-pressed fruit beverage.",
        description:
          "Analyzed organic beverage competitors in gourmet retail and quick-commerce catalogs. Focused on crisp ingredient transparency, bold central ovular badges, and rich botanical photography.",
        keyActions: [
          "Analyzed organic beverage shelves & luxury retail trends",
          "Defined botanical color palette across Ruby, Cranberry, Orange, and Mango SKUs",
          "Selected bottle silhouette and label substrate for refrigerated display resistance",
        ],
        deliverable: "Visual Direction & Packaging Substrate Guide",
        metric: { value: "Top Tier", label: "Organic Shelf Benchmark" },
        image: "/images/Design Gallery/Hero Banner.png",
      },
      {
        number: "02",
        title: "Label Architecture & Botanical Artwork",
        duration: "Week 2",
        objective: "Design an unmistakable flavour label framed by bespoke fruit illustrations.",
        description:
          "Crafted botanical leaf, blossom, and fruit compositions paired with high-contrast serif/grotesque typography and clear zero-preservative callouts.",
        keyActions: [
          "Illustrated custom botanical fruit motifs unique to each flavour",
          "Formatted nutritional tables and FSSAI compliance panels",
          "Unified die-cut ovular emblem across 250ml and 1000ml SKUs",
        ],
        deliverable: "Master Multi-SKU Label Vector Artwork",
        metric: { value: "6+ SKUs", label: "Unified Label System" },
        image: "/images/Design Gallery/Ruby/Artboard 7.png",
      },
      {
        number: "03",
        title: "3D Product Staging & Botanical Lighting",
        duration: "Week 2 - 3",
        objective: "Stage photorealistic hero bottle compositions that evoke natural freshness.",
        description:
          "Combined crisp condensation micro-drops, real cut fruit staging, and dramatic colour-matched studio backdrops for hero launch key visuals.",
        keyActions: [
          "Composed multi-SKU hero lineups and single-flavour closeups",
          "Art-directed natural specular highlights and chilled condensation textures",
          "Rendered print-resolution e-commerce and campaign hero stills",
        ],
        deliverable: "High-Resolution Hero Packaging Stills",
        metric: { value: "8K UHD", label: "Campaign Visual Clarity" },
        image: "/images/Design Gallery/Artboard 1.png",
      },
      {
        number: "04",
        title: "Prepress & Multi-Size Label Production",
        duration: "Week 3",
        objective: "Deliver error-free print separations across chilled sleeve runs.",
        description:
          "Prepared shrink-sleeve and adhesive print files with calibrated colour profiles so vibrant fruit tones stay punchy under cold-chain humidity.",
        keyActions: [
          "Calibrated sleeve distortion grids across curved shoulder contours",
          "Verified UPC/EAN barcodes and compliant legal micro-type",
          "Signed off press proofs for crisp registration across runs",
        ],
        deliverable: "Production-Ready Prepress Master Files",
        metric: { value: "100%", label: "Cold-Chain Print Proof" },
        image: "/images/Design Gallery/Trio Pack_v2.png",
      },
      {
        number: "05",
        title: "Digital Storefront & Retail Rollout",
        duration: "Week 3",
        objective: "Translate physical packaging into high-converting storefront banners.",
        description:
          "Built branded Amazon storefront modules, mix-pack promotional bundles, and POS display graphics that bridged offline and online shelf recognition.",
        keyActions: [
          "Designed multi-tile Amazon storefront visual system",
          "Created mix-pack bundle hero banners and quick-commerce thumbnails",
          "Packaged distributor sell sheets for retail buyers",
        ],
        deliverable: "Brand Storefront Kit & Retail Sell Sheets",
        metric: { value: "2.4x", label: "Store Conversion Rate" },
        image: "/images/Design Gallery/Amazon_WebStore.jpg",
      },
    ],
  },

  "display-ads-campaign": {
    id: "display-ads-campaign",
    indexNumber: "04",
    title: "Omnichannel Ads Campaign",
    shortTitle: "Omnichannel Ads Campaign Creatives",
    subtitle: "High-Conversion Performance Banners & Digital Advertising",
    category: "Ads Campaign Creatives",
    categoryLabel: "Ads Campaign",
    tag: "High-Conversion Performance Banners",
    client: "Rüs Organic & Growth Partners",
    role: "Creative Director & Lead Performance Designer",
    timeframe: "3 Weeks",
    scope: "Display Banners (IAB Standards), Social Ads, Multi-Ratio Variations, Retargeting",
    overview:
      "A high-performance advertising creative suite developed to optimize commercial conversion rates and click-through metrics across quick-commerce apps, Google Display Network, and paid Meta placements.",
    cardSummary:
      "Macro fruit-forward display suite engineered across 8 IAB & social ad ratios, lifting ROAS to 3.8x with faster visual hooks.",
    headlineMetric: { value: "3.8x ROAS", label: "Campaign Return on Ad Spend" },
    deliverables: ["8-Ratio IAB Banner Suite", "12 A/B Creative Variants", "Retargeting Ad Pool"],
    heroImage: "/images/Design Gallery/Display Banners/Artboard 4.png",
    hoverImage: "/images/Design Gallery/Display Banners/Artboard 5.png",
    externalLink: "https://www.behance.net/ansarisaquib3",
    gallery: [
      "/images/Design Gallery/Display Banners/Artboard 1.png",
      "/images/Design Gallery/Display Banners/Artboard 2.png",
      "/images/Design Gallery/Display Banners/Artboard 3.png",
      "/images/Design Gallery/Display Banners/Artboard 4.png",
      "/images/Design Gallery/Display Banners/Artboard 5.png",
      "/images/Design Gallery/Display Banners/Artboard 6.png",
      "/images/Design Gallery/Display Banners/Artboard 7.png",
    ],
    phases: [
      {
        number: "01",
        title: "Audience Persona & Creative Hook Research",
        duration: "Week 1",
        objective: "Identify psychological visual triggers that stop the scroll.",
        description:
          "Analyzed competitor ad fatigue and CTR benchmarks across consumer beverage verticals. Pinpointed macro texture photography paired with minimalist line-art silhouette hooks.",
        keyActions: [
          "CTR performance audit across 50+ competitor display ads",
          "Identified 4 primary emotional hooks (Freshness, Purity, Curiosity, Value)",
          "Mapped headline legibility thresholds for mobile micro-screens",
        ],
        deliverable: "Creative Hook Strategy & Banner Frameworks",
        metric: { value: "+28%", label: "Projected CTR Lift" },
        image: "/images/Design Gallery/Display Banners/Artboard 1.png",
      },
      {
        number: "02",
        title: "Visual Hierarchy & Value Proposition",
        duration: "Week 1 - 2",
        objective: "Craft zero-friction visual journeys from headline to CTA.",
        description:
          "Designed bold, legible typographic lockups over rich real-ingredient backgrounds so viewers grasp flavour and brand promise in under a second.",
        keyActions: [
          "Engineered 3-step eye-flow structure (Backdrop → Silhouette → Copy)",
          "Balanced contrast ratios across light, red, and citrus backgrounds",
          "Tested headline legibility down to 300x250 placements",
        ],
        deliverable: "Core Banner Visual Architecture & Design System",
        metric: { value: "<1.2s", label: "Viewer Hook Time" },
        image: "/images/Design Gallery/Display Banners/Artboard 2.png",
      },
      {
        number: "03",
        title: "Multi-Ratio Format Adaptations",
        duration: "Week 2",
        objective: "Scale seamlessly across standard IAB & social dimensions.",
        description:
          "Adapted the master visual identity across 8 standard ratios including Medium Rectangle, Leaderboard, Skyscraper, and vertical Story/Reels placements.",
        keyActions: [
          "Pixel-perfect grid adaptation across 8 IAB & quick-commerce slots",
          "Maintained focal crop hierarchy regardless of aspect ratio",
          "Compressed creative weights under 150KB for instant ad rendering",
        ],
        deliverable: "Complete 8-Ratio Production Display Ad Suite",
        metric: { value: "<150KB", label: "Ad Network Load Optimized" },
        image: "/images/Design Gallery/Display Banners/Artboard 3.png",
      },
      {
        number: "04",
        title: "A/B Multivariate Variation Matrix",
        duration: "Week 3",
        objective: "Create testing variations to pinpoint top-performing combinations.",
        description:
          "Generated a matrix of flavour-focused creatives testing colour themes, short punchy claims, and bottle silhouettes to empower media buyers.",
        keyActions: [
          "Produced 12 multivariate flavour & benefit variations",
          "Tested dark vs vibrant ingredient contrast performance",
          "Delivered structured Figma exports for rapid ad-ops swapping",
        ],
        deliverable: "Multivariate A/B Testing Asset Matrix",
        metric: { value: "12 Sets", label: "Multivariate Creative Variations" },
        image: "/images/Design Gallery/Display Banners/Artboard 4.png",
      },
      {
        number: "05",
        title: "Performance Analytics & Campaign Scaling",
        duration: "Week 3",
        objective: "Analyze live campaign data and double down on winning creatives.",
        description:
          "Monitored campaign rollout performance. Top-performing macro banner variations delivered a 3.8x return on ad spend and significantly lowered cost-per-acquisition.",
        keyActions: [
          "Reviewed CTR/ROAS performance alongside media buyers",
          "Refined top winners into dedicated retargeting creatives",
          "Delivered scaling playbook for seasonal flavour drops",
        ],
        deliverable: "Campaign Performance Report & Scale Assets",
        metric: { value: "3.8x", label: "Campaign ROAS Multiplier" },
        image: "/images/Design Gallery/Display Banners/Artboard 5.png",
      },
    ],
  },

  "social-launch-kit": {
    id: "social-launch-kit",
    indexNumber: "05",
    title: "Dynamic Social Creative System",
    shortTitle: "Social Media Launch & Creative System",
    subtitle: "Thumb-Stopping Carousels, Campaign Visuals & Launch Toolkits",
    category: "Social Media Creative",
    categoryLabel: "Social Creative",
    tag: "Campaign Carousels & Launch Kits",
    client: "Pahadin & D2C Beverage Brands",
    role: "Social Media Strategist & Visual Designer",
    timeframe: "2 Weeks",
    scope: "Hero Launch Visuals, Instagram Carousels, Quick-Commerce Drops & Figma Kit",
    overview:
      "A modular, high-impact social media creative system designed to build anticipation, explain clean-ingredient positioning through storytelling, and maximize organic shares and swipe-throughs.",
    cardSummary:
      "High-retention campaign carousels, quick-commerce launch visuals, and modular Figma templates achieving 92% swipe completion.",
    headlineMetric: { value: "92%", label: "Swipe-Through Completion" },
    deliverables: ["Editorial Hero Campaigns", "Seamless Carousels", "Reusable Figma Toolkit"],
    heroImage: "/images/Design Gallery/Day 18 – Education + Honesty (Carousel).png",
    hoverImage: "/images/Design Gallery/Hero Banner.png",
    externalLink: "https://www.behance.net/ansarisaquib3",
    gallery: [
      "/images/Design Gallery/Day 18 – Education + Honesty (Carousel).png",
      "/images/Design Gallery/Now on Blinkit Near You – Launch Post.png",
      "/images/Design Gallery/5. Guava – Easy Everyday Choice.png",
      "/images/Design Gallery/MixPack Var-2.jpg",
    ],
    phases: [
      {
        number: "01",
        title: "Content Strategy & Storyboard Pillars",
        duration: "Week 1",
        objective: "Structure educational, lifestyle, and promotional content pillars.",
        description:
          "Developed a holistic social roadmap balancing editorial photography with bold claim typography so every feed post drives saves and shares.",
        keyActions: [
          "Audience retention benchmarking across lifestyle D2C feeds",
          "Pillar framework (Clean Ingredients, Everyday Hydration, Drop Teasers)",
          "Slide-by-slide storyboard mapping for longer carousel dwell time",
        ],
        deliverable: "Content Strategy & Carousel Storyboard Blueprints",
        metric: { value: "4 Pillars", label: "Strategic Content Buckets" },
        image: "/images/Design Gallery/Day 18 – Education + Honesty (Carousel).png",
      },
      {
        number: "02",
        title: "Seamless Carousel Transitions",
        duration: "Week 1 - 2",
        objective: "Design visual flow that encourages swiping to the final slide.",
        description:
          "Engineered continuous artwork and contrasting typographic pacing across carousel frames to create curiosity and pull readers all the way through.",
        keyActions: [
          "Designed continuous botanical & geometric elements across slide edges",
          "Embedded concise benefit headlines per frame",
          "Matched typography contrast for crisp small-screen readability",
        ],
        deliverable: "Seamless Multi-Slide Carousel Architecture",
        metric: { value: "92%", label: "Swipe-Through Completion" },
        image: "/images/Design Gallery/5. Guava – Easy Everyday Choice.png",
      },
      {
        number: "03",
        title: "Quick-Commerce Launch Key Visuals",
        duration: "Week 2",
        objective: "Drive immediate availability awareness across regional city launches.",
        description:
          "Crafted high-impact 3D launch compositions (such as the Blinkit city-drop visuals) that pair playful visual storytelling with geo-targeted city callouts.",
        keyActions: [
          "Composed campaign launch visuals with multi-city location tags",
          "Produced portrait and feed cuts for Instagram Stories and Reels covers",
          "Unified brand badge lockups across distributor partner channels",
        ],
        deliverable: "City Launch Key Visuals & Story Kits",
        metric: { value: "+180%", label: "Story Link Taps" },
        image: "/images/Design Gallery/Now on Blinkit Near You – Launch Post.png",
      },
      {
        number: "04",
        title: "Modular Figma Design System",
        duration: "Week 2",
        objective: "Empower marketing teams to produce on-brand creatives in minutes.",
        description:
          "Built a documented template kit with auto-layout components, color variables, and typographic styles so internal marketing teams can launch timely posts fast.",
        keyActions: [
          "Organized Figma component library with flavour & tone variants",
          "Configured responsive auto-layout frames for 4:5 and 9:16",
          "Authored a quick-start visual usage guide",
        ],
        deliverable: "Figma Social Media Master Component Kit",
        metric: { value: "10 Min", label: "Production Time Per Post" },
        image: "/images/Design Gallery/MixPack Var-2.jpg",
      },
      {
        number: "05",
        title: "Launch Campaign Rollout & Impact",
        duration: "Week 2",
        objective: "Execute coordinated brand launch across social channels.",
        description:
          "Rolled out the launch series resulting in significant lift in organic reach, profile saves, and share-worthy community momentum.",
        keyActions: [
          "Coordinated launch week creative asset calendar",
          "Monitored post saves and swipe drop-off metrics",
          "Refined highest-retention carousel layouts for evergreen use",
        ],
        deliverable: "Launch Execution Analytics & Campaign Deck",
        metric: { value: "+320%", label: "Organic Reach Surge" },
        image: "/images/Design Gallery/Hero Banner.png",
      },
    ],
  },

  "vismora-identity": {
    id: "vismora-identity",
    indexNumber: "06",
    title: "Corporate Identity Systems",
    shortTitle: "Strategic Brand Identity Architecture",
    subtitle: "Responsive Logomarks, Executive Stationery & Comprehensive Brand Bibles",
    category: "Branding",
    categoryLabel: "Brand Identity",
    tag: "Comprehensive Visual Guidelines",
    client: "Enterprise & Architectural Studios",
    role: "Brand Identity Architect & Visual Strategist",
    timeframe: "5 Weeks",
    scope: "Core Positioning, Responsive Logomark, Stationery Suite, Architectural Signage & Brand Bible",
    overview:
      "A complete corporate identity architecture engineered for authority and scale across executive print collaterals, architectural environments, delivery fleets, and global brand governance guidelines.",
    cardSummary:
      "Mathematical vector logomarks, tactile stationery suites, fleet/storefront identity, and an 80-page governance bible.",
    headlineMetric: { value: "80 Pages", label: "Brand Governance Bible" },
    deliverables: ["Responsive Vector Marks", "Executive Stationery", "Storefront & Fleet Kit"],
    heroImage: "/images/mockup-branding.jpg",
    hoverImage: "/images/Design Gallery/Stationary.png",
    externalLink: "https://www.behance.net/ansarisaquib3",
    gallery: [
      "/images/mockup-branding.jpg",
      "/images/Design Gallery/Stationary.png",
      "/images/Design Gallery/Packaging.png",
      "/images/Design Gallery/Delivery Van.png",
      "/images/Design Gallery/Brand Store.png",
    ],
    phases: [
      {
        number: "01",
        title: "Brand Strategy & Core Values Alignment",
        duration: "Week 1",
        objective: "Define company purpose, voice, and market differentiator.",
        description:
          "Conducted stakeholder discovery and competitor audits to distill core brand positioning into clear visual pillars: Precision, Authority, and Tactile Craft.",
        keyActions: [
          "Stakeholder discovery workshops & leadership interviews",
          "Competitor visual matrix mapping across corporate sectors",
          "Formulated brand positioning statement & editorial voice guide",
        ],
        deliverable: "Brand Strategy & Positioning Foundation Document",
        metric: { value: "3 Pillars", label: "Core Strategic Foundations" },
        image: "/images/mockup-branding.jpg",
      },
      {
        number: "02",
        title: "Responsive Vector Logomark & Monogram",
        duration: "Week 2 - 3",
        objective: "Craft an iconic, timeless symbol that commands authority.",
        description:
          "Engineered geometric monograms and wordmarks rigorously tested from 16px digital favicons up to illuminated architectural facade signage.",
        keyActions: [
          "Explored 60+ conceptual vector sketches and geometric grids",
          "Built optical grid balance for primary and stacked lockups",
          "Verified edge legibility across backlit signage and debossed metal",
        ],
        deliverable: "Master Responsive Vector Logomark Suite",
        metric: { value: "16px to 50ft", label: "Flawless Scaling Range" },
        image: "/images/Design Gallery/Brand Store.png",
      },
      {
        number: "03",
        title: "Executive Stationery & Print Collaterals",
        duration: "Week 3 - 4",
        objective: "Translate the identity into tangible business touchpoints.",
        description:
          "Applied the identity across textured heavyweight business cards, embossed folders, letterheads, envelopes, and executive notebooks.",
        keyActions: [
          "Textured cardstock & foil-stamp dieline specifications",
          "Executive stationery grid layouts for print vendors",
          "Unified grid proportions across A4, C5, and card formats",
        ],
        deliverable: "Executive Stationery Suite & Print Ready Masters",
        metric: { value: "15+ Items", label: "Corporate Touchpoint Collaterals" },
        image: "/images/Design Gallery/Stationary.png",
      },
      {
        number: "04",
        title: "Packaging, Logistics & Fleet Livery",
        duration: "Week 4",
        objective: "Extend visual brand consistency to physical distribution touchpoints.",
        description:
          "Rolled the visual system onto custom branded cartons, carry bags, adhesive packing tape, and full vehicle wraps for unmistakable real-world presence.",
        keyActions: [
          "Vector fleet livery layouts calibrated for commercial vans",
          "Custom carton, tape, and branded retail carrier dielines",
          "Spot color Pantone matching across vinyl and kraft stocks",
        ],
        deliverable: "Packaging & Fleet Livery Design System",
        metric: { value: "360°", label: "Physical Brand Cohesion" },
        image: "/images/Design Gallery/Delivery Van.png",
      },
      {
        number: "05",
        title: "80-Page Master Brand Guidelines Bible",
        duration: "Week 5",
        objective: "Provide a definitive source of truth for global execution.",
        description:
          "Compiled an 80-page brand manual documenting clear space, typography scales, incorrect usage examples, and vendor production tolerances.",
        keyActions: [
          "Detailed visual do's and don'ts with print and digital examples",
          "Cross-platform typography & color contrast documentation",
          "Delivered structured vector and font asset vault",
        ],
        deliverable: "80-Page Master Brand Guidelines Bible & Vector Vault",
        metric: { value: "8 Touchpoints", label: "Unified Global Brand System" },
        image: "/images/Design Gallery/Packaging.png",
      },
    ],
  },
};

export const showcaseProjectsOrder: ProjectDetail[] = [
  allProjectsCaseStudies["juice-pop-brand"],
  allProjectsCaseStudies["juice-pop-packaging"],
  allProjectsCaseStudies["kus-organic"],
  allProjectsCaseStudies["display-ads-campaign"],
  allProjectsCaseStudies["social-launch-kit"],
  allProjectsCaseStudies["vismora-identity"],
];
