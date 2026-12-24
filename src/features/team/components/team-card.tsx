"use client";

import Link from "next/link";
import { useState } from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MuImage } from "@/components/layouts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { cdnUrl } from "@/shared";
import type { TeamCardProps } from "../types";

const fallbackImage = cdnUrl("public/assets/team/default.webp");

export function TeamCard({
  name,
  designation,
  image,
  linkedin,
  github,
  x,
  muid,
  lead,
  team,
}: TeamCardProps) {
  const [showAllRoles, setShowAllRoles] = useState(false);

  const teamRoles: string[] = team
    ? team
        .split(",")
        .map((role) => role.trim())
        .filter((role) => role !== "")
    : [];

  const displayedRoles = showAllRoles ? teamRoles : teamRoles.slice(0, 1);
  const hiddenCount = teamRoles.length - 1;

  return (
    <Card className="mx-auto max-w-md w-full h-42 md:h-47 overflow-hidden p-0">
      <CardContent className="flex flex-row items-stretch gap-2 p-0 h-full">
        <div className="relative w-28 sm:w-36 h-full shrink-0 self-stretch overflow-hidden">
          <MuImage
            src={image ? cdnUrl(image) : fallbackImage}
            alt={name}
            fill
            sizes="(min-width: 640px) 144px, 112px"
            className="object-cover object-center"
          />
        </div>

        <div className="flex flex-col justify-center gap-1.5 w-full min-w-0 h-full py-3 pr-4 text-left overflow-hidden">
          {name && <h3 className="text-2xl font-semibold">{name}</h3>}
          {(lead || designation) && (
            <p className="text-sm text-muted-foreground">{lead ? `${lead} Lead` : designation}</p>
          )}
          {muid && <p className="text-[10px] text-muted-foreground">{muid}</p>}
          {teamRoles.length > 0 && (
            <ul
              className={cn(
                "flex flex-wrap justify-start gap-1.5 mt-2 p-0 list-none overflow-hidden transition-all duration-300",
                showAllRoles ? "max-h-none" : "max-h-[58px]",
              )}
            >
              {displayedRoles.map((role) => (
                <li key={role}>
                  <Badge variant="secondary" className="font-medium whitespace-normal">
                    {role}
                  </Badge>
                </li>
              ))}
              {!showAllRoles && hiddenCount > 0 && (
                <li>
                  <Button
                    type="button"
                    variant="plain"
                    size="sm"
                    className="h-6 bg-muted px-2.5 text-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowAllRoles(true);
                    }}
                  >
                    +{hiddenCount} more
                  </Button>
                </li>
              )}
            </ul>
          )}

          {(linkedin || github || x) && (
            <div className="flex flex-wrap justify-start gap-2.5 mt-2">
              {linkedin && (
                <Link
                  href={linkedin}
                  aria-label={`${name} on LinkedIn`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground hover:text-brand-blue transition-colors"
                >
                  <FaLinkedin size={24} />
                </Link>
              )}
              {github && (
                <Link
                  href={github}
                  aria-label={`${name} on GitHub`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground hover:text-brand-blue transition-colors"
                >
                  <FaGithub size={24} />
                </Link>
              )}
              {x && (
                <Link
                  href={x}
                  aria-label={`${name} on X`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground hover:text-brand-blue transition-colors"
                >
                  <FaTwitter size={24} />
                </Link>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
