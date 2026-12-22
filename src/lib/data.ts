import type { CityInfo, HeroSlide, Property, Testimonial } from "@/types/property";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "header-v4",
    variantLabel: "v4 · Family",
    image: "/images/hero-family-sofa.jpg",
    imageAlt:
      "Multi-generational Indian family smiling together on a blue sofa in a modern living room",
    eyebrow: "TRUSTED BY 10,000+ PROPERTY BUYERS",
    headlineStyle: "v4",
    headlineLead: "India’s",
    headlineAccent: "#1",
    headlineTail: "Real Estate Partner",
    description:
      "We don’t just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across India.",
    defaultTabs: ["buy", "rent", "ai"],
    wherePlaceholder: "Search by locality, project, builder, PIN code, or ask AI...",
  },
  {
    id: "header-v1",
    variantLabel: "v1 · Festive",
    image: "/images/hero-couple-keys.jpg",
    imageAlt:
      "Smiling Indian couple holding brass house keys and a festive diya thali surrounded by marigold garlands",
    eyebrow: "TRUSTED BY 10,000+ PROPERTY BUYERS",
    headlineStyle: "standard",
    headlineLead: "India’s",
    headlineAccent: "#1",
    headlineTail: "Real Estate Partner",
    description:
      "We don’t just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, we have the expertise to help you invest with confidence, across India.",
    defaultTabs: ["buy", "rent", "ai"],
    wherePlaceholder: "Search locality/landmark",
  },
  {
    id: "header-v2",
    variantLabel: "v2 · Living",
    image: "/images/hero-family-kids.jpg",
    imageAlt:
      "Young Indian family with two smiling children sitting happily in a cozy modern living room",
    eyebrow: "TRUSTED BY 10,000+ PROPERTY BUYERS",
    headlineStyle: "standard",
    headlineLead: "India’s",
    headlineAccent: "#1",
    headlineTail: "Real Estate Partner",
    description:
      "We don’t just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, we have the expertise to help you invest with confidence, across India.",
    defaultTabs: ["buy", "rent", "ai"],
    wherePlaceholder: "Search locality/landmark",
  },
  {
    id: "header-classic",
    variantLabel: "Original",
    image: "/images/hero-couple-keys.jpg",
    imageAlt:
      "Happy Indian homeowners celebrating with house keys and glowing festive diya",
    eyebrow: "TRUSTED BY 10,000+ HAPPY PROPERTY BUYERS",
    headlineStyle: "simple",
    headlineLead: "Find Your\nPerfect Property",
    description:
      "Verified properties, expert advice, and seamless support from search to ownership.",
    defaultTabs: ["buy", "rent", "ai"],
    wherePlaceholder: "Search property, builder, locality, or ask AI...",
  },
];

