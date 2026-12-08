"use client";

import { getMedia } from "@/content/media-manifest";
import { MediaSlot } from "@/components/media/media-slot";

/**
 * Compact media row for the fixed-height Signature Work cards: a small thumbnail that opens
 * the lightbox, plus the caption. Keeps the cards' layout intact.
 * Renders nothing until the slot's asset is marked "ready" in the media manifest.
 */
export function WorkMediaStrip({ id }: { id: string }) {
  const asset = getMedia(id);
  if (!asset || asset.status !== "ready") return null;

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
