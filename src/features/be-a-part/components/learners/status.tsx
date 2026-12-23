"use client";

import { Section, SectionHeading, StatPanel, StatTile } from "@/components/sections";
import { StatsLoader, useLandingStats } from "@/shared";

export const LearnersStatus = ({ interestGroupCount }: { interestGroupCount: number }) => {
  const { counts, hasError } = useLandingStats();

  if (hasError) return null;

  return (
    <Section>
      <SectionHeading
        title={
          <>
            µLearn in <span className="text-brand-blue">numbers</span>
          </>
        }
      />
      <StatPanel className="mt-12">
        {counts ? (
          <div className="grid gap-4 sm:grid-cols-3">
            <StatTile value={counts.members} label="Members" />
            <StatTile value={interestGroupCount} label="Interest Groups" />
            <StatTile value={counts.karma_pow_count.pow_count} label="Proofs of Work" />
          </div>
        ) : (
          <StatsLoader count={3} className="grid-cols-1 sm:grid-cols-3 gap-4" />
        )}
      </StatPanel>
    </Section>
  );
};
