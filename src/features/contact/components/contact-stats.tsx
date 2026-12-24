"use client";

import { StatsSection } from "@/components/sections";
import { getCompanyCount, getMemberCount, useLandingStats } from "@/shared";

export function ContactStats() {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  const stats = counts && [
    { value: getMemberCount(counts), label: "Members" },
    { value: getCompanyCount(counts), label: "Partners" },
    { value: "48h", label: "Response" },
  ];

  return <StatsSection count={3} stats={stats} />;
}
