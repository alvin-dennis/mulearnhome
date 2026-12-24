import { SplitSection, VideoCard } from "@/components/sections";

export function Story() {
  return (
    <SplitSection
      title={
        <>
          Understand μLearn with a <span className="text-brand-blue">Story</span>
        </>
      }
      description="Meet Aami, an eager learner hungry for growth! Join her voyage through the captivating µVerse, where she seizes opportunities, builds learning circles, and immerses herself in events, emerging industry-ready with newfound skills and confidence."
    >
      <VideoCard id="M9serw-CLU0" title="the µLearn story" />
    </SplitSection>
  );
}
