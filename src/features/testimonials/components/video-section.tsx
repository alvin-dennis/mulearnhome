"use client";

import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useRef, useState } from "react";
import { MuImage } from "@/components/layouts";
import { VideoCard } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Carousel, type CarouselHandle, CarouselSlide } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { VideoTestimonial } from "../types";

interface VideoSectionProps {
  testimonials: VideoTestimonial[];
}

export function VideoSection({ testimonials }: VideoSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<CarouselHandle>(null);
  const activeVideo = testimonials[activeIndex];

  const goToIndex = (index: number) => {
    setActiveIndex(index);
    carouselRef.current?.scrollTo(index);
  };

  const handlePrev = () => {
    goToIndex(activeIndex === 0 ? testimonials.length - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    goToIndex(activeIndex === testimonials.length - 1 ? 0 : activeIndex + 1);
  };

  if (!testimonials.length) return null;

  return (
    <div>
      <div className="relative">
        <VideoCard
          key={activeVideo.videoUrl}
          id={activeVideo.videoUrl}
          title={activeVideo.name}
          params="rel=0&modestbranding=1&playsinline=1&autoplay=0"
        />

        <Button
          onClick={handlePrev}
          size="icon"
          aria-label="Previous video"
          className="absolute left-2 top-1/2 -translate-y-1/2"
        >
          <ChevronLeft />
        </Button>
        <Button
          onClick={handleNext}
          size="icon"
          aria-label="Next video"
          className="absolute right-2 top-1/2 -translate-y-1/2"
        >
          <ChevronRight />
        </Button>
      </div>

      <div className="mt-4 text-center">
        <p className="font-bold text-foreground">{activeVideo.name}</p>
        <p className="text-sm text-muted-foreground">
          {activeVideo.role} {activeVideo.company && `• ${activeVideo.company}`}
        </p>
      </div>

      <div className="mt-16">
        <Carousel
          ref={carouselRef}
          onSlideChange={setActiveIndex}
          options={{ align: "start" }}
          trackClassName="-ml-6"
          className="pb-16"
        >
          {testimonials.map((video, index) => (
            <CarouselSlide
              key={video.id}
              className="pl-6 flex-[0_0_83.333%] sm:flex-[0_0_50%] md:flex-[0_0_33.333%] lg:flex-[0_0_25%]"
            >
              <Button
                type="button"
                variant="plain"
                onClick={() => goToIndex(index)}
                aria-label={`Show video: ${video.name}`}
                className={cn(
                  "group relative block h-auto w-full overflow-hidden rounded-3xl border-4 p-0 aspect-video duration-500",
                  activeIndex === index
                    ? "border-brand-blue scale-105 z-10"
                    : "border-transparent hover:scale-105",
                )}
              >
                <MuImage
                  src={`https://i.ytimg.com/vi_webp/${video.videoUrl}/hqdefault.webp`}
                  alt={video.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                />
                <div className="absolute inset-0 bg-foreground/50 group-hover:bg-foreground/30 transition-all flex items-center justify-center">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500",
                      activeIndex === index
                        ? "bg-brand-blue text-primary-foreground scale-110"
                        : "bg-background/30 text-primary-foreground group-hover:bg-brand-blue group-hover:scale-120",
                    )}
                  >
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                </div>
              </Button>
              <div className="mt-4 px-2">
                <p
                  className={cn(
                    "text-sm font-bold transition-colors duration-500",
                    activeIndex === index ? "text-brand-blue" : "text-muted-foreground",
                  )}
                >
                  {video.name}
                </p>
                <p className="text-xs text-muted-foreground/60 font-medium">{video.role}</p>
              </div>
            </CarouselSlide>
          ))}
        </Carousel>
      </div>
    </div>
  );
}
