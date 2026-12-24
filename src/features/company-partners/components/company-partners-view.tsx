import { PageHero, Section, SectionHeading } from "@/components/sections";
import { cdnUrl } from "@/shared";
import { CompanyPartner } from "../data/company-partners.data";
import { CompanyCard } from "./company-card";

export function CompanyPartnersView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            <span className="text-brand-blue">µLearn Partnered</span> Companies
          </>
        }
        description="There are multiple opportunities around you right now. All you have to do is look out for the best one that suits you as well as your passion and skills."
        image={{
          src: cdnUrl("/src/modules/Public/CompanyPartners/assets/Connecting teams.gif"),
          alt: "Connecting teams",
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
              Company <span className="text-brand-blue">Onboardings</span>
            </>
          }
          description="µLearn has partnered with multiple Companies to provide the student the best Resources and Opportunities possible"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {CompanyPartner.map((company, index) => (
            <CompanyCard key={company.name} company={company} index={index} />
          ))}
        </div>
      </Section>
    </div>
  );
}
