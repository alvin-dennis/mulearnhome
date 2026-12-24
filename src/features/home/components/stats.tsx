"use client";

import { useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { MotionDiv } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { AnimatedCounter, manualStats, StatsLoader, useLandingStats } from "@/shared";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
  },
};

export function Stats({ interestGroupCount }: { interestGroupCount: number }) {
  const { counts, hasError } = useLandingStats();
  // One trigger for the whole section (wrapper is rendered while loading too) so all counters start together.
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true });

  if (hasError) {
    return null;
  }

  if (!counts) {
    return (
      <div ref={sectionRef}>
        <Section>
          <StatsLoader
            count={10}
            className="grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          />
        </Section>
      </div>
    );
  }

  return (
    <div ref={sectionRef}>
      <Section>
        <SectionHeading
          title={
            <>
              The Impact of <span className="text-brand-blue">μLearn</span>
            </>
          }
          description="So far, our community has made an impact on a significant number of students, mentors, and facilitators, enabling them to gain more knowledge about the ecosystem of learning and upskill themselves."
        />

        <MotionDiv
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <StatCard start={inView} value={counts.members} label="Members" />
            <StatCard
              start={inView}
              value={counts.learning_circle_count}
              label="Learning Circles"
            />
            {counts.org_type_counts.map((org) => (
              <StatCard
                start={inView}
                key={org.org_type}
                value={org.org_count}
                label={
                  org.org_type.endsWith("y")
                    ? `${org.org_type.slice(0, -1)}ies`
                    : `${org.org_type}s`
                }
              />
            ))}
            <StatCard start={inView} value={manualStats.events.value} label="Events" />
            <StatCard start={inView} value={interestGroupCount} label="Interest Groups" />
            <StatCard
              start={inView}
              value={counts.karma_pow_count.karma_count}
              label="Total Karma Mined"
            />
            <StatCard
              start={inView}
              value={counts.karma_pow_count.pow_count}
              label="Proofs of Work"
            />
            <StatCard start={inView} value={manualStats.internships.value} label="Internships" />
            <StatCard start={inView} value={manualStats.jobs.value} label="Jobs" />
            <StatCard start={inView} value={manualStats.products.value} label="Products" />
            <StatCard
              start={inView}
              value={manualStats.gigWorkValue.value}
              label="Worth of Gig Works"
              isString
            />
            {counts.enablers_mentors_count.map((role) => (
              <StatCard
                start={inView}
                key={role.role__title}
                value={role.role_count}
                label={`${role.role__title}s`}
              />
            ))}
          </div>
        </MotionDiv>
      </Section>
    </div>
  );
}

function StatCard({
  value,
  label,
  isString = false,
  start,
}: {
  value: number | string;
  label: string;
  isString?: boolean;
  start: boolean;
}) {
  return (
    <div className="flex flex-col justify-center items-center p-4">
      <p className="font-semibold text-brand-blue text-2xl sm:text-3xl lg:text-[2rem]">
        {isString ? (
          value
        ) : (
          <AnimatedCounter end={value as number} duration={1.5} separator="," start={start} />
        )}
      </p>
      <p className="text-center text-sm sm:text-base font-medium mt-1 text-foreground">{label}</p>
    </div>
  );
}
