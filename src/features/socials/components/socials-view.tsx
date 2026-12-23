import type { Variants } from "framer-motion";
import Link from "next/link";
import { MotionDiv } from "@/components/layouts";
import { Section } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { socialLinks } from "../data/socials.data";
import type { SocialLinks } from "../types/socials.types";

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const getBentoSize = (index: number): string => {
  switch (index) {
    case 0:
      return "lg:col-span-1 lg:row-span-2";
    case 2:
    case 4:
    case 5:
    case 10:
      return "lg:col-span-2 lg:row-span-1";
    default:
      return "lg:col-span-1 lg:row-span-1";
  }
};

function SocialCard({ social, className }: { social: SocialLinks; className?: string }) {
  const Icon = social.icon;
  return (
    <MotionDiv variants={cardVariants} className={cn("h-full", className)}>
      <Link href={social.href} target="_blank" rel="noopener noreferrer" className="block h-full">
        <Card
          variant="interactive"
          className="group relative h-full overflow-hidden rounded-xl p-6 transition-all duration-300"
        >
          <div
            className={cn(
              "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-5",
              social.color,
            )}
          />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <MotionDiv
                transition={{ type: "spring", stiffness: 300 }}
                className={cn(
                  "mb-4 inline-flex rounded-lg p-3 text-2xl text-primary-foreground",
                  social.color,
                )}
              >
                <Icon />
              </MotionDiv>
              <h3 className="font-semibold text-brand-blue lg:max-xl:text-lg">{social.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{social.subtitle}</p>
            </div>
            <Button asChild className="mt-4 w-full font-semibold pointer-events-none">
              <span>{social.action}</span>
            </Button>
          </div>
        </Card>
      </Link>
    </MotionDiv>
  );
}

export function SocialsView() {
  return (
    <div className="min-h-screen">
      <Section className="px-4 pt-12 pb-0 md:pt-20 md:pb-0">
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <h1>
            <span className="text-brand-blue">µLearn</span> Social Links
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Explore the universe of creativity with us! Ideas flourish on this peer-group platform.
            Together, let&apos;s construct! 🎐
          </p>
        </MotionDiv>
      </Section>
      <div className="space-y-16 pt-26 pb-24 md:pb-32">
        {socialLinks.map(({ title, description, links }, groupIndex) => (
          <Section key={title} className="px-8 py-0 sm:px-10 md:py-0 lg:px-12 2xl:px-8">
            <MotionDiv
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              <MotionDiv variants={fadeInUp} className="space-y-3">
                <h2>{title}</h2>
                <p className="text-sm text-muted-foreground">{description}</p>
              </MotionDiv>
              <MotionDiv
                variants={container}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[220px]"
              >
                {links.map((social, index) => (
                  <SocialCard
                    key={social.title}
                    social={social}
                    className={groupIndex === 0 ? getBentoSize(index) : undefined}
                  />
                ))}
              </MotionDiv>
            </MotionDiv>
          </Section>
        ))}
      </div>
    </div>
  );
}