export const PROPERTIES: Property[] = [
  {
    id: "prop-01",
    slug: "aurelia-private-villa-golf-course-ext",
    title: "The Aurelia Private Villa",
    developer: "M3M Signature Collection",
    locality: "Golf Course Extension Road",
    city: "Gurugram",
    mode: "buy",
    type: "Luxury Villa",
    priceInInr: 78500000,
    areaSqFt: 4850,
    configuration: "5 BHK Villa + Pool",
    possession: "Ready to Move",
    reraId: "RC/REP/HARERA/GGM/714",
    image: "/images/prop-luxury-villa.jpg",
    badge: "Exclusive Mandate",
    featured: true,
    description:
      "An architectural limestone estate crafted for privacy and light, featuring a private temperature-controlled lap pool, double-height living pavilion, landscaped courtyard, and curated concierge services off Golf Course Extension Road.",
    highlights: [
      "Private 32 ft turquoise swimming pool & deck",
      "Double-height glass living lounge with Italian marble",
      "Dedicated home elevator & 4 covered EV bays",
      "Gated low-density enclave of 48 residences",
    ],
    amenities: [
      "Private Pool",
      "Smart Home Automation",
      "Clubhouse",
      "24×7 Security",
      "EV Charging",
      "Landscaped Lawn",
    ],
    yieldOrRoi: "18% Est. 3Y Appreciation",
  },
  {
    id: "prop-02",
    slug: "verve-sky-penthouse-bandra-west",
    title: "Verve Sky Penthouse",
    developer: "Oberoi & Partners",
    locality: "Bandra West",
    city: "Mumbai",
    mode: "buy",
    type: "Penthouse",
    priceInInr: 124000000,
    areaSqFt: 3620,
    configuration: "4 BHK Duplex Penthouse",
    possession: "Possession Dec 2026",
    reraId: "P51800049218",
    image: "/images/prop-interior-penthouse.jpg",
    badge: "RERA Verified",
    featured: true,
    description:
      "Sunlit duplex residence perched above Bandra West with panoramic dusk skyline views, walnut fluted architectural paneling, bespoke designer lighting, and wraparound sky decks.",
    highlights: [
      "270° unobstructed Mumbai skyline & sea glimpse",
      "Double-height living room with acoustic glazing",
      "Bespoke walnut & Italian travertine finishes",
      "Private lift lobby with biometric access",
    ],
    amenities: [
      "Sky Deck",
      "Private Elevator",
      "Infinity Pool",
      "Concierge",
      "Fitness Studio",
      "Valet Parking",
    ],
    yieldOrRoi: "21% Est. 3Y Appreciation",
  },
  {
    id: "prop-03",
    slug: "apex-one-commercial-noida-expressway",
    title: "Apex One Business Plaza",
    developer: "Bhutani & Axis Commercial",
    locality: "Sector 142, Noida Expressway",
    city: "Noida",
    mode: "buy",
    type: "Commercial",
    priceInInr: 18500000,
    areaSqFt: 1280,
    configuration: "Grade-A Office Suite",
    possession: "Ready to Move",
    reraId: "UPRERAPRJ682910",
    image: "/images/prop-commercial-plaza.jpg",
    badge: "High Yield · 8.4%",
    featured: true,
    description:
      "IGBC Platinum-rated Grade-A commercial glass tower directly linked to the Noida Expressway metro corridor, ideal for institutional investors seeking assured rental returns and capital growth.",
    highlights: [
      "Direct frontage on Noida–Greater Noida Expressway",
      "Pre-leased option with 8.4% annual gross yield",
      "High-street retail podium & executive lounges",
      "100% power backup & multi-tier basement parking",
    ],
    amenities: [
      "Metro Access",
      "Food Court",
      "Conference Suites",
      "High-Speed Lifts",
      "LEED Platinum",
      "24×7 CCTV",
    ],
    yieldOrRoi: "8.4% Rental Yield",
  },
  {
    id: "prop-04",
    slug: "solitaire-sky-residences-whitefield",
    title: "Solitaire Sky Residences",
    developer: "Prestige Group",
    locality: "Whitefield",
    city: "Bengaluru",
    mode: "buy",
    type: "Residential",
    priceInInr: 29500000,
    areaSqFt: 2450,
    configuration: "3.5 BHK Luxury Apartment",
    possession: "Possession Jun 2027",
    reraId: "PRM/KA/RERA/1251/446",
    image: "/images/prop-interior-penthouse.jpg",
    badge: "Zero Brokerage",
    featured: true,
    description:
      "Thoughtfully planned corner apartments inside an 18-acre landscaped township near Bengaluru's IT corridor, offering cross-ventilated living rooms, sky lounges, and effortless Purple Line metro connectivity.",
    highlights: [
      "80% open landscaped greens & jogging loops",
      "10 minutes from ITPL & Purple Line Metro",
      "Corner unit with 3-side natural daylight",
      "Dedicated study nook & utility balcony",
    ],
    amenities: [
      "Swimming Pool",
      "Badminton Court",
      "Co-working Lounge",
      "Kids Play Zone",
      "Organic Garden",
      "Clubhouse",
    ],
    yieldOrRoi: "16% Est. 3Y Appreciation",
  },
  {
    id: "prop-05",
    slug: "palm-courtyard-villa-baner-pune",
    title: "Palm Courtyard Residence",
    developer: "Lodha Bespoke",
    locality: "Baner Hills",
    city: "Pune",
    mode: "rent",
    type: "Luxury Villa",
    priceInInr: 185000,
    areaSqFt: 3200,
    configuration: "4 BHK Furnished Villa",
    possession: "Immediate",
    reraId: "P52100038411",
    image: "/images/prop-luxury-villa.jpg",
    badge: "Managed Lease",
    featured: true,
    description:
      "Serene hillside villa tailored for senior executives and expat families relocating to Pune, offering designer interiors, private garden seating, and seamless access to Hinjewadi & Balewadi High Street.",
    highlights: [
      "Fully furnished with European modular kitchen",
      "Private lawn patio overlooking Baner greens",
      "Dedicated home office suite with fiber broadband",
      "Pet-friendly gated villa community",
    ],
    amenities: [
      "Private Lawn",
      "Modular Kitchen",
      "Power Backup",
      "Security",
      "Clubhouse",
      "Visitor Parking",
    ],
    yieldOrRoi: "Corporate Lease Ready",
  },
  {
    id: "prop-06",
    slug: "skyline-executive-suite-cyber-city",
    title: "Horizon Executive Office",
    developer: "DLF Commercial",
    locality: "DLF Cyber City",
    city: "Gurugram",
    mode: "rent",
    type: "Commercial",
    priceInInr: 240000,
    areaSqFt: 2100,
    configuration: "Plug & Play Office",
    possession: "Immediate",
    reraId: "RC/REP/HARERA/GGM/502",
    image: "/images/prop-commercial-plaza.jpg",
    badge: "Prime Location",
    featured: true,
    description:
      "Move-in-ready executive floorplate with glass conference cabins, acoustic phone pods, and direct walkability to Rapid Metro and fine dining plazas at DLF Cyber City.",
    highlights: [
      "24 workstations + 2 executive cabins + boardroom",
      "2-minute walk to Rapid Metro station",
      "Dedicated reception lounge & pantry",
      "Flexible 3 to 5 year lease terms",
    ],
    amenities: [
      "Rapid Metro",
      "Boardroom",
      "Central AC",
      "Cafeteria",
      "Access Control",
      "Backup Power",
    ],
    yieldOrRoi: "Grade-A Corporate Hub",
  },
];

