export interface ShowcaseArtwork {
  src: string;
  alt: string;
  title: string;
  client: string;
  category: string;
}

export interface FolderDeck {
  id: string;
  code: string;
  kicker: string;
  title: string;
  summary: string;
  tags: string[];
  accentColor: string;
  cards: ShowcaseArtwork[];
}

export interface ClientPhoneFeed {
  id: string;
  name: string;
  handle: string;
  summary: string;
  posts: ShowcaseArtwork[];
}

export interface PrintMockupPanel {
  id: string;
  railTitle: string;
  railTheme: "navy" | "charcoal" | "vermilion";
  caption: string;
  subcaption: string;
  reverseOnDesktop?: boolean;
  items: ShowcaseArtwork[];
}

export const FOLDER_DECKS: FolderDeck[] = [
  {
    id: "rus-archive",
    code: "01 · RÜS ARCHIVE",
    kicker: "FMCG Beverage & Quick Commerce",
    title: "Rüs Organic",
    summary:
      "Cold-pressed SKU launches, festive visual storytelling, and high-converting Blinkit quick-commerce banners built to grab mobile attention.",
    tags: ["Packaging", "Social Feeds", "Quick Commerce"],
    accentColor: "#C8320F",
    cards: [
      {
        src: "/images/Design Gallery/5. Guava – Easy Everyday Choice.png",
        alt: "Rüs Organic Guava cold-pressed juice social creative",
        title: "Guava — Everyday Choice",
        client: "Rüs Organic",
        category: "Social Media",
      },
      {
        src: "/images/Design Gallery/Now on Blinkit Near You – Launch Post.png",
        alt: "Rüs Organic now available on Blinkit delivery campaign poster",
        title: "Blinkit Multi-City Launch",
        client: "Rüs Organic",
        category: "Ads Campaign",
      },
      {
        src: "/images/Design Gallery/Say ABC & Save 15%_2.jpg",
        alt: "Say ABC & Save 15% promotional juice pour campaign artwork",
        title: "ABC Wellness Offer Post",
        client: "Rüs Organic",
        category: "Social Media",
      },
      {
        src: "/images/Design Gallery/Happy Dhanteras.jpg",
        alt: "Rüs Organic Ruby juice Festive Dhanteras campaign",
        title: "Ruby — Festive Dhanteras",
        client: "Rüs Organic",
        category: "Festive Creative",
      },
      {
        src: "/images/Design Gallery/15. Year-End Gratitude Post.png",
        alt: "Rüs Organic Mixed Fruits year-end collage social creative",
        title: "Year-End Polaroid Collage",
        client: "Rüs Organic",
        category: "Social Media",
      },
    ],
  },
  {
    id: "juice-pop-mqf",
    code: "02 · BRAND ARCHIVE",
    kicker: "Visual Identity, Packaging & Merch",
    title: "Juice Pop & MQF",
    summary:
      "Tactile 3D beverage branding paired with enterprise hospitality identity systems — spanning cans, rigid boxes, executive stationery, and vehicles.",
    tags: ["Brand Identity", "3D Cans", "Enterprise Kit"],
    accentColor: "#E09A1F",
    cards: [
      {
        src: "/images/Design Gallery/juice-pop/Artboard 2.jpg",
        alt: "Juice Pop Santra Local orange soda can showcase",
        title: "Juice Pop — Santra Local",
        client: "Juice Pop Co.",
        category: "Brand Identity",
      },
      {
        src: "/images/Design Gallery/juice-pop/Artboard 9.jpg",
        alt: "Juice Pop bigger bolder poppier typographic poster",
        title: "Custom Pull-Tab Wordmark",
        client: "Juice Pop Co.",
        category: "Lettering",
      },
      {
        src: "/images/Design Gallery/juice-pop/Artboard 8.jpg",
        alt: "Juice Pop signature O letterform construction sheet",
        title: "Logo Construction Logic",
        client: "Juice Pop Co.",
        category: "Brand Identity",
      },
      {
        src: "/images/Design Gallery/Stationary.png",
        alt: "MQF Global embossed stationery letterhead folder and pen mockup",
        title: "MQF Executive Stationery",
        client: "Malta Quality Foods",
        category: "Print Mockup",
      },
      {
        src: "/images/Design Gallery/Packaging.png",
        alt: "MQF matte black rigid gift box bag and custom tape mockup",
        title: "MQF Unboxing & Carry Bag",
        client: "Malta Quality Foods",
        category: "Packaging",
      },
    ],
  },
];

export const FEATURED_SOCIAL_POST: ShowcaseArtwork = {
  src: "/images/Design Gallery/Say ABC & Save 15%_2.jpg",
  alt: "Rüs Organic ABC Wellness Blend 15% off Instagram post artwork",
  title: "Wellness Blend — Performance Offer",
  client: "Rüs Organic (@rus.organic)",
  category: "Instagram Highlight",
};

