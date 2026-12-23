"use client";

import type { Variants } from "framer-motion";
import { MotionDiv, MotionSection } from "@/components/layouts";
import { whereItGoesCategories } from "../data/donate.data";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.06, duration: 0.4 },
  }),
};

export function WhereItGoes() {
  return (
    <MotionSection
      className="w-full bg-brand-blue px-4 py-20 text-primary-foreground sm:px-6 md:px-12 lg:px-24 xl:px-40"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-end">
        <MotionDiv custom={0} variants={fadeInUp}>
          <p className="text-sm font-bold uppercase tracking-widest text-primary-foreground">
            Where your donation goes
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            Small support.
            <br />
            <span className="italic">Big community energy.</span>
          </h2>
        </MotionDiv>

        <MotionDiv custom={1} variants={fadeInUp}>
          <p className="text-base leading-relaxed text-primary-foreground sm:text-lg">
            Every contribution you make powers real impact across campus and beyond. Here&apos;s how
            your support helps µLearn grow.
          </p>
        </MotionDiv>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4">
        {whereItGoesCategories.map((category, i) => {
          const Icon = category.icon;
          return (
            <MotionDiv
              key={category.label}
              custom={i + 2}
              variants={fadeInUp}
              className="flex flex-col items-center text-center"
            >
              <div className="flex size-16 items-center justify-center rounded-full bg-background text-brand-blue">
                <Icon className="size-7" />
              </div>
              <h4 className="mt-4 font-bold text-primary-foreground">{category.label}</h4>
              <p className="mt-2 text-sm leading-snug text-primary-foreground">
                {category.description}
              </p>
            </MotionDiv>
          );
        })}
      </div>
    </MotionSection>
  );
}
