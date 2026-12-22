import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InvestoXpert | India's #1 Real Estate Partner",
  description:
    "Discover RERA-verified residential, luxury villa, penthouse, and commercial properties across Gurugram, Mumbai, Noida, Bengaluru, and Pune with InvestoXpert.",
  keywords: [
    "InvestoXpert",
    "India real estate",
    "luxury apartments",
    "buy property India",
    "commercial real estate",
    "RERA verified homes",
  ],
  openGraph: {
    title: "InvestoXpert | India's #1 Real Estate Partner",
    description:
      "Trusted by 10,000+ property buyers. Verified properties, expert advisory, and seamless support from search to ownership.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white text-[#111118] antialiased selection:bg-[#E61E5C]/20 selection:text-[#111118]">
        {children}
      </body>
    </html>
  );
}
