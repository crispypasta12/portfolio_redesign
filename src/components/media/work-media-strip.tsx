"use client";

import { getMedia } from "@/content/media-manifest";
import { SHOW_PENDING_MEDIA } from "@/content/site";
import { MediaSlot } from "@/components/media/media-slot";

/**
 * Compact media row for the fixed-height Signature Work cards: a small thumbnail that opens
 * the lightbox, plus the caption. Keeps the cards' layout intact.
 */
export function WorkMediaStrip({ id }: { id: string }) {
  const asset = getMedia(id);
  if (asset?.status === "pending" && !SHOW_PENDING_MEDIA) return null;

  return (
    <div className="work-media-strip">
      <div className="work-media-thumb">
        <MediaSlot id={id} variant="thumb" />
      </div>
      <div className="work-media-text">
        <span className="work-media-label">{asset?.kind === "video" ? "On the bench · video" : "On the bench"}</span>
        <span className="work-media-caption">{asset?.caption ?? asset?.shotNote ?? id}</span>
      </div>
    </div>
  );
}
