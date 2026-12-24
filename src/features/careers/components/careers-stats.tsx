"use client";

import { StatTile } from "@/components/sections";
import { manualStats, StatsLoader, useLandingStats } from "@/shared";

/** `hiringCalls`: open + closed Career Lab postings; null while loading, "error" if either request failed. */
export function CareersStats({ hiringCalls }: { hiringCalls: number | "error" | null }) {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  // Wait for both sources so every counter animates once with its final value.
  if (!counts || hiringCalls === null) {
    return <StatsLoader count={3} className="grid-cols-3 md:grid-cols-3" />;
  }

  const companyCount =
    counts.org_type_counts?.find((o) => o.org_type === "Company")?.org_count ?? 0;

  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-6">
      <StatTile
        variant="plain"
        value={manualStats.hiredCandidates.value}
        suffix="+"
        label="Hired Candidates"
      />
      <StatTile variant="plain" value={companyCount} label="Companies" />
      <StatTile
        variant="plain"
        value={hiringCalls === "error" ? "—" : hiringCalls}
        label="Hiring Calls"
      />
    </div>
  );
}
