export interface TourArtwork {
  src: string;
  alt: string;
  title: string;
  client: string;
  category: string;
}

export interface DoodlePointer {
  id: string;
  number: string;
  xPct: number;
  yPct: number;
  doodleTag: string;
  headline: string;
  highlightPhrase: string;
  note: string;
}

export interface SocialCampaignItem extends TourArtwork {
  platform: string;
  hookType: string;
  strategyNote: string;
  metricBadge: string;
}

export interface PackagingPsychologyLayer {
  id: string;
  number: string;
  principle: string;
  cueTitle: string;
  highlightWord: string;
  explanation: string;
  mockup: TourArtwork;
  specChip: string;
}

export interface PrintMaterialItem extends TourArtwork {
  format: "Hoardings" | "Banners" | "Posters";
  dimensions: string;
  finish: string;
  viewingDistance: string;
  notes: string;
}

export interface BrandTourProfile {
  id: string;
  indexNumber: string;
  code: string;
  name: string;
  handle: string;
  kicker: string;
  timeline: string;
  role: string;
  briefHeadline: string;
  briefSummary: string;
  challenge: string;
  deliverables: string[];
  folderCards: TourArtwork[];
  branding: {
    subtitle: string;
    primaryBoard: TourArtwork;
    secondaryBoards: TourArtwork[];
    doodleSummary: string;
    pointers: DoodlePointer[];
  };
  social: {
    subtitle: string;
    campaigns: SocialCampaignItem[];
  };
  packaging: {
    subtitle: string;
    psychologyLayers: PackagingPsychologyLayer[];
  };
  printing: {
    subtitle: string;
    materials: PrintMaterialItem[];
  };
}

