import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, Search, Server, Sparkles } from "lucide-react";
import { InvestoXpertLogo } from "@/components/InvestoXpertLogo";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyInquiryButton } from "@/components/PropertyInquiryButton";
import { SiteFooter } from "@/components/SiteFooter";
import { searchProperties } from "@/lib/data";

interface PropertiesPageProps {
  searchParams: Promise<{
    mode?: string;
    type?: string;
    q?: string;
  }>;
}

async function SearchResultsContent({ searchParams }: PropertiesPageProps) {
  const params = await searchParams;
  const mode = (params.mode ?? "all").toLowerCase();
  const type = params.type ?? "All";
  const q = params.q ?? "";

  const results = await searchProperties({
    mode: mode === "all" ? undefined : mode,
    type,
    q,
  });

  const activeFilters = [
    mode !== "all" ? `Mode: ${mode.toUpperCase()}` : null,
    type && type !== "All" ? `Type: ${type}` : null,
    q ? `Query: "${q}"` : null,
  ].filter(Boolean) as string[];

  return (
    <div className="mx-auto w-full max-w-[1360px] px-5 py-10 sm:px-8 sm:py-14 lg:px-14">
      <div className="flex flex-col gap-6 border-b border-neutral-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A5D6C] transition hover:text-[#111118]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to homepage
          </Link>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#111118] sm:text-4xl">
            {mode === "ai" ? (
              <span className="inline-flex items-center gap-2.5">
                <Sparkles className="h-7 w-7 text-[#E61E5C]" />
                AI-Matched Properties
              </span>
            ) : (
              "Verified Property Listings"
            )}
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#5A5D6C]">
            <span>
              Showing <strong className="text-[#111118]">{results.length}</strong>{" "}
              {results.length === 1 ? "property" : "properties"}
            </span>
            <span className="text-neutral-300">•</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
              <Server className="h-3 w-3" />
              Filtered on server via App Router SSR
            </span>
          </p>

          {activeFilters.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {activeFilters.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-[#F4F4F7] px-3 py-1 text-xs font-semibold text-[#111118]"
                >
                  {chip}
                </span>
              ))}
              <Link
                href="/properties"
                className="text-xs font-semibold text-[#E61E5C] hover:underline"
              >
                Reset filters
              </Link>
            </div>
          )}
        </div>

        {/* Quick Mode Switcher */}
        <div className="flex flex-wrap gap-2">
          {[
            { label: "All", href: "/properties" },
            { label: "Buy", href: "/properties?mode=buy" },
            { label: "Rent", href: "/properties?mode=rent" },
            { label: "Luxury Villa", href: "/properties?type=Luxury+Villa" },
            { label: "Commercial", href: "/properties?type=Commercial" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-[#111118] transition hover:border-[#111118] hover:bg-[#111118] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {results.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="mx-auto my-16 max-w-md rounded-2xl border border-dashed border-neutral-300 bg-[#FAFAFC] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200/70 text-[#5A5D6C]">
            <Search className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#111118]">
            No exact listings matched
          </h2>
          <p className="mt-2 text-sm text-[#5A5D6C]">
            Try clearing one of your filters or browse our entire verified collection across
            India.
          </p>
          <Link
            href="/properties"
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#E61E5C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C9164E]"
          >
            Show All Properties
          </Link>
        </div>
      )}
    </div>
  );
}

export default function PropertiesPage(props: PropertiesPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="bg-[#09090C] py-5 text-white">
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <InvestoXpertLogo variant="light" />
          <PropertyInquiryButton label="Contact Us" variant="light" />
        </div>
      </header>

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto w-full max-w-[1360px] px-5 py-16 sm:px-8 lg:px-14">
              <div className="h-10 w-64 animate-pulse rounded-lg bg-neutral-200" />
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-[380px] animate-pulse rounded-2xl bg-neutral-100"
                  />
                ))}
              </div>
            </div>
          }
        >
          <SearchResultsContent searchParams={props.searchParams} />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}
