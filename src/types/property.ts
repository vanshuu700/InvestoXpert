export type ListingMode = "buy" | "rent" | "ai";

export type PropertyCategory =
  | "Residential"
  | "Commercial"
  | "Luxury Villa"
  | "Penthouse"
  | "Plots & Land";

export interface Property {
  id: string;
  slug: string;
  title: string;
  developer: string;
  locality: string;
  city: string;
  mode: "buy" | "rent";
  type: PropertyCategory;
  priceInInr: number;
  priceDisplay?: string;
  areaSqFt: number;
  configuration: string;
  possession: string;
  reraId: string;
  image: string;
  badge: string;
  featured: boolean;
  description: string;
  highlights: string[];
  amenities: string[];
  yieldOrRoi: string;
}

export interface CityInfo {
  name: string;
  state: string;
  projectCount: number;
  avgPriceSqFt: string;
  hotCorridor: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  propertyPurchased: string;
}

export interface HeroSlide {
  id: string;
  variantLabel: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  headlineStyle: "v4" | "standard" | "simple";
  headlineLead: string;
  headlineAccent?: string;
  headlineTail?: string;
  description: string;
  defaultTabs: ListingMode[];
  wherePlaceholder: string;
}
