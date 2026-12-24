import Link from "next/link";
import type { ReactNode } from "react";
import { MuImage } from "@/components/layouts";
import { CtaBanner, PageHero, SplitSection, StepsSection } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cdnUrl } from "@/shared";
import { yip } from "../data/yip.data";

const YIP_URL = "https://yip.kerala.gov.in/";
const asset = (name: string) => cdnUrl(`src/modules/Public/yip/assets/${name}`);

function highlight(text: string, phrases: string[]) {
  return phrases.reduce<ReactNode[]>(
    (parts, phrase) =>
      parts.flatMap<ReactNode>((part) => {
        if (typeof part !== "string") return [part];
        return part.split(phrase).flatMap<ReactNode>((piece, index) =>
          index === 0
            ? [piece]
            : [
                <strong key={`${phrase}-${piece}`} className="text-brand-blue">
                  {phrase}
                </strong>,
                piece,
              ],
        );
      }),
    [text],
  );
}

const steps = yip.map(({ title, description, link, highlights = [] }) => ({
  title,
  description: link ? (
    <>
      <Link
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold text-brand-blue hover:underline"
      >
        {link.text}
      </Link>
      {highlight(description.slice(link.text.length), highlights)}
    </>
  ) : (
    highlight(description, highlights)
  ),
}));

export function YipView() {
  return (
    <div className="min-h-screen">
      <PageHero
        badge="Young Innovators Programme 5.0"
        title={
          <>
            Kerala&apos;s Biggest{" "}
            <span className="text-brand-blue">Innovation Celebration is here!</span>
          </>
        }
        description={
          <>
            <p>
              YIP 5.0 is here and{" "}
              <strong className="text-brand-blue">
                it&apos;s bigger and more impactful than ever before!
              </strong>{" "}
              Backed by the Kerala government.
            </p>
            <p className="mt-4">
              This year&apos;s initiative provides an incredible opportunity for{" "}
              <strong className="text-brand-blue">college and university students</strong> to
              showcase their innovation skills and create{" "}
              <strong className="text-brand-blue">real-world impact</strong>.
            </p>
          </>
        }
        actions={
          <Button asChild size="lg">
            <Link href={YIP_URL} target="_blank" rel="noopener noreferrer">
              Apply Now
            </Link>
          </Button>
        }
        image={{
          src: asset("boxoneimg.png"),
          alt: "YIP celebration graphic",
          width: 309,
          height: 336,
        }}
        imageClassName="max-w-xs lg:max-w-md"
      />

      <SplitSection title="Download the YIP App Now!">
        <Card className="flex items-center justify-center gap-8 border-brand-blue/10 p-8 shadow-lg">
          <MuImage
            src={asset("cat.png")}
            alt="Mascot"
            width={243}
            height={273}
            className="hidden w-40 scale-x-[-1] sm:block"
          />
          <MuImage
            src={asset("qrcode.png")}
            alt="YIP App QR code"
            width={317}
            height={317}
            className="w-48"
          />
        </Card>
      </SplitSection>

      <SplitSection reverse title="Brainstorm, Collaborate, And Create">
        <MuImage
          src={asset("Starting%20a%20business%20project-amico.png")}
          alt="Students collaborating illustration"
          width={500}
          height={500}
          className="mx-auto w-full max-w-md"
        />
      </SplitSection>

      <StepsSection title="YIP Idea Registration Procedure" steps={steps} />

      <CtaBanner
        title="Pitch your ideas and work alongside industry experts to solve real-life problems."
        description="Get valuable feedback and mentorship to refine your solutions and make a meaningful impact."
        action={{ label: "Apply Now", href: YIP_URL, external: true }}
        image={{
          src: asset("box_fourimg.png"),
          alt: "Team pitching illustration",
          width: 366,
          height: 316,
        }}
      />
    </div>
  );
}
