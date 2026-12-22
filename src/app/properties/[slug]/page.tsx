import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  MapPin,
  Maximize2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { InvestoXpertLogo } from "@/components/InvestoXpertLogo";
import { PropertyInquiryButton } from "@/components/PropertyInquiryButton";
import { SiteFooter } from "@/components/SiteFooter";
import { getPropertyBySlug, PROPERTIES } from "@/lib/data";
import {
  calculateMonthlyEmi,
  formatArea,
  formatIndianPrice,
} from "@/lib/formatters";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) {
    return { title: "Property Not Found | InvestoXpert" };
  }
  return {
    title: `${property.title} — ${property.city} | InvestoXpert`,
    description: property.description,
  };
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const estimatedEmi =
    property.mode === "buy"
      ? calculateMonthlyEmi(property.priceInInr * 0.8, 8.5, 20)
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="bg-[#09090C] py-5 text-white">
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <InvestoXpertLogo variant="light" />
          <PropertyInquiryButton
            label="Contact Us"
            variant="light"
            defaultInterest={property.type}
          />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1360px] flex-1 px-5 py-8 sm:px-8 sm:py-12 lg:px-14">
        <Link
          href="/properties"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A5D6C] transition hover:text-[#111118]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all listings
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left main content */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-neutral-100">
              <Image
                src={property.image}
                alt={property.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#111118] shadow-sm">
                  {property.badge}
                </span>
                <span className="rounded-full bg-[#111118]/80 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  {property.mode === "buy" ? "For Sale" : "For Rent"}
                </span>
              </div>
            </div>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E61E5C]">
                {property.type} · {property.developer}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#111118] sm:text-4xl">
                {property.title}
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-[15px] text-[#5A5D6C]">
                <MapPin className="h-4 w-4 text-[#E61E5C]" />
                {property.locality}, {property.city}
              </p>

              <p className="mt-5 text-[15.5px] leading-relaxed text-[#383A47]">
                {property.description}
              </p>

              {/* Key specs */}
              <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-neutral-200 bg-[#FAFAFC] p-5 sm:grid-cols-4">
                <div>
                  <p className="flex items-center gap-1.5 text-xs text-[#7A7D8C]">
                    <Building2 className="h-3.5 w-3.5" />
                    Configuration
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#111118]">
                    {property.configuration}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-xs text-[#7A7D8C]">
                    <Maximize2 className="h-3.5 w-3.5" />
                    Carpet Area
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#111118]">
                    {formatArea(property.areaSqFt)}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-xs text-[#7A7D8C]">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Outlook
                  </p>
                  <p className="mt-1 text-sm font-bold text-emerald-700">
                    {property.yieldOrRoi}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-xs text-[#7A7D8C]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Possession
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#111118]">
                    {property.possession}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-8">
                <h2 className="text-xl font-bold text-[#111118]">Key Highlights</h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {property.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-xl border border-neutral-100 bg-white p-3.5 text-sm text-[#2C2E3A] shadow-xs"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E61E5C]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Amenities */}
              <div className="mt-8">
                <h2 className="text-xl font-bold text-[#111118]">Amenities</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {property.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full bg-[#F4F4F7] px-4 py-2 text-xs font-semibold text-[#111118]"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right sticky pricing/inquiry panel */}
          <aside className="lg:col-span-4">
            <div className="sticky top-8 rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_20px_50px_rgba(17,17,24,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A7D8C]">
                {property.mode === "buy" ? "Indicative Guide Price" : "Monthly Lease"}
              </p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-[#111118]">
                {formatIndianPrice(property.priceInInr, property.mode)}
              </p>

              {estimatedEmi && (
                <div className="mt-4 rounded-xl bg-[#FAFAFC] p-3.5 text-xs text-[#5A5D6C]">
                  <p>
                    Est. EMI (80% loan, 8.5%, 20 yrs):{" "}
                    <strong className="text-[#111118]">
                      {new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0,
                      }).format(estimatedEmi)}
                      /mo
                    </strong>
                  </p>
                </div>
              )}

              <div className="mt-5 space-y-2.5 border-y border-neutral-100 py-4 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#7A7D8C]">RERA ID</span>
                  <span className="font-mono font-semibold text-[#111118]">
                    {property.reraId}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#7A7D8C]">Developer</span>
                  <span className="font-semibold text-[#111118]">
                    {property.developer}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#7A7D8C]">Possession</span>
                  <span className="font-semibold text-[#111118]">
                    {property.possession}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <PropertyInquiryButton
                  label="Schedule Private Site Visit"
                  defaultInterest={property.type}
                />
                <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#5A5D6C]">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Verified direct developer allocation
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
