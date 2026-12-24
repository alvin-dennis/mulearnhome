"use client";

import { StatsSection } from "@/components/sections";
import { useLandingStats } from "@/shared";

export function ContactStats() {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  const stats = counts && [
    { value: counts.members ?? 0, label: "Members" },
    {
      value: counts.org_type_counts?.find((o) => o.org_type === "Company")?.org_count ?? 0,
      label: "Partners",
    },
    { value: "48h", label: "Response" },
  ];

  return <StatsSection count={3} stats={stats} />;
}
