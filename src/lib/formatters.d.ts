export function formatIndianPrice(
  amountInInr: number,
  mode?: "buy" | "rent"
): string;

export function calculateMonthlyEmi(
  principalInInr: number,
  annualRatePercent?: number,
  tenureYears?: number
): number;

export function buildPropertySearchUrl(params?: {
  mode?: string;
  type?: string;
  q?: string;
}): string;

export function formatArea(areaSqFt: number): string;
