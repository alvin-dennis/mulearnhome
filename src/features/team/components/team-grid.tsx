import { SectionHeading } from "@/components/sections";
import type { TeamMember, Teams } from "../types";
import { TeamCard } from "./team-card";

function MemberGrid({ group, members }: { group: string; members: TeamMember[] }) {
  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
      {members.map((member, index) => (
        <TeamCard
          key={member.muid || `${group}-${member.name}-${index}`}
          name={member.name}
          muid={member.muid}
          image={member.image}
          team={member.team}
          lead={member.lead}
          linkedin={member.linkedin}
          github={member.github}
          x={member.x}
        />
      ))}
    </div>
  );
}

/** Pure server-side render helper — never imported into a "use client" file, so
 * team.data.ts's array never crosses the client boundary. */
export function renderTeamGrid(teams: Teams[]) {
  return teams.map((team) => (
    <div key={team.type} className="mb-24 w-full">
      <SectionHeading
        title={<span className="text-brand-blue">{team.type}</span>}
        description={team.description}
      />

      {team.subteams
        ? team.subteams.map((subTeam) => (
            <div key={subTeam.type} className="mt-12 mb-24">
              <SectionHeading
                as="h3"
                size="sm"
                title={subTeam.type}
                description={subTeam.description}
              />
              <MemberGrid group={subTeam.type} members={subTeam.members} />
            </div>
          ))
        : team.members && <MemberGrid group={team.type} members={team.members} />}
    </div>
  ));
}