export const BRAND_TOUR_PROFILES: BrandTourProfile[] = [
  {
    id: "rus-organic",
    indexNumber: "01",
    code: "01 · RÜS ARCHIVE",
    name: "Rüs Organic",
    handle: "@rus.organic",
    kicker: "Cold-Pressed FMCG Beverage & Quick Commerce",
    timeline: "6-Week Full Brand System",
    role: "Lead Brand, Packaging & Campaign Designer",
    briefHeadline: "Turning cold-pressed purity into an unmistakable shelf & feed system.",
    briefSummary:
      "Rüs Organic needed a unified visual voice spanning bottle architecture, Blinkit 10-minute delivery ads, seasonal social storytelling, and large-format trade exhibition print.",
    challenge:
      "Crowded supermarket beverage coolers overwhelm shoppers with loud health claims. Every element—from bottle label scan path to Diwali social creatives—had to communicate 'nothing artificial' in under 3 seconds.",
    deliverables: [
      "01 · Identity & Typography System",
      "02 · Social & Blinkit Campaigns",
      "03 · 5-SKU Bottle Packaging",
      "04 · Exhibition & OOH Print",
    ],
    folderCards: [
      {
        src: "/images/Design Gallery/5. Guava – Easy Everyday Choice.png",
        alt: "Rüs Organic Guava hand-held bottle campaign post",
        title: "Guava — Everyday Choice",
        client: "Rüs Organic",
        category: "Social Media",
      },
      {
        src: "/images/Design Gallery/Now on Blinkit Near You – Launch Post.png",
        alt: "Rüs Organic Blinkit quick-commerce city rollout artwork",
        title: "Blinkit Multi-City Launch",
        client: "Rüs Organic",
        category: "Ads Campaign",
      },
      {
        src: "/images/Design Gallery/Say ABC & Save 15%_2.jpg",
        alt: "Say ABC and Save 15% promotional juice pour visual",
        title: "ABC Wellness 15% Offer",
        client: "Rüs Organic",
        category: "Social Creative",
      },
      {
        src: "/images/Design Gallery/Happy Dhanteras.jpg",
        alt: "Rüs Organic Ruby Dhanteras festive footprint campaign",
        title: "Ruby — Festive Dhanteras",
        client: "Rüs Organic",
        category: "Festive Campaign",
      },
      {
        src: "/images/Design Gallery/15. Year-End Gratitude Post.png",
        alt: "Rüs Organic Mixed Fruits year-end polaroid collage",
        title: "Year-End Polaroid Feed",
        client: "Rüs Organic",
        category: "Storytelling",
      },
    ],
    branding: {
      subtitle:
        "Inspect interactive doodle pointers on the identity & positioning system below.",
      primaryBoard: {
        src: "/images/Design Gallery/Hero Banner.png",
        alt: "Rüs Organic brand positioning board reading From Soil to Soul, Nothing In Between across five cold-pressed SKUs",
        title: "Brand Positioning & 5-SKU Lineup",
        client: "Rüs Organic",
        category: "Brand Identity",
      },
      secondaryBoards: [
        {
          src: "/images/Design Gallery/Display Banners/Artboard 1.png",
          alt: "Clean Label Guarantee brand iconography strip showing No Added Sugar, No Flavour, No Colour, No Concentrate",
          title: "Clean Label Guarantee Badges",
          client: "Rüs Organic",
          category: "Identity System",
        },
        {
          src: "/images/Design Gallery/Amazon_WebStore.jpg",
          alt: "Full 7-flavor botanical brand lineup system banner",
          title: "Botanical Flavor Color System",
          client: "Rüs Organic",
          category: "Brand Architecture",
        },
      ],
      doodleSummary:
        "Stripped away sterile clinical label templates in favor of warm calligraphic accents, botanical color coding, and a stark 'Clean Label' trust seal.",
      pointers: [
        {
          id: "rus-p1",
          number: "01",
          xPct: 50,
          yPct: 16,
          doodleTag: "Type Pairing Note",
          headline: "Human Script Flourishes Inside Bold Geometric Sans",
          highlightPhrase: "Soil → Soul honesty",
          note: "Replacing clinical wellness sans-serif with subtle handwritten ligatures ('Soil', 'Soul', 'In') triggers warmth and artisanal small-batch trust immediately.",
        },
        {
          id: "rus-p2",
          number: "02",
          xPct: 50,
          yPct: 68,
          doodleTag: "Focal Hierarchy Note",
          headline: "Oval Milk-Drop Shield Anchors Busy Fruit Art",
          highlightPhrase: "3-second cooler legibility",
          note: "Vibrant cold-pressed botanical illustrations risk drowning text—isolating 'Rüs Organic' inside an unmistakable white droplet crest ensures instant shelf recognition.",
        },
        {
          id: "rus-p3",
          number: "03",
          xPct: 24,
          yPct: 62,
          doodleTag: "Chromatic Coding",
          headline: "Flavor-First Botanical Hue Separation",
          highlightPhrase: "Rapid repeat purchase cue",
          note: "Each SKU owns an isolated color zone (Saffron Mango, Coral Guava, Rose Ruby, Magenta ABC, Blush Mixed) so repeat buyers spot their flavor from 10 feet away.",
        },
      ],
    },
    social: {
      subtitle:
        "Click any creative card to preview inside the mobile feed frame and inspect its campaign strategy.",
      campaigns: [
        {
          src: "/images/Design Gallery/Say ABC & Save 15%_2.jpg",
          alt: "Say ABC and Save 15% promotional juice pour campaign artwork",
          title: "Say ABC & Save 15%",
          client: "Rüs Organic",
          category: "Performance Social",
          platform: "Instagram Feed · Conversion",
          hookType: "Playful Fruit Typography + Big Price Anchor",
          strategyNote:
            "Produces zero-friction thumb stoppage: fruit illustrations form letter shapes inside 'WELLNESS BLEND', followed directly by an unmissable high-contrast 15% coupon CTA.",
          metricBadge: "Direct Offer Hook",
        },
        {
          src: "/images/Design Gallery/Now on Blinkit Near You – Launch Post.png",
          alt: "Rüs Organic Blinkit 10-minute city launch creative",
          title: "Blinkit Multi-City Launch",
          client: "Rüs Organic",
          category: "Quick Commerce",
          platform: "Instagram & Paid Social",
          hookType: "Co-Branded 3D Delivery Hero",
          strategyNote:
            "Visualizes the oversized yellow Blinkit crate towering over miniature city pins (Mumbai, Delhi, Bengaluru, Pune) to communicate 10-minute availability at a glance.",
          metricBadge: "4 Metro Launch",
        },
        {
          src: "/images/Design Gallery/5. Guava – Easy Everyday Choice.png",
          alt: "Rüs Organic Guava tangy spicy bottle hand-hold campaign",
          title: "Guava — Tangy-Spicy Twist",
          client: "Rüs Organic",
          category: "Product Spotlight",
          platform: "Carousel & Reels Cover",
          hookType: "Tactile Human Scale Shot",
          strategyNote:
            "Warm salmon monochrome backdrop lets the hand-held 250ml Guava-Chilli label breathe—proving physical bottle portability cleanly in one scroll.",
          metricBadge: "250ml Portability",
        },
        {
          src: "/images/Design Gallery/Happy Dhanteras.jpg",
          alt: "Rüs Organic Ruby Dhanteras red footprints creative",
          title: "Ruby — Festive Dhanteras",
          client: "Rüs Organic",
          category: "Cultural Moment",
          platform: "Festive Feed Campaign",
          hookType: "Product-As-Culture Visual Metaphor",
          strategyNote:
            "Instead of generic festival templates, deep cold-pressed pomegranate juice pours directly into traditional Lakshmi footprints—turning the bottle itself into the hero symbol.",
          metricBadge: "Seasonal Recall",
        },
        {
          src: "/images/Design Gallery/blinkit.jpg",
          alt: "Rüs Organic Orange 1000ml Blinkit in-home delivery lifestyle post",
          title: "Orange 1L Family Routine",
          client: "Rüs Organic",
          category: "Lifestyle UGC Ad",
          platform: "Meta Performance Ad",
          hookType: "Warm Home Context + Bag Cue",
          strategyNote:
            "Natural morning kitchen lighting pairs the 1000ml family pack with a green Blinkit delivery tote—making everyday home restocking feel authentic rather than staged.",
          metricBadge: "High Trust UGC",
        },
        {
          src: "/images/Design Gallery/Diwali Ornage Juice.jpg",
          alt: "Diwali glowing lights marigold and Rüs Orange laddoo campaign",
          title: "Diwali Hospitality Table",
          client: "Rüs Organic",
          category: "Festive Gifting",
          platform: "Instagram Story & Post",
          hookType: "Color-Matched Tradition Cue",
          strategyNote:
            "Pairs glowing marigolds and golden besan laddoos in the exact warm amber tone of the Orange SKU—positioning fresh juice alongside traditional Diwali sweets.",
          metricBadge: "Warm Festive Palette",
        },
      ],
    },
    packaging: {
      subtitle:
        "Click each psychology principle to explore the behavioral reasoning alongside real bottle & box mockups.",
      psychologyLayers: [
        {
          id: "rus-psy-1",
          number: "01",
          principle: "Shelf Contrast & Depth Psychology",
          cueTitle: "Trio Pack Color Blocking Over Natural Produce Cues",
          highlightWord: "Appetite & Freshness",
          explanation:
            "Supermarket beverage shoppers subconsciously trust visible real fruit texture over abstract graphics. Surrounding frosted bottles with cut cranberries, valencia oranges, and cubed mango anchors '100% real fruit' before a shopper picks up the bottle.",
          mockup: {
            src: "/images/Design Gallery/Trio Pack_v2.png",
            alt: "Rüs Organic Cranberry, Orange and Mango cold-pressed bottles surrounded by fresh fruits",
            title: "250ml & 1000ml Studio Shelf Range",
            client: "Rüs Organic",
            category: "Physical Pack System",
          },
          specChip: "250ml Impulse · 1000ml Family SKU",
        },
        {
          id: "rus-psy-2",
          number: "02",
          principle: "Kinetic Motion & Flavor Trigger",
          cueTitle: "Liquid Splashes Simulate Chilled Viscosity",
          highlightWord: "Sensory Craving",
          explanation:
            "Frozen macro condensation droplets and dynamic mango ribbon splashes activate sensory salivation cues on digital ads and retail headers—making room-temperature screen pixels feel ice-cold.",
          mockup: {
            src: "/images/Design Gallery/Mango_creative ad-Banner_v2.png",
            alt: "Rüs Organic Mango bottle wrapped in golden frozen splash with fresh diced mango",
            title: "Mango Splash Sensory Pack Key Visual",
            client: "Rüs Organic",
            category: "Hero Pack Visual",
          },
          specChip: "High-Res Shrink Sleeve Mockup",
        },
        {
          id: "rus-psy-3",
          number: "03",
          principle: "Ergonomic Gripping & Unboxing Trust",
          cueTitle: "Real-Hand Proportion & Delivery Crate Framing",
          highlightWord: "Zero Hesitation Scale",
          explanation:
            "Showing natural hand-grip proportions and real Blinkit quick-commerce crate delivery removes online size ambiguity—customers instantly gauge how the 250ml bottle fits in a palm or lunch tote.",
          mockup: {
            src: "/images/Design Gallery/5. Guava – Easy Everyday Choice.png",
            alt: "Real-life hand holding Rüs Organic 250ml Guava cold-pressed bottle",
            title: "Human Scale Ergonomic Pack Check",
            client: "Rüs Organic",
            category: "In-Hand Mockup",
          },
          specChip: "PET Ergonomic Collar · Matte Label",
        },
      ],
    },
    printing: {
      subtitle:
        "Filter outdoor hoardings, trade-show banners, and studio print posters with physical production specs.",
      materials: [
        {
          src: "/images/mockups/city-billboard-mockup.jpg",
          alt: "Golden hour elevated steel avenue billboard showcasing bold citrus soda Sip Boldly campaign",
          title: "Urban Avenue OOH Hoarding",
          client: "Rüs / Beverage OOH",
          category: "Outdoor Hoarding",
          format: "Hoardings",
          dimensions: "20 × 10 ft Vinyl Flex",
          finish: "UV-Resistant Matte Frontlit",
          viewingDistance: "25m+ Traffic Readability",
          notes:
            "Designed with a high-contrast 3-element rule (giant headline + two chilled cans + clean cream sky zone) so motorists absorb the brand in 2 seconds.",
        },
        {
          src: "/images/biofetch-event-theme.jpeg",
          alt: "Rüs Organic 3D BioFetch exhibition stall backdrop wall and roll-up standee banner",
          title: "BioFetch Trade Stall & Roll-Up Banner",
          client: "Rüs Organic",
          category: "Trade Banners",
          format: "Banners",
          dimensions: "3×3m Booth + 6×3 ft Standee",
          finish: "Non-Reflective Exhibition Vinyl",
          viewingDistance: "Expo Aisle Sightline",
          notes:
            "Seamless vertical brand storytelling combining origin manifesto copy, QR sample scan desk, and oversized 3-bottle visual wall for expo footfall.",
        },
        {
          src: "/images/Design Gallery/Amazon_WebStore.jpg",
          alt: "Wide 7-bottle panoramic retail webstore and showroom header banner",
          title: "7-SKU Showroom Header Banner",
          client: "Rüs Organic",
          category: "Panoramic Banner",
          format: "Banners",
          dimensions: "10 × 2.5 ft Fascia / Hero",
          finish: "Matte Laminated Eco-Solvent",
          viewingDistance: "Storefront & E-Com Header",
          notes:
            "Color-graded rainbow spectrum uniting all seven cold-pressed variants side by side inside one uninterrupted canopy banner.",
        },
        {
          src: "/images/mockups/poster-wall-mockup.jpg",
          alt: "Two-poster studio brick presentation displaying organic citrus and modern typography editions",
          title: "Launch & Studio Print Posters",
          client: "Rüs Organic & Studio",
          category: "Print Posters",
          format: "Posters",
          dimensions: "A2 · 16.5 × 23.4 in",
          finish: "300 GSM Uncoated Munken Stock",
          viewingDistance: "Café & Retail Wall Frame",
          notes:
            "Tactile heavyweight uncoated paper prints pairing rich botanical orange illustrations alongside bold monochrome typographic companions.",
        },
      ],
    },
  },
  {
    id: "juice-pop-mqf",
    indexNumber: "02",
    code: "02 · POP & MQF",
    name: "Juice Pop & MQF",
    handle: "@juicepop.co",
    kicker: "Bold Beverage Identity & Enterprise Merch",
    timeline: "5-Week Identity & Rollout",
    role: "Lead Brand Designer & Letterer",
    briefHeadline: "From rebellious can lettering to unified enterprise hardware & fleet print.",
    briefSummary:
      "Demonstrates two distinct scales of identity craft: a Gen-Z hand-lettered Indian soda startup alongside Malta Quality Foods' corporate stationery, packaging boxes, storefront facade, and refrigerated fleet.",
    challenge:
      "Keep bold graphic systems disciplined enough to shine equally on an aluminum soda pull-tab, an executive embossed letterhead, a retail facade sign, and an 18-foot refrigerated Sprinter van.",
    deliverables: [
      "01 · Custom Pull-Tab Wordmark",
      "02 · Editorial Social Campaigns",
      "03 · 3D Can & Luxury Box Kit",
      "04 · Storefront, Fleet & Posters",
    ],
    folderCards: [
      {
        src: "/images/Design Gallery/juice-pop/Artboard 2.jpg",
        alt: "Juice Pop Santra Local dripping condensed soda can key visual",
        title: "Santra Local — 3D Can",
        client: "Juice Pop Co.",
        category: "Packaging",
      },
      {
        src: "/images/Design Gallery/juice-pop/Artboard 8.jpg",
        alt: "Juice Pop signature O letterform construction sheet showing real can pull-tab",
        title: "The Signature 'O' Anatomy",
        client: "Juice Pop Co.",
        category: "Brand Identity",
      },
      {
        src: "/images/Design Gallery/juice-pop/Artboard 9.jpg",
        alt: "Juice Pop Bigger Bolder Poppier display poster artboard",
        title: "Custom Extruded Wordmark",
        client: "Juice Pop Co.",
        category: "Typography",
      },
      {
        src: "/images/Design Gallery/Stationary.png",
        alt: "MQF corporate stationery folder, letterhead, notebook and custom pen mockup",
        title: "MQF Corporate Stationery",
        client: "Malta Quality Foods",
        category: "Print Collateral",
      },
      {
        src: "/images/Design Gallery/Packaging.png",
        alt: "MQF matte black rigid gift box, tote bag and logo tape mockup",
        title: "MQF Rigid Unboxing Suite",
        client: "Malta Quality Foods",
        category: "Packaging",
      },
    ],
    branding: {
      subtitle:
        "Explore interactive doodle callouts on the custom wordmark construction sheet.",
      primaryBoard: {
        src: "/images/Design Gallery/juice-pop/Artboard 8.jpg",
        alt: "Juice Pop logo concept construction diagram morphing aluminum pull-tab and letter O",
        title: "Pull-Tab 'O' Construction Logic",
        client: "Juice Pop Co.",
        category: "Brand Anatomy",
      },
      secondaryBoards: [
        {
          src: "/images/Design Gallery/juice-pop/Artboard 1.jpg",
          alt: "Juice Pop master brand case sheet with sketches, 5 flavors, logo lockups and swatches",
          title: "Complete Brand System & Sketches",
          client: "Juice Pop Co.",
          category: "Brand Bible",
        },
        {
          src: "/images/Design Gallery/juice-pop/Artboard 9.jpg",
          alt: "Juice Pop primary logomark poster with starbursts and textured cream paper grain",
          title: "Primary Master Lockup",
          client: "Juice Pop Co.",
          category: "Logo Lockup",
        },
      ],
      doodleSummary:
        "Built from 30+ pencil sketches combining hyper-saturated retro Indian transport graphics with bespoke inflated vector lettering.",
      pointers: [
        {
          id: "jp-p1",
          number: "01",
          xPct: 20,
          yPct: 55,
          doodleTag: "Object Memory Anchor",
          headline: "Starts From an Instant Physical Tactile Sound",
          highlightPhrase: "Cracking the soda tab",
          note: "Instead of abstract shapes, anchored the mark in the aluminum pull-tab itself—embedding the exact 'click-pop' moment right inside the wordmark.",
        },
        {
          id: "jp-p2",
          number: "02",
          xPct: 80,
          yPct: 54,
          doodleTag: "Optical Engineering",
          headline: "Chrome Metallic Highlight Cuts Heavy Black Contour",
          highlightPhrase: "Unmistakable app & cap icon",
          note: "Because the 'O' encapsulates the metallic tab silhouette inside thick ink curves, it stamps crisply on bottle caps, cartons, and tiny 48px social avatars.",
        },
        {
          id: "jp-p3",
          number: "03",
          xPct: 48,
          yPct: 22,
          doodleTag: "Editorial Motion Note",
          headline: "Stacked Tilt Gives Still Ink Carbonated Lift",
          highlightPhrase: "24° upbeat lean",
          note: "Offsetting JUICE over POP with thick charcoal shadows makes static packaging banners look energized—avoiding flat, forgettable corporate symmetry.",
        },
      ],
    },
    social: {
      subtitle:
        "Select any client feed or editorial artwork to preview mobile placement & creative strategy.",
      campaigns: [
        {
          src: "/images/Design Gallery/juice-pop/Artboard 2.jpg",
          alt: "Juice Pop Santra Local dripping can artwork",
          title: "Santra Local Hero Launch",
          client: "Juice Pop Co.",
          category: "Flavor Reveal",
          platform: "Social Carousel & Launch Banner",
          hookType: "Illustrated Mascot + Real Moisture",
          strategyNote:
            "Combines photorealistic cold droplets on metallic steel with a cool sunglasses-wearing Santra character anchored on classic orange train windows.",
          metricBadge: "FMCG Mascot Hook",
        },
        {
          src: "/images/Design Gallery/Owner Magzine.jpg",
          alt: "Siddhi Narayan Group 33 Years Legacy Chairman Magazine feature cover",
          title: "33 Years Chairman Feature",
          client: "Siddhi Narayan Group",
          category: "Executive Editorial",
          platform: "LinkedIn & Print Cover",
          hookType: "Monumental Gold Typographic Numeral",
          strategyNote:
            "Layered subtle matte gold '33' behind the founder portrait with crisp serif contrast to communicate three decades of real-estate authority in one frame.",
          metricBadge: "Authority Framing",
        },
        {
          src: "/images/Design Gallery/World Photo Graphy Day_2026.png",
          alt: "Siddhi Narayan Group golden light trail architectural line art creative",
          title: "Some Stories Are Too Beautiful",
          client: "Siddhi Narayan Group",
          category: "Architectural Story",
          platform: "Instagram Feed Creative",
          hookType: "Leading Golden Light-Trail",
          strategyNote:
            "Connects a lone photographer in the foreground directly up into an architectural pencil-line tower with a sweeping gold ribbon eye-path.",
          metricBadge: "Visual Eye-Track",
        },
        {
          src: "/images/Design Gallery/the-blind-spot.png",
          alt: "The Blind Spot social commentary illustration creative",
          title: "The Blind Spot — Editorial Art",
          client: "Vismora Studio Edition",
          category: "Editorial Illustration",
          platform: "Instagram Visual Essay",
          hookType: "Single-Frame Hand-Drawn Tension",
          strategyNote:
            "Uses stark monochrome scribble textures contrasted against selective tricolor ink to drive organic comment engagement and shares.",
          metricBadge: "High Shareability",
        },
        {
          src: "/images/Design Gallery/79-years-free-still-working-on-freedom.png",
          alt: "79 Years Free Still Working on Freedom torn typographic social piece",
          title: "79 Years — Editorial Poster",
          client: "Vismora Studio Edition",
          category: "Typographic Campaign",
          platform: "Social Feed & Print Series",
          hookType: "Torn Paper Collage + Micro-Type",
          strategyNote:
            "Peeling back textured tricolor newsprint typography reveals city depth underneath—creating a multi-second stop while viewers read micro-type lines.",
          metricBadge: "Dwell-Time Booster",
        },
        {
          src: "/images/Design Gallery/Option-02.jpg",
          alt: "Siddhi Narayan Group botanical masterplanned layout visual",
          title: "Masterplanned by Nature",
          client: "Siddhi Narayan Group",
          category: "Environment Campaign",
          platform: "LinkedIn & Instagram",
          hookType: "Architectural Plan Meets Dense Foliage",
          strategyNote:
            "Blends CAD architectural road geometry cleanly into overhead forest canopy imagery to highlight eco-conscious masterplanning without clichéd clip art.",
          metricBadge: "CAD + Nature Craft",
        },
      ],
    },
    packaging: {
      subtitle:
        "Switch between tactile box psychology, aluminum can condensation, and branded field apparel mockups.",
      psychologyLayers: [
        {
          id: "jp-psy-1",
          number: "01",
          principle: "High-Touch Unboxing Ceremonialism",
          cueTitle: "Matte Black Tactile Stock + Branded Seal Tape",
          highlightWord: "Premium perceived value",
          explanation:
            "Replacing brown corrugated cartons with obsidian matte-black rigid boxes edged in thin tricolor rules turns B2B wholesale food deliveries into a memorable luxury unboxing ritual.",
          mockup: {
            src: "/images/Design Gallery/Packaging.png",
            alt: "MQF matte black rigid gift box, tote bag and custom tape mockup",
            title: "MQF Rigid Unboxing & Carrier System",
            client: "Malta Quality Foods",
            category: "Structural Box",
          },
          specChip: "Matte Velvet Lamination · Spot UV Mark",
        },
        {
          id: "jp-psy-2",
          number: "02",
          principle: "Nostalgia + Local Pop Art Trigger",
          cueTitle: "Bold Character Humor Creates Cultural Kinship",
          highlightWord: "Zero-effort recall",
          explanation:
            "Gen-Z beverage aisles are full of serious electrolyte brands. Using cheeky local nicknames ('Santra Local') paired with expressive illustrated citrus personas triggers instant friend-group sharing.",
          mockup: {
            src: "/images/Design Gallery/juice-pop/Artboard 2.jpg",
            alt: "Juice Pop Santra Local 330ml wet aluminum can mockup with orange slice",
            title: "330ml Slim & Standard Beverage Can",
            client: "Juice Pop Co.",
            category: "Aluminum Can",
          },
          specChip: "330ml Aluminum Can · Pantone Spot Ink",
        },
        {
          id: "jp-psy-3",
          number: "03",
          principle: "Consistent Field Team Pride",
          cueTitle: "Subtle Piping Trim & Embroidered Twill Badges",
          highlightWord: "Walking billboard cohesion",
          explanation:
            "Mirroring brand tricolor trim delicately along polo collars and structured black cap embroidery transforms delivery drivers and expo reps into authoritative brand ambassadors.",
          mockup: {
            src: "/images/Design Gallery/T-shirt.png",
            alt: "MQF field uniform black polo shirt front and back application",
            title: "Enterprise Polo & Cap Merch Suite",
            client: "Malta Quality Foods",
            category: "Apparel & Merch",
          },
          specChip: "3D Puff Embroidery · Dyed Collar Trim",
        },
      ],
    },
    printing: {
      subtitle:
        "Inspect flagship storefront facades, vehicle fleet wraps, stationery print suites, and city hoardings.",
      materials: [
        {
          src: "/images/Design Gallery/Brand Store.png",
          alt: "Malta Quality Foods backlit 3D signage flagship storefront mockup at dusk",
          title: "Backlit Storefront Architectural Fascia",
          client: "Malta Quality Foods",
          category: "Exterior Signage",
          format: "Hoardings",
          dimensions: "24 ft × 6 ft Acrylic Channel Sign",
          finish: "Halo-Lit Brushed Aluminum & Gloss Panel",
          viewingDistance: "Street-Level Day & Night",
          notes:
            "Warm rear LED halo lighting lifts the leaf globe monogram cleanly off black aluminum cladding after sunset.",
        },
        {
          src: "/images/Design Gallery/Delivery Van.png",
          alt: "Malta Quality Foods branded refrigerated commercial Sprinter van vinyl livery wrap",
          title: "Refrigerated Sprinter Fleet Wrap",
          client: "Malta Quality Foods",
          category: "Fleet Banner",
          format: "Banners",
          dimensions: "Full Commercial Van Livery",
          finish: "3M Cast Air-Release Outdoor Vinyl",
          viewingDistance: "Highway & Urban Logistics",
          notes:
            "Fluid red-and-green horizon wave guides the viewer's eye straight forward into the oversized monochrome MQF mark on the cargo panel.",
        },
        {
          src: "/images/Design Gallery/Stationary.png",
          alt: "MQF Global corporate letterhead, embossed folder, black notebook and pen print suite",
          title: "Executive Stationery & Print Folder",
          client: "Malta Quality Foods",
          category: "Print Suite",
          format: "Posters",
          dimensions: "A4 Letterhead · 9×12 Folder · A5 Book",
          finish: "350 GSM Embossed Uncoated Cardstock",
          viewingDistance: "Boardroom & B2B Handshake",
          notes:
            "High-contrast monochrome pocket folders paired with crisp clean whitespace grids across every B2B client contract deliverable.",
        },
        {
          src: "/images/Design Gallery/Cap.png",
          alt: "MQF embroidered black cotton twill cap close-up mockup",
          title: "Field Kit — Structured Brand Cap",
          client: "Malta Quality Foods",
          category: "Apparel & Merch Print",
          format: "Banners",
          dimensions: "6-Panel Structured Twill",
          finish: "High-Density Satin & 3D Embroidery",
          viewingDistance: "Event & Delivery Touchpoint",
          notes:
            "Calibrated vector thread stitch counts so tiny continent contours inside the 'Q' globe remain razor-sharp on curved wool twill.",
        },
      ],
    },
  },
];
