"use client";

import { StatsSection } from "@/components/sections";
import { useLandingStats } from "@/shared";

export function ImpactStats() {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  const organisations = (type: string) =>
    counts?.org_type_counts?.find((o) => o.org_type === type)?.org_count ?? 0;

  const stats = counts && [
    { value: counts.members ?? 0, label: "Members" },
    { value: organisations("Company"), label: "Companies" },
    {
      value:
        counts.enablers_mentors_count?.find((r) => r.role__title.includes("Mentor"))?.role_count ??
        0,
      label: "Mentors",
    },
    { value: organisations("College"), label: "Colleges" },
  ];

  return <StatsSection count={4} stats={stats} />;
}
