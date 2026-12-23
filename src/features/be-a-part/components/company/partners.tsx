import { Section, SectionHeading } from "@/components/sections";
import LogoLoop from "@/components/ui/logo-loop";
import { CompanyPartners1, CompanyPartners as CompanyPartnersData } from "../../data/company.data";

export const CompanyPartnersSection = () => {
  return (
    <Section>
      <SectionHeading
        title={
          <>
            Our <span className="text-brand-blue">Company Partners</span>
          </>
        }
      />
      <div className="mt-12 space-y-6 overflow-hidden">
        <LogoLoop
          logos={CompanyPartnersData.map((company) => ({
            src: company.image,
            alt: company.title,
          }))}
          speed={30}
          direction="left"
          logoHeight={60}
          gap={40}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="var(--background)"
          ariaLabel="Company partners row 1"
        />
        <LogoLoop
          logos={CompanyPartners1.map((company) => ({
            src: company.image,
            alt: company.title,
          }))}
          speed={25}
          direction="right"
          logoHeight={60}
          gap={40}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="var(--background)"
          ariaLabel="Company partners row 2"
        />
      </div>
    </Section>
  );
};
