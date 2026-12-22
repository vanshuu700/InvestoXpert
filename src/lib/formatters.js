/**
 * Plain JavaScript utility module for InvestoXpert formatting & calculations.
 * Paired with formatters.d.ts for strict TypeScript interoperability.
 */

/**
 * Format an INR amount using Indian numbering notation (Crores / Lakhs).
 * @param {number} amountInInr
 * @param {"buy" | "rent"} mode
 * @returns {string}
 */
export function formatIndianPrice(amountInInr, mode = "buy") {
  if (!Number.isFinite(amountInInr) || amountInInr <= 0) {
    return "Price on Request";
  }

  if (mode === "rent") {
    if (amountInInr >= 100000) {
      return `₹${(amountInInr / 100000).toFixed(2).replace(/\.00$/, "")} L/mo`;
    }
    return `₹${Math.round(amountInInr / 1000)}K/mo`;
  }

  if (amountInInr >= 10000000) {
    return `₹${(amountInInr / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
  }

  if (amountInInr >= 100000) {
    return `₹${(amountInInr / 100000).toFixed(2).replace(/\.00$/, "")} L`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amountInInr);
}

/**
 * Estimate monthly home loan EMI in INR.
 * @param {number} principalInInr
 * @param {number} annualRatePercent
 * @param {number} tenureYears
 * @returns {number}
 */
export function calculateMonthlyEmi(
  principalInInr,
  annualRatePercent = 8.5,
  tenureYears = 20
) {
  const monthlyRate = annualRatePercent / 12 / 100;
  const months = tenureYears * 12;

  if (monthlyRate === 0 || months <= 0) {
    return Math.round(principalInInr / Math.max(months, 1));
  }

  const factor = Math.pow(1 + monthlyRate, months);
  return Math.round((principalInInr * monthlyRate * factor) / (factor - 1));
}

/**
 * Build a clean URL query string for the SSR /properties search page.
 * @param {{ mode?: string, type?: string, q?: string }} params
 * @returns {string}
 */
export function buildPropertySearchUrl(params = {}) {
  const search = new URLSearchParams();
  if (params.mode) search.set("mode", params.mode);
  if (params.type && params.type !== "All") search.set("type", params.type);
  if (params.q && params.q.trim()) search.set("q", params.q.trim());
  const query = search.toString();
  return query ? `/properties?${query}` : "/properties";
}

/**
 * Format an area value in Indian comma style with sq. ft. suffix.
 * @param {number} areaSqFt
 * @returns {string}
 */
export function formatArea(areaSqFt) {
  return `${new Intl.NumberFormat("en-IN").format(areaSqFt)} sq. ft.`;
}
