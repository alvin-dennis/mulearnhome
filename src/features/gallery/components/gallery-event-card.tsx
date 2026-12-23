import { ArrowRight, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { MotionDiv, MuImage } from "@/components/layouts";
import type { GalleryEvent } from "../types/gallery.types";

interface GalleryEventCardProps {
  event: GalleryEvent;
  variant: "grid" | "list";
}

export function GalleryEventCard({ event, variant }: GalleryEventCardProps) {
  if (variant === "list") {
    return (
      <Link href={`/gallery/${event.slug}`}>
        <div className="group flex items-center gap-4 bg-background rounded-2xl border border-border/50 hover:border-brand-blue hover:shadow-md transition-all duration-300 p-4">
          {event.coverImage ? (
            <MuImage
              src={event.coverImage}
              alt={event.name}
              width={320}
              height={240}
              className="w-32 h-24 rounded-xl object-cover shrink-0"
            />
          ) : (
            <div className="w-32 h-24 rounded-xl bg-brand-blue shrink-0" />
          )}

          <div className="flex-1 min-w-0">
            <h3 className="line-clamp-1">{event.name}</h3>
            <p className="text-sm text-muted-foreground">
              {event.date || event.month} · {event.location}
            </p>
          </div>

          <ArrowRight className="w-5 h-5 text-muted-foreground shrink-0 group-hover:text-brand-blue transition-colors" />
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/gallery/${event.slug}`}>
      <MotionDiv className="group relative bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 hover:border-brand-blue flex flex-col">
        {event.coverImage ? (
          <MuImage
            src={event.coverImage}
            alt={event.name}
            width={600}
            height={400}
            className="w-full aspect-video object-cover"
          />
        ) : (
          <div className="w-full aspect-video bg-brand-blue" />
        )}

        <div className="p-4 flex flex-col gap-2">
          <h3 className="line-clamp-2">{event.name}</h3>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            {event.date || event.month}
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            {event.location}
          </div>
        </div>
      </MotionDiv>
    </Link>
  );
}
