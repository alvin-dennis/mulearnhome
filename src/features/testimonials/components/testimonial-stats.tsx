"use client";

import { StatsSection } from "@/components/sections";
import { useLandingStats } from "@/shared";

export function TestimonialStats() {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  const stats = counts && [
    { value: counts.members ?? 0, label: "Members" },
    {
      value:
        counts.enablers_mentors_count?.find((r) => r.role__title === "Mentor")?.role_count ?? 0,
      label: "Expert Mentors",
    },
    {
      value: counts.org_type_counts?.find((o) => o.org_type === "Company")?.org_count ?? 0,
      label: "Partner Companies",
    },
  ];

  return <StatsSection count={3} stats={stats} />;
}