export const TOP_CITIES: CityInfo[] = [
  {
    name: "Gurugram",
    state: "Delhi NCR",
    projectCount: 142,
    avgPriceSqFt: "₹18,500",
    hotCorridor: "Golf Course Ext. & Dwarka Exp.",
    image: "/images/prop-luxury-villa.jpg",
  },
  {
    name: "Mumbai",
    state: "Maharashtra",
    projectCount: 118,
    avgPriceSqFt: "₹36,200",
    hotCorridor: "Bandra, Worli & Lower Parel",
    image: "/images/prop-interior-penthouse.jpg",
  },
  {
    name: "Noida",
    state: "Delhi NCR",
    projectCount: 164,
    avgPriceSqFt: "₹12,400",
    hotCorridor: "Sector 150 & Expressway",
    image: "/images/prop-commercial-plaza.jpg",
  },
  {
    name: "Bengaluru",
    state: "Karnataka",
    projectCount: 129,
    avgPriceSqFt: "₹14,100",
    hotCorridor: "Whitefield & Sarjapur Road",
    image: "/images/prop-interior-penthouse.jpg",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rohan & Meera Kulkarni",
    role: "Technology Directors",
    city: "Gurugram",
    propertyPurchased: "4 BHK Luxury Residence, Golf Course Ext.",
    quote:
      "InvestoXpert turned what usually takes six exhausting months into two focused weekends. Every project they shortlisted was RERA-verified with crystal-clear price comparisons.",
  },
  {
    id: "t2",
    name: "Vikramaditya Nair",
    role: "Founder, FinEdge Labs",
    city: "Noida",
    propertyPurchased: "Grade-A Pre-leased Office Suite",
    quote:
      "Their advisory team didn’t just sell floor space — they modeled rental yields, exit horizons, and developer delivery track records before we signed anything.",
  },
  {
    id: "t3",
    name: "Ananya Deshmukh",
    role: "Architect & Homebuyer",
    city: "Mumbai",
    propertyPurchased: "3.5 BHK Sea-View Home, Bandra",
    quote:
      "From site visits to home loan structuring and registration paperwork, our advisor stayed with us at every milestone — genuinely felt like having an expert partner on our side.",
  },
];

export const POPULAR_LOCALITIES = [
  "Golf Course Extension Road, Gurugram",
  "Bandra West, Mumbai",
  "Sector 142, Noida Expressway",
  "Whitefield, Bengaluru",
  "Baner Hills, Pune",
  "DLF Cyber City, Gurugram",
];

/**
 * Simulated async server-side data fetch (Server Component / SSR safe).
 * In production, replace with a database query or authenticated backend API call.
 */
export async function getFeaturedProperties(): Promise<Property[]> {
  return PROPERTIES.filter((property) => property.featured);
}

export async function searchProperties(filters: {
  mode?: string;
  type?: string;
  q?: string;
}): Promise<Property[]> {
  const mode = (filters.mode ?? "").toLowerCase();
  const type = filters.type ?? "";
  const query = (filters.q ?? "").trim().toLowerCase();

  return PROPERTIES.filter((item) => {
    if (mode === "buy" || mode === "rent") {
      if (item.mode !== mode) return false;
    }

    if (type && type !== "All" && type !== "all") {
      if (item.type.toLowerCase() !== type.toLowerCase()) return false;
    }

    if (query) {
      const haystack = [
        item.title,
        item.developer,
        item.locality,
        item.city,
        item.type,
        item.configuration,
        item.description,
      ]
        .join(" ")
        .toLowerCase();

      // For AI natural language prompts, match any meaningful keyword token.
      if (mode === "ai") {
        const tokens = query
          .split(/\s+/)
          .filter((token) => token.length > 2 && !["near", "with", "under", "want", "find", "for", "and", "the"].includes(token));
        if (tokens.length > 0) {
          return tokens.some((token) => haystack.includes(token));
        }
      }

      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  return PROPERTIES.find((item) => item.slug === slug) ?? null;
}
