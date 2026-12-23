"use client";

import { YouTubeEmbed } from "@next/third-parties/google";
import type { Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MotionDiv } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
  },
};

export function Story() {
  const embedContainerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadEmbed, setShouldLoadEmbed] = useState(false);

  useEffect(() => {
    const node = embedContainerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadEmbed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Section>
      <MotionDiv
        className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <SectionHeading
          align="left"
          title={
            <>
              Understand μLearn with a <span className="text-brand-blue">Story</span>
            </>
          }
          description="Meet Aami, an eager learner hungry for growth! Join her voyage through the captivating µVerse, where she seizes opportunities, builds learning circles, and immerses herself in events, emerging industry-ready with newfound skills and confidence."
          className="mx-auto text-center lg:mx-0 lg:text-left"
        />

        <div ref={embedContainerRef} className="w-full h-full aspect-video">
          <MotionDiv
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
            className="w-full h-full"
          >
            {shouldLoadEmbed ? (
              <YouTubeEmbed
                videoid="M9serw-CLU0"
                style="border-none"
                playlabel="Play the µLearn story"
                params="disablekb=1&enablejsapi=1&playsinline=1"
              />
            ) : (
              <div className="w-full h-full rounded-lg bg-muted" />
            )}
          </MotionDiv>
        </div>
      </MotionDiv>
    </Section>
  );
}
