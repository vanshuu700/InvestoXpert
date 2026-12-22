import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { formatArea, formatIndianPrice } from "@/lib/formatters";
import type { Property } from "@/types/property";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_45px_rgba(17,17,24,0.08)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        <Image
          src={property.image}
          alt={`${property.title} in ${property.locality}, ${property.city}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#111118] shadow-sm backdrop-blur-sm">
            {property.badge}
          </span>
          <span className="rounded-full bg-[#111118]/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {property.mode === "buy" ? "For Sale" : "For Rent"}
          </span>
        </div>

        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
          <p className="text-[20px] font-bold tracking-tight drop-shadow">
            {formatIndianPrice(property.priceInInr, property.mode)}
          </p>
          <span className="rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium backdrop-blur-sm">
            {property.yieldOrRoi}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E61E5C]">
              {property.type}
            </p>
            <h3 className="mt-1 text-[17px] font-bold tracking-tight text-[#111118] transition-colors group-hover:text-[#E61E5C]">
              {property.title}
            </h3>
          </div>
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[#111118] transition group-hover:bg-[#E61E5C] group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-[13px] text-[#5A5D6C]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7A7D8C]" />
          <span className="truncate">
            {property.locality}, {property.city}
          </span>
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-neutral-100 pt-4 text-[12.5px]">
          <div>
            <p className="text-[#7A7D8C]">Configuration</p>
            <p className="mt-0.5 font-semibold text-[#111118]">
              {property.configuration}
            </p>
          </div>
          <div>
            <p className="text-[#7A7D8C]">Carpet Area</p>
            <p className="mt-0.5 font-semibold text-[#111118]">
              {formatArea(property.areaSqFt)}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-[11.5px] text-[#5A5D6C]">
          <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            RERA Verified
          </span>
          <span className="truncate font-medium">{property.possession}</span>
        </div>
      </div>
    </Link>
  );
}
