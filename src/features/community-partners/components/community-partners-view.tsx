import { PageHero, Section, SectionHeading } from "@/components/sections";
import { cdnUrl } from "@/shared";
import { communityPartners } from "../data/community-partners.data";
import type { Partner } from "../types";
import { CommunityCard } from "./community-card";

export function CommunityPartnersView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            <span className="text-brand-blue">µLearn Community</span> Partners
          </>
        }
        description="When a group of like-minded people come together interesting things take place. What if multiple Communities join their hands together for a common aim things get much more interesting!"
        image={{
          src: cdnUrl("src/modules/Public/CommPartners/assets/Coding workshop.gif"),
          alt: "Coding Workshop Animation",
          width: 500,
          height: 500,
        }}
        imageClassName="aspect-square max-w-xs lg:max-w-lg"
        maskClassName="mask-b-from-100% mix-blend-multiply"
      />

      <Section>
        <SectionHeading
          title={
            <>
              <span className="text-brand-blue">Community</span> Partners
            </>
          }
          description="µLearn has partnered with multiple communities to provide the peers the best resources and events to learn and up-skill themselves."
        />

        <div className="mt-12 grid grid-cols-1 place-items-center sm:grid-cols-2 lg:grid-cols-3">
          {(communityPartners as Partner[]).map((partner) => (
            <CommunityCard
              key={partner.name}
              name={partner.name}
              image={partner.image}
              link={partner.link}
              customlink={partner.customlink}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}
