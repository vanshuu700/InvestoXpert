import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Handshake,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteFooter } from "@/components/SiteFooter";
import {
  getFeaturedProperties,
  HERO_SLIDES,
  POPULAR_LOCALITIES,
  TESTIMONIALS,
  TOP_CITIES,
} from "@/lib/data";

const TRUST_STATS = [
  { value: "10,000+", label: "Happy Property Buyers" },
  { value: "₹15,000 Cr+", label: "Real Estate Value Sold" },
  { value: "300+", label: "RERA-Verified Projects" },
  { value: "15+ Yrs", label: "Advisory Excellence" },
];

const WHY_PILLARS = [
  {
    icon: ShieldCheck,
    title: "RERA Verified Inventory",
    description:
      "Every shortlisted home and commercial floorplate undergoes legal title, builder delivery, and RERA compliance checks.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Matchmaking",
    description:
      "Combine natural-language preferences with micro-market price trends to shortlist high-conviction opportunities faster.",
  },
  {
    icon: Building2,
    title: "Direct Developer Mandates",
    description:
      "Access preferred inventory, launch pricing, and zero-brokerage primary allocations across India’s top developers.",
  },
  {
    icon: Handshake,
    title: "Beyond-the-Purchase Support",
    description:
      "From site visits and home loan structuring to documentation, possession inspection, and resale or leasing advisory.",
  },
];

export default async function HomePage() {
  // Server-Side Data Fetching in Next.js App Router Server Component
  const featuredProperties = await getFeaturedProperties();

  return (
    <div className="min-h-screen bg-white text-[#111118]">
      <main>
        {/* Pixel-accurate Figma Hero Showcase (Header v4, v1, v2, Original) */}
        <HeroSection slides={HERO_SLIDES} localities={POPULAR_LOCALITIES} />

        {/* Trust Metrics Bar */}
        <section
          aria-label="InvestoXpert key milestones"
          className="border-b border-white/10 bg-[#09090C] text-white"
        >
          <div className="mx-auto grid w-full max-w-[1360px] grid-cols-2 gap-6 px-5 py-9 sm:px-8 md:grid-cols-4 md:gap-8 lg:px-14 lg:py-11">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[34px]">
                  {stat.value}
                </p>
                <p className="text-[12.5px] font-medium text-white/60 sm:text-[13.5px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Server-Fetched Featured Properties with Client Filter Tabs */}
        <FeaturedProperties initialProperties={featuredProperties} />

        {/* Explore Top Cities */}
        <section className="bg-[#F7F7F9] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-14">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E61E5C]">
                  Pan-India Presence
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111118] sm:text-4xl">
                  Explore High-Growth Cities
                </h2>
              </div>
              <p className="max-w-md text-[14.5px] text-[#5A5D6C]">
                Dive into real-time micro-market insights and verified new launches across
                India’s most resilient real estate corridors.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TOP_CITIES.map((city) => (
                <Link
                  key={city.name}
                  href={`/properties?q=${encodeURIComponent(city.name)}`}
                  className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#111118] shadow-sm"
                >
                  <Image
                    src={city.image}
                    alt={`${city.name} luxury real estate`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition group-hover:bg-[#E61E5C]">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                      {city.state}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight">{city.name}</h3>
                    <p className="mt-1 text-[12.5px] text-white/80">{city.hotCorridor}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3 text-[12px]">
                      <span>{city.projectCount} Projects</span>
                      <span className="font-semibold text-white">
                        Avg {city.avgPriceSqFt}/sq.ft.
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why InvestoXpert */}
        <section className="mx-auto w-full max-w-[1360px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E61E5C]">
              Why Choose InvestoXpert
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111118] sm:text-4xl">
              From identifying opportunities to supporting you beyond possession
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-neutral-200/80 bg-white p-6 transition hover:border-neutral-300 hover:shadow-[0_14px_35px_rgba(17,17,24,0.06)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E61E5C]/10 text-[#E61E5C]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-[17px] font-bold tracking-tight text-[#111118]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5A5D6C]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-neutral-100 bg-[#FAFAFC] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-14">
            <div className="text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E61E5C]">
                Homeowner Stories
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111118] sm:text-4xl">
                Trusted by Families & Investors
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200/75 bg-white p-7 shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#F59E0B]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-[#2C2E3A]">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-6 border-t border-neutral-100 pt-4">
                    <p className="text-[15px] font-bold text-[#111118]">{item.name}</p>
                    <p className="text-[12.5px] text-[#5A5D6C]">
                      {item.role} · {item.city}
                    </p>
                    <p className="mt-1 text-[11.5px] font-semibold text-[#E61E5C]">
                      {item.propertyPurchased}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="bg-[#FAFAFC] pt-4">
          <CtaBanner />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
