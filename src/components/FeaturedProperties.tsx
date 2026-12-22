"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import type { Property } from "@/types/property";

interface FeaturedPropertiesProps {
  initialProperties: Property[];
}

const FILTERS = ["All", "Buy", "Rent", "Luxury Villa", "Commercial"] as const;
type FilterOption = (typeof FILTERS)[number];

export function FeaturedProperties({
  initialProperties,
}: FeaturedPropertiesProps) {
  const [selected, setSelected] = useState<FilterOption>("All");

  const visibleProperties = initialProperties.filter((item) => {
    if (selected === "All") return true;
    if (selected === "Buy") return item.mode === "buy";
    if (selected === "Rent") return item.mode === "rent";
    return item.type === selected;
  });

  return (
    <section
      id="featured"
      className="mx-auto w-full max-w-[1360px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:py-24"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E61E5C]">
            Handpicked Portfolio
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111118] sm:text-4xl">
            Curated Properties Across India
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A5D6C]">
            Every residence and Grade-A office suite below is pre-vetted for legal clarity,
            builder track record, and long-term appreciation potential.
          </p>
        </div>

        <Link
          href="/properties"
          className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#111118] transition hover:text-[#E61E5C] md:self-auto"
        >
          View all listings
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {FILTERS.map((filter) => {
          const active = selected === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setSelected(filter)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                active
                  ? "bg-[#111118] text-white shadow-sm"
                  : "bg-[#F4F4F7] text-[#5A5D6C] hover:bg-neutral-200 hover:text-[#111118]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Responsive Cards Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
