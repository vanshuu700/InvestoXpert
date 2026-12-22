import Link from "next/link";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { InvestoXpertLogo } from "@/components/InvestoXpertLogo";
import { SsrLiveBadge } from "@/components/SsrLiveBadge";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#09090C] text-white">
      <div className="mx-auto w-full max-w-[1360px] px-5 py-14 sm:px-8 lg:px-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <InvestoXpertLogo variant="light" />
            <p className="max-w-xs text-[13.5px] leading-relaxed text-white/65">
              India’s trusted real estate advisory platform helping families and investors
              discover verified homes and high-yield commercial assets nationwide.
            </p>
            <Suspense
              fallback={
                <div className="inline-flex h-7 w-48 items-center rounded-full bg-white/5 px-3 text-[11px] text-white/40">
                  Loading server status…
                </div>
              }
            >
              <SsrLiveBadge />
            </Suspense>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
              Explore Cities
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
              {["Gurugram", "Noida", "Mumbai", "Bengaluru", "Pune"].map((city) => (
                <li key={city}>
                  <Link
                    href={`/properties?q=${encodeURIComponent(city)}`}
                    className="transition hover:text-[#E61E5C]"
                  >
                    Properties in {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
              Property Types
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
              {[
                { label: "Buy Residential", href: "/properties?mode=buy&type=Residential" },
                { label: "Luxury Villas", href: "/properties?type=Luxury+Villa" },
                { label: "Sky Penthouses", href: "/properties?type=Penthouse" },
                { label: "Commercial Offices", href: "/properties?type=Commercial" },
                { label: "Managed Rentals", href: "/properties?mode=rent" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition hover:text-[#E61E5C]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-[13.5px] text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E61E5C]" />
                <span>Sector 142, Noida Expressway & Golf Course Rd, Gurugram</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E61E5C]" />
                <span>+91 98100 00000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E61E5C]" />
                <span>advisory@investoxpert.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[12px] text-white/50 sm:flex-row sm:items-center">
          <p>© 2026 InvestoXpert. Demo assignment build showcasing Next.js App Router & SSR.</p>
          <p>Next.js 16 • TypeScript • JavaScript • Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
