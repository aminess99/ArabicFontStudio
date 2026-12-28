import type { ReactNode } from "react";

// Auto ads placed between the cards take a full row.
export function FontGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-2 md:gap-3 lg:grid-cols-2 lg:gap-4 [&>.google-auto-placed]:col-span-full lg:[&>*:last-child:nth-child(odd)]:col-span-2">{children}</div>;
}

export function FontGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <FontGrid>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-32 animate-pulse rounded-lg border p-4 md:h-52 md:p-5">
          <div className="mb-8 h-4 w-32 rounded bg-muted"></div>
          <div className="h-10 w-3/4 rounded bg-muted"></div>
        </div>
      ))}
    </FontGrid>
  );
}
