"use client";

import { Section, SectionHeading, StatsSection } from "@/components/sections";
import { useLandingStats } from "@/shared";

export function TrustBar({ interestGroupCount }: { interestGroupCount: number }) {
  const { counts, hasError } = useLandingStats();

  const organisations = (type: string) =>
    counts?.org_type_counts?.find((o) => o.org_type === type)?.org_count ?? 0;

  const stats = [
    { value: counts?.members ?? 0, label: "Members" },
    { value: organisations("College"), label: "Colleges" },
    { value: counts?.learning_circle_count ?? 0, label: "Learning circles" },
    { value: interestGroupCount, label: "Interest groups" },
    { value: organisations("Company"), label: "Companies" },
  ];

  return (
    <>
      <Section className="pb-12 md:pb-12">
        <SectionHeading
          title="Transparent. Accountable. Community first."
          description="We share our updates, finances, and impact openly with our community. Because trust builds everything we do."
        />
      </Section>
      <StatsSection
        count={5}
        stats={!counts && !hasError ? null : stats}
        className="pb-16 md:pb-20"
      />
    </>
  );
}
