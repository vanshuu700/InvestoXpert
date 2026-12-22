"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { ContactModal } from "@/components/ContactModal";

export function CtaBanner() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="mx-auto w-full max-w-[1360px] px-5 pb-20 sm:px-8 lg:px-14">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B0B10] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#E61E5C]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#E61E5C]">
                End-to-End Real Estate Advisory
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to invest with complete clarity?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                Talk directly with a dedicated InvestoXpert advisor for personalized project
                comparisons, site visits, home loan structuring, and post-purchase support.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E61E5C] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#E61E5C]/30 transition hover:bg-[#C9164E]"
              >
                <PhoneCall className="h-4 w-4" />
                Contact Us
              </button>
              <Link
                href="/properties"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore All Listings
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
