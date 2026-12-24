import { PageHero } from "@/components/sections";
import { cdnUrl } from "@/shared";
import { team } from "../data/team.data";
import type { YearData } from "../types";
import { renderTeamGrid } from "./team-grid";
import { TeamYearSwitcher } from "./team-year-switcher";

export function TeamView() {
  const years = team.map((item) => item.year).sort((a, b) => Number(b) - Number(a));

  const yearSections = years.map((year) => {
    const yearData = team.find((item) => item.year === year) as YearData | undefined;
    return { year, content: renderTeamGrid(yearData?.teams ?? []) };
  });

  return (
    <div>
      <PageHero
        title={
          <>
            The <span className="text-brand-blue">Gears</span> Behind The Machine.
          </>
        }
        description="The 'µLearn' community's growth to this moment would not have been possible without the team's soul and heart..."
        image={{
          src: cdnUrl("public/assets/team/illustration.webp"),
          alt: "Team Illustration",
          width: 1280,
          height: 853,
        }}
      />

      <TeamYearSwitcher sections={yearSections} />
    </div>
  );
}
