"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";
import { InvestoXpertLogo } from "@/components/InvestoXpertLogo";
import { ContactModal } from "@/components/ContactModal";
import { buildPropertySearchUrl } from "@/lib/formatters";
import type { HeroSlide, ListingMode, PropertyCategory } from "@/types/property";

interface HeroSectionProps {
  slides: HeroSlide[];
  localities: string[];
}

const PROPERTY_TYPES: PropertyCategory[] = [
  "Residential",
  "Commercial",
  "Luxury Villa",
  "Penthouse",
  "Plots & Land",
];

const AI_QUICK_PROMPTS = [
  "Ready 4 BHK villa with pool in Gurugram",
  "High-yield commercial office in Noida Expressway",
  "Luxury sea-view penthouse in Bandra West",
];

export function HeroSection({ slides, localities }: HeroSectionProps) {
  const router = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mode, setMode] = useState<ListingMode>("buy");
  const [propertyType, setPropertyType] = useState<string>("Residential");
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const current = slides[activeSlide] ?? slides[0];

  // Auto-advance hero variations smoothly every 7s unless hovered or interacting
  useEffect(() => {
    if (isPaused || showSuggestions || contactOpen) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [isPaused, showSuggestions, contactOpen, slides.length]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredLocalities = localities.filter((loc) =>
    loc.toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    const targetUrl = buildPropertySearchUrl({
      mode,
      type: mode === "ai" ? "All" : propertyType,
      q: query,
    });
    router.push(targetUrl);
  };

  const selectSuggestion = (value: string) => {
    setQuery(value);
    setShowSuggestions(false);
  };

  const goToPrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <>
      <section
        className="relative isolate flex min-h-[680px] w-full flex-col justify-between overflow-hidden bg-[#060608] text-white sm:min-h-[720px] lg:min-h-[780px] xl:min-h-[820px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-label="InvestoXpert Hero Showcase"
      >
        {/* Background photography layers with smooth crossfade */}
        <div className="pointer-events-none absolute inset-0 -z-20">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === activeSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-[72%_25%] sm:object-[68%_22%] lg:object-right-top"
              />
            </div>
          ))}
        </div>

        {/* Exact Figma-faithful dark left-to-right & bottom cinematic gradient overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#050507] via-[#050507]/82 via-[42%] to-[#050507]/15 sm:via-[#050507]/72 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#050507] via-[#050507]/20 to-black/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#09090C] to-transparent"
        />

        {/* Minimal Top Header — matches every Figma variant: logo left + Contact Us white pill right */}
        <header className="relative z-20 mx-auto flex w-full max-w-[1360px] items-center justify-between px-5 pt-6 sm:px-8 sm:pt-7 lg:px-14 lg:pt-8">
          <InvestoXpertLogo variant="light" />

          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-[#111118] shadow-[0_6px_20px_rgba(0,0,0,0.22)] transition hover:scale-[1.02] hover:bg-neutral-100 active:scale-[0.99] sm:px-6 sm:py-2.5 sm:text-sm"
          >
            Contact Us
          </button>
        </header>

        {/* Main Hero Content & Search Widget */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-end px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-16 lg:px-14 lg:pb-14">
          <div className="max-w-[540px] lg:max-w-[610px]" key={current.id}>
            {/* Eyebrow */}
            <p className="animate-hero-fade text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 sm:text-[13px] lg:text-[15px]">
              {current.eyebrow}
            </p>

            {/* Headline — faithfully mirrors Figma Header v4, v1, v2, and Original */}
            {current.headlineStyle === "v4" ? (
              <h1
                className="animate-hero-fade mt-2.5 tracking-[-0.03em] text-white"
                style={{ animationDelay: "60ms" }}
              >
                <span className="block text-[46px] font-bold leading-[1.02] sm:text-[62px] lg:text-[74px]">
                  {current.headlineLead}
                </span>
                <span className="mt-1.5 block text-[22px] font-bold leading-[1.18] sm:text-[28px] lg:text-[34px]">
                  <span className="text-[#E61E5C]">{current.headlineAccent}</span>{" "}
                  {current.headlineTail}
                </span>
              </h1>
            ) : current.headlineStyle === "standard" ? (
              <h1
                className="animate-hero-fade mt-3 text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[54px] lg:text-[62px]"
                style={{ animationDelay: "60ms" }}
              >
                {current.headlineLead}{" "}
                <span className="text-[#E61E5C]">{current.headlineAccent}</span>{" "}
                <span className="block sm:inline">{current.headlineTail}</span>
              </h1>
            ) : (
              <h1
                className="animate-hero-fade mt-3 whitespace-pre-line text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[56px] lg:text-[64px]"
                style={{ animationDelay: "60ms" }}
              >
                {current.headlineLead}
              </h1>
            )}

            {/* Subtext */}
            <p
              className="animate-hero-fade mt-4 max-w-[490px] text-[14px] leading-[1.6] text-white/85 sm:text-[15.5px] lg:text-[16px]"
              style={{ animationDelay: "120ms" }}
            >
              {current.description}
            </p>
          </div>

          {/* Search Widget Row + Subtle Slide Switcher */}
          <div className="mt-9 flex flex-col gap-6 lg:mt-11 lg:flex-row lg:items-end lg:justify-between">
            <div ref={searchBoxRef} className="relative w-full max-w-[820px]">
              {/* Glassmorphic Mode Tabs attached flush to top-left of white card */}
              <div
                role="tablist"
                aria-label="Property search mode"
                className="inline-flex items-end overflow-hidden rounded-t-[10px] border border-b-0 border-white/15 backdrop-blur-md"
              >
                {current.defaultTabs.map((tab) => {
                  const isActive = mode === tab;
                  const label =
                    tab === "buy" ? "Buy" : tab === "rent" ? "Rent" : "AI";

                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setMode(tab);
                        setShowSuggestions(false);
                      }}
                      className={`inline-flex min-w-[82px] items-center justify-center gap-1.5 px-5 py-2.5 text-[13px] font-semibold transition-all sm:min-w-[104px] sm:px-7 sm:py-3 sm:text-[14px] ${
                        isActive
                          ? "bg-[#D9D9DC]/90 text-[#111118] shadow-inner"
                          : "bg-black/45 text-white/90 hover:bg-black/60 hover:text-white"
                      } ${tab !== "buy" ? "border-l border-white/15" : ""}`}
                    >
                      <span>{label}</span>
                      {tab === "ai" && (
                        <Sparkles
                          className={`h-3.5 w-3.5 ${
                            isActive ? "text-[#E61E5C]" : "text-white/90"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* White Search Card */}
              <form
                onSubmit={handleSearch}
                className="rounded-b-xl rounded-tr-xl bg-white p-3.5 shadow-[0_24px_65px_rgba(0,0,0,0.48)] sm:p-4 lg:px-6 lg:py-4"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-0">
                  {/* Type Select */}
                  {mode !== "ai" && (
                    <>
                      <div className="flex flex-col md:w-[190px] md:shrink-0 md:pr-5">
                        <label
                          htmlFor="hero-property-type"
                          className="text-[11px] font-medium text-[#7A7D8C] sm:text-[12px]"
                        >
                          Type
                        </label>
                        <div className="relative mt-0.5 flex items-center">
                          <select
                            id="hero-property-type"
                            value={propertyType}
                            onChange={(e) => setPropertyType(e.target.value)}
                            className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-[14px] font-semibold text-[#111118] outline-none sm:text-[15px]"
                          >
                            {PROPERTY_TYPES.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-[#111118]" />
                        </div>
                      </div>

                      <div className="hidden h-10 w-px bg-neutral-200 md:block" />
                    </>
                  )}

                  {/* Where Input */}
                  <div
                    className={`relative flex min-w-0 flex-1 flex-col ${
                      mode !== "ai" ? "md:px-5" : "md:pr-5"
                    }`}
                  >
                    <label
                      htmlFor="hero-where-input"
                      className="text-[11px] font-medium text-[#7A7D8C] sm:text-[12px]"
                    >
                      {mode === "ai" ? "Ask InvestoXpert AI" : "Where"}
                    </label>
                    <div className="mt-0.5 flex items-center gap-2">
                      {mode === "ai" ? (
                        <Sparkles className="h-4 w-4 shrink-0 text-[#E61E5C]" />
                      ) : (
                        <Search className="h-4 w-4 shrink-0 text-[#7A7D8C]" />
                      )}
                      <input
                        id="hero-where-input"
                        type="text"
                        value={query}
                        onFocus={() => setShowSuggestions(true)}
                        onChange={(e) => {
                          setQuery(e.target.value);
                          setShowSuggestions(true);
                        }}
                        placeholder={
                          mode === "ai"
                            ? "e.g. Ready 4 BHK villa with pool in Gurugram..."
                            : current.wherePlaceholder
                        }
                        autoComplete="off"
                        className="w-full min-w-0 bg-transparent text-[13.5px] font-medium text-[#111118] placeholder:text-[#8E91A0] outline-none sm:text-[14.5px]"
                      />
                    </div>
                  </div>

                  {/* Pink Primary CTA Button */}
                  <button
                    type="submit"
                    className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#E61E5C] px-7 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(230,30,92,0.34)] transition hover:bg-[#C9164E] active:scale-[0.99] sm:h-[52px] sm:px-8 sm:text-[14.5px]"
                  >
                    {mode === "ai" && <Sparkles className="h-4 w-4" />}
                    <span>{mode === "ai" ? "Find with AI" : "Browse Properties"}</span>
                  </button>
                </div>
              </form>

              {/* Smart Autocomplete Suggestions Dropdown */}
              {showSuggestions && (
                <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-neutral-200/80 bg-white p-2 text-[#111118] shadow-2xl">
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A7D8C]">
                    {mode === "ai" ? "Try an AI search prompt" : "Popular Corridors"}
                  </p>
                  <div className="space-y-0.5">
                    {(mode === "ai" ? AI_QUICK_PROMPTS : filteredLocalities.length > 0 ? filteredLocalities : localities).map(
                      (item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => selectSuggestion(item)}
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-[#111118] transition hover:bg-[#F7F7F9]"
                        >
                          {mode === "ai" ? (
                            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E61E5C]" />
                          ) : (
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E61E5C]" />
                          )}
                          <span className="truncate">{item}</span>
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Minimal, tasteful hero variant switcher matching the attached Figma variants */}
            <div className="flex items-center justify-between gap-3 lg:justify-end">
              <div className="flex items-center gap-1.5">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`View hero design ${slide.variantLabel}`}
                    title={slide.variantLabel}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeSlide
                        ? "w-7 bg-[#E61E5C]"
                        : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous hero banner"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white/85 backdrop-blur-sm transition hover:border-white/40 hover:bg-black/60 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next hero banner"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white/85 backdrop-blur-sm transition hover:border-white/40 hover:bg-black/60 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultInterest={propertyType}
      />
    </>
  );
}