export const SOCIAL_GRID_ITEMS: ShowcaseArtwork[] = [
  {
    src: "/images/Design Gallery/5. Guava – Easy Everyday Choice.png",
    alt: "Rüs Organic Guava spicy fusion hand-held social creative",
    title: "Guava — Tangy Fusion",
    client: "Rüs Organic",
    category: "Product Post",
  },
  {
    src: "/images/Design Gallery/Now on Blinkit Near You – Launch Post.png",
    alt: "Rüs Organic Blinkit 10-minute city launch creative",
    title: "Blinkit Multi-City Rollout",
    client: "Rüs Organic",
    category: "Launch Post",
  },
  {
    src: "/images/Design Gallery/15. Year-End Gratitude Post.png",
    alt: "Mixed Fruits Cold-Pressed Year-End Gratitude collage",
    title: "Year-End Polaroid Feed",
    client: "Rüs Organic",
    category: "Storytelling",
  },
  {
    src: "/images/Design Gallery/Diwali Ornage Juice.jpg",
    alt: "Rüs Organic Diwali sweets and cold-pressed orange juice post",
    title: "Diwali Festive Table",
    client: "Rüs Organic",
    category: "Festive Post",
  },
  {
    src: "/images/Design Gallery/Happy Dhanteras.jpg",
    alt: "Happy Dhanteras Rüs Ruby minimalist red footprints post",
    title: "Dhanteras Minimalist",
    client: "Rüs Organic",
    category: "Festive Post",
  },
  {
    src: "/images/Design Gallery/World Photo Graphy Day_2026.png",
    alt: "Siddhi Narayan Group architectural line art World Photography Day poster",
    title: "World Photography Day",
    client: "Siddhi Narayan Group",
    category: "Brand Story",
  },
  {
    src: "/images/Design Gallery/the-blind-spot.png",
    alt: "Editorial sketch illustration poster — The Blind Spot",
    title: "Editorial Sketch — Independence",
    client: "Vismora Studio Edition",
    category: "Illustration",
  },
  {
    src: "/images/Design Gallery/79-years-free-still-working-on-freedom.png",
    alt: "79 Years Free torn paper typography social artwork",
    title: "79 Years — Editorial Type",
    client: "Vismora Studio Edition",
    category: "Typography",
  },
];

export const CLIENT_PHONE_FEEDS: ClientPhoneFeed[] = [
  {
    id: "rus-organic-feed",
    name: "Rüs Organic",
    handle: "@rus.organic",
    summary:
      "Cold-pressed beverage launches, Blinkit quick-commerce ads, and festive campaign visuals.",
    posts: [
      {
        src: "/images/Design Gallery/5. Guava – Easy Everyday Choice.png",
        alt: "Rüs Organic Guava social media post 1",
        title: "Guava — Tangy-Spicy Cold Press",
        client: "Rüs Organic",
        category: "Social Campaign",
      },
      {
        src: "/images/Design Gallery/Now on Blinkit Near You – Launch Post.png",
        alt: "Rüs Organic Blinkit availability post 2",
        title: "Available on Blinkit Across Metros",
        client: "Rüs Organic",
        category: "Quick Commerce",
      },
      {
        src: "/images/Design Gallery/blinkit.jpg",
        alt: "Rüs Organic Orange 1000ml Blinkit lifestyle photo post 3",
        title: "Orange Family Pack — Home Delivery",
        client: "Rüs Organic",
        category: "Lifestyle Ad",
      },
      {
        src: "/images/Design Gallery/Happy Dhanteras.jpg",
        alt: "Rüs Organic Ruby festive Dhanteras social artwork 4",
        title: "Ruby Pomegranate — Dhanteras",
        client: "Rüs Organic",
        category: "Festive Creative",
      },
    ],
  },
  {
    id: "siddhi-narayan-feed",
    name: "Siddhi Narayan Group",
    handle: "@siddhinarayangroup",
    summary:
      "Architectural storytelling, 33-year chairman magazine features, and refined real-estate print & social posts.",
    posts: [
      {
        src: "/images/Design Gallery/Owner Magzine.jpg",
        alt: "Siddhi Narayan Group 33 Years Legacy executive magazine cover",
        title: "33 Years Chairman Magazine Cover",
        client: "Siddhi Narayan Group",
        category: "Editorial Feature",
      },
      {
        src: "/images/Design Gallery/World Photo Graphy Day_2026.png",
        alt: "Siddhi Narayan Group golden light trail architectural artwork",
        title: "Some Stories Are Too Beautiful",
        client: "Siddhi Narayan Group",
        category: "Occasion Series",
      },
      {
        src: "/images/Design Gallery/Option-02.jpg",
        alt: "Siddhi Narayan Group architectural masterplan botanical visual",
        title: "Masterplanned by Nature",
        client: "Siddhi Narayan Group",
        category: "Environment Day",
      },
      {
        src: "/images/Design Gallery/Option-03.jpg",
        alt: "Siddhi Narayan Group Swiss blueprint site-plan visual",
        title: "Where Order Meets Organic",
        client: "Siddhi Narayan Group",
        category: "Architecture Concept",
      },
    ],
  },
];

