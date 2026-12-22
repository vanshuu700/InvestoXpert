import { connection } from "next/server";
import { Server } from "lucide-react";

/**
 * Async Server Component demonstrating live request-time Server-Side Rendering (SSR)
 * using Next.js 16 App Router's `connection()` API inside a `<Suspense>` boundary.
 */
export async function SsrLiveBadge() {
  await connection();

  const renderedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] text-white/70">
      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        <Server className="h-3 w-3" />
        SSR Rendered
      </span>
      <span className="text-white/30">•</span>
      <span className="font-mono text-[10.5px] text-white/75">{renderedAt} IST</span>
    </div>
  );
}
