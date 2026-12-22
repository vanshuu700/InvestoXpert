"use client";

import { useState } from "react";
import { PhoneCall } from "lucide-react";
import { ContactModal } from "@/components/ContactModal";

interface PropertyInquiryButtonProps {
  label?: string;
  defaultInterest?: string;
  variant?: "primary" | "light";
}

export function PropertyInquiryButton({
  label = "Contact Us",
  defaultInterest = "Residential",
  variant = "primary",
}: PropertyInquiryButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          variant === "light"
            ? "rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-[#111118] shadow-sm transition hover:bg-neutral-100 sm:px-6 sm:py-2.5 sm:text-sm"
            : "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E61E5C] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#E61E5C]/25 transition hover:bg-[#C9164E]"
        }
      >
        {variant === "primary" && <PhoneCall className="h-4 w-4" />}
        {label}
      </button>
      <ContactModal
        open={open}
        onClose={() => setOpen(false)}
        defaultInterest={defaultInterest}
      />
    </>
  );
}