export const PRINT_MOCKUP_PANELS: PrintMockupPanel[] = [
  {
    id: "posters-panel",
    railTitle: "Posters",
    railTheme: "navy",
    caption: "Botanical Citrus Launch & Swiss Studio Edition Posters",
    subcaption: "Hands-on tactile print presentation framed against studio brick.",
    reverseOnDesktop: false,
    items: [
      {
        src: "/images/mockups/poster-wall-mockup.jpg",
        alt: "Designer hands holding two printed campaign and Swiss typography posters against white brick",
        title: "Campaign & Swiss Typography Posters",
        client: "Studio Print Archive",
        category: "Print Posters",
      },
    ],
  },
  {
    id: "billboard-panel",
    railTitle: "Billboard",
    railTheme: "charcoal",
    caption: "Urban Street Hoarding OOH & High-Splash Citrus Hero",
    subcaption: "Large-format outdoor readability tested with dynamic beverage key visuals.",
    reverseOnDesktop: true,
    items: [
      {
        src: "/images/mockups/city-billboard-mockup.jpg",
        alt: "Outdoor city street steel billboard displaying citrus soda Sip Boldly campaign",
        title: "City Avenue OOH Billboard",
        client: "Beverage OOH Concept",
        category: "Outdoor Billboard",
      },
      {
        src: "/images/Design Gallery/Mango_creative ad-Banner_v2.png",
        alt: "Rüs Organic Mango juice bottle splash ad banner mockup",
        title: "Mango Splash Performance Banner",
        client: "Rüs Organic",
        category: "Display Ad",
      },
    ],
  },
  {
    id: "packaging-panel",
    railTitle: "Packaging",
    railTheme: "vermilion",
    caption: "Rigid Gift Unboxing System & Retail Cold-Pressed Trio",
    subcaption: "Embossed matte-black box dielines paired with production 250ml & 1000ml PET bottles.",
    reverseOnDesktop: false,
    items: [
      {
        src: "/images/Design Gallery/Packaging.png",
        alt: "MQF rigid gift box, carrier shopping bag and custom packing tape mockup",
        title: "MQF Rigid Box & Retail Carry System",
        client: "Malta Quality Foods",
        category: "Packaging",
      },
      {
        src: "/images/Design Gallery/Trio Pack_v2.png",
        alt: "Rüs Organic Cranberry, Orange and Mango cold-pressed bottles studio shot",
        title: "Rüs Organic 3-SKU Retail Bottle Trio",
        client: "Rüs Organic",
        category: "Bottle Packaging",
      },
    ],
  },
  {
    id: "identity-panel",
    railTitle: "Stationery",
    railTheme: "navy",
    caption: "Executive Print Stationery & Flagship Storefront Signage",
    subcaption: "Cohesive brand extension across letterheads, embossed folders, apparel, and backlit retail architecture.",
    reverseOnDesktop: true,
    items: [
      {
        src: "/images/Design Gallery/Stationary.png",
        alt: "MQF Global corporate letterhead, black presentation folder, notebook and pen mockup",
        title: "Corporate Stationery Suite",
        client: "Malta Quality Foods",
        category: "Brand Collateral",
      },
      {
        src: "/images/Design Gallery/Brand Store.png",
        alt: "MQF illuminated retail flagship store exterior signage mockup",
        title: "Backlit Storefront Signage",
        client: "Malta Quality Foods",
        category: "Environmental Signage",
      },
    ],
  },
  {
    id: "exhibition-panel",
    railTitle: "Exhibition",
    railTheme: "charcoal",
    caption: "3D Trade Show Stall, Roll-Up Standees & Fleet Livery",
    subcaption: "Physical trade-fair architecture and vehicle wraps built to turn heads at conventions and on roads.",
    reverseOnDesktop: false,
    items: [
      {
        src: "/images/biofetch-event-theme.jpeg",
        alt: "Rüs Organic BioFetch 3D exhibition trade booth and roll-up standee mockup",
        title: "BioFetch Trade Fair Exhibition Booth",
        client: "Rüs Organic",
        category: "Exhibition & Standee",
      },
      {
        src: "/images/Design Gallery/Delivery Van.png",
        alt: "Malta Quality Foods branded refrigerated commercial Sprinter van wrap mockup",
        title: "Commercial Refrigerated Fleet Wrap",
        client: "Malta Quality Foods",
        category: "Vehicle Livery",
      },
    ],
  },
  {
    id: "merch-panel",
    railTitle: "Merch",
    railTheme: "vermilion",
    caption: "Embroidered Corporate Uniforms & Branded Headwear",
    subcaption: "Production stitch-ready apparel and cap mockups tailored for field & logistics teams.",
    reverseOnDesktop: true,
    items: [
      {
        src: "/images/Design Gallery/T-shirt.png",
        alt: "MQF corporate black polo uniform front and back brand application mockup",
        title: "MQF Field Uniform Polo",
        client: "Malta Quality Foods",
        category: "Apparel Merch",
      },
      {
        src: "/images/Design Gallery/Cap.png",
        alt: "MQF embroidered black twill baseball cap brand mockup",
        title: "Embroidered Brand Cap",
        client: "Malta Quality Foods",
        category: "Headwear Merch",
      },
    ],
  },
];
