"use client";

import { Section, SectionHeading, StatPanel, StatTile } from "@/components/sections";
import { StatsLoader, useLandingStats } from "@/shared";

export function Mission() {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  return (
    <Section>
      <SectionHeading
        title={
          <>
            Our <span className="text-brand-blue">Mission</span> &{" "}
            <span className="text-brand-blue">Growth</span>
          </>
        }
      />
      <StatPanel className="mt-12">
        {counts ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatTile value={counts.members} label="Members" />
            <StatTile value={counts.learning_circle_count} label="Learning Circles" />
            <StatTile value={378} label="Events" />
            <StatTile value={counts.karma_pow_count.karma_count} label="Total Karma Mined" />
            <StatTile value={counts.karma_pow_count.pow_count} label="Proofs of Work" />
            <StatTile value={2270} label="Internships" />
            <StatTile value={1320} label="Jobs" />
            <StatTile value={120} label="Products" />
          </div>
        ) : (
          <StatsLoader count={8} className="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" />
        )}
      </StatPanel>
    </Section>
  );
}
