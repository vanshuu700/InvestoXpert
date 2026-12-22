"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, PhoneCall, ShieldCheck, X } from "lucide-react";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  defaultInterest?: string;
}

export function ContactModal({
  open,
  onClose,
  defaultInterest = "Residential",
}: ContactModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Gurugram");
  const [interestOverride, setInterestOverride] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const interest = interestOverride ?? defaultInterest;

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setEmail("");
    setInterestOverride(null);
    setMessage("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="animate-modal-pop relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0B0B10] px-6 py-5 text-white sm:px-7">
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close contact dialog"
            className="absolute right-4 top-4 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E61E5C]">
            InvestoXpert Private Advisory
          </p>
          <h2
            id="contact-modal-title"
            className="mt-1.5 text-2xl font-bold tracking-tight"
          >
            Speak with a Property Expert
          </h2>
          <p className="mt-1 text-sm text-white/70">
            Get a curated shortlist of RERA-verified homes & commercial assets within 24 hours.
          </p>
        </div>

        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#111118]">
                Thank you, {name || "Investor"}!
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5D6C]">
                Your inquiry for <span className="font-semibold text-[#111118]">{interest}</span>{" "}
                properties in <span className="font-semibold text-[#111118]">{city}</span> has been
                received. A senior advisor will reach out shortly.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 w-full rounded-lg bg-[#E61E5C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C9164E]"
              >
                Back to Homepage
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#111118]">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-[#111118] outline-none transition focus:border-[#E61E5C] focus:ring-2 focus:ring-[#E61E5C]/15"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#111118]">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-[#111118] outline-none transition focus:border-[#E61E5C] focus:ring-2 focus:ring-[#E61E5C]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#111118]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-[#111118] outline-none transition focus:border-[#E61E5C] focus:ring-2 focus:ring-[#E61E5C]/15"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#111118]">
                    Preferred City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-[#111118] outline-none transition focus:border-[#E61E5C] focus:ring-2 focus:ring-[#E61E5C]/15"
                  >
                    <option>Gurugram</option>
                    <option>Noida</option>
                    <option>Mumbai</option>
                    <option>Bengaluru</option>
                    <option>Pune</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#111118]">
                  Property Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Residential", "Luxury Villa", "Penthouse", "Commercial"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setInterestOverride(opt)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        interest === opt
                          ? "bg-[#111118] text-white"
                          : "bg-neutral-100 text-[#5A5D6C] hover:bg-neutral-200"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#111118]">
                  Requirements (Optional)
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Budget range, preferred timeline, or specific project..."
                  className="w-full resize-none rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-[#111118] outline-none transition focus:border-[#E61E5C] focus:ring-2 focus:ring-[#E61E5C]/15"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E61E5C] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#E61E5C]/25 transition hover:bg-[#C9164E]"
              >
                <PhoneCall className="h-4 w-4" />
                Request Callback
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#5A5D6C]">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Zero spam guarantee · RERA-registered advisory channel
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
