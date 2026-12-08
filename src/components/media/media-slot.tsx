"use client";

import { useCallback, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { getMedia, SHORT_CLIP_MAX_SECONDS, type MediaAsset } from "@/content/media-manifest";
import { SHOW_PENDING_MEDIA } from "@/content/site";
import { useInView } from "@/components/ui/section-primitives";
import { Lightbox } from "@/components/media/lightbox";
import { expectedFiles, imageSources, posterSources, videoSources } from "@/components/media/media-paths";

type SlotVariant = "inline" | "thumb";

function aspectStyle(asset: Pick<MediaAsset, "aspect">) {
  return { aspectRatio: `${asset.aspect[0]} / ${asset.aspect[1]}` };
}

/** Visible, labelled stand-in for a slot that has no file yet. Never collapses. */
export function MediaPlaceholder({
  asset,
  id,
  reason = "pending",
  variant = "inline",
}: {
  asset?: MediaAsset;
  id: string;
  reason?: "pending" | "failed" | "unregistered";
  variant?: SlotVariant;
}) {
  const kindLabel = asset?.kind === "video" ? "Video" : "Photo";
  const status =
    reason === "failed" ? "file failed to load" : reason === "unregistered" ? "not in manifest" : "coming soon";

  return (
    <figure className={`media-frame media-placeholder is-${variant}`} data-media-slot={id}>
      <div
        className="media-placeholder-box"
        style={asset ? aspectStyle(asset) : { aspectRatio: "16 / 9" }}
        role="img"
        aria-label={`${kindLabel} placeholder: ${asset?.shotNote ?? id}`}
      >
        <span className="media-placeholder-kind">
          {kindLabel} · {status}
        </span>
        {variant === "inline" ? (
          <>
            <span className="media-placeholder-note">{asset?.shotNote ?? id}</span>
            {asset ? (
              <code className="media-placeholder-file">{expectedFiles(asset.base, asset.kind)[0]}</code>
            ) : null}
          </>
        ) : null}
      </div>
      {variant === "inline" && asset?.caption ? (
        <figcaption className="media-caption">{asset.caption}</figcaption>
      ) : null}
    </figure>
  );
}

/** Still image with caption; click or Enter opens the lightbox. */
export function MediaFigure({ asset, variant = "inline" }: { asset: MediaAsset; variant?: SlotVariant }) {
  const [isOpen, setIsOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const sources = imageSources(asset.base);

  if (failed) return <MediaPlaceholder asset={asset} id={asset.id} reason="failed" variant={variant} />;

  return (
    <figure className={`media-frame is-${variant}`} data-media-slot={asset.id}>
      <button
        type="button"
        className="media-open"
        style={aspectStyle(asset)}
        onClick={() => setIsOpen(true)}
        aria-label={`View full size: ${asset.alt}`}
      >
        <picture>
          <source srcSet={sources.webp} type="image/webp" />
          <img
            className="media-image"
            src={sources.jpg}
            alt={asset.alt}
            loading="lazy"
            decoding="async"
            width={asset.aspect[0] * 100}
            height={asset.aspect[1] * 100}
            onError={() => setFailed(true)}
          />
        </picture>
        <span className="media-expand-hint" aria-hidden="true">
          ⤢
        </span>
      </button>
      {variant === "inline" && asset.caption ? <figcaption className="media-caption">{asset.caption}</figcaption> : null}
      {isOpen ? <Lightbox asset={asset} onClose={close} /> : null}
    </figure>
  );
}

/**
 * Video with poster. Nothing but the poster loads until the slot nears the viewport.
 * Short clips (≤ SHORT_CLIP_MAX_SECONDS) autoplay muted on a loop; longer clips, and every clip
 * under prefers-reduced-motion, show the poster with a play button and play with controls.
 */
export function MediaVideo({ asset, variant = "inline" }: { asset: MediaAsset; variant?: SlotVariant }) {
  const reduceMotion = useReducedMotion();
  const { ref, isVisible } = useInView<HTMLDivElement>(0.01, "200px");
  const [userStarted, setUserStarted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);

  const isShort = (asset.durationSeconds ?? Infinity) <= SHORT_CLIP_MAX_SECONDS;
  const ambient = isShort && !reduceMotion && variant === "inline";
  const poster = posterSources(asset.base);

  if (failed) return <MediaPlaceholder asset={asset} id={asset.id} reason="failed" variant={variant} />;

  const posterImage = (
    <picture>
      <source srcSet={poster.webp} type="image/webp" />
      <img
        className="media-image"
        src={poster.jpg}
        alt={asset.alt}
        loading="lazy"
        decoding="async"
        width={asset.aspect[0] * 100}
        height={asset.aspect[1] * 100}
        onError={() => setFailed(true)}
      />
    </picture>
  );

  let body: React.ReactNode;
  if (variant === "thumb") {
    body = (
      <button
        type="button"
        className="media-open"
        style={aspectStyle(asset)}
        onClick={() => setIsOpen(true)}
        aria-label={`Play video: ${asset.alt}`}
      >
        {posterImage}
        <span className="media-play" aria-hidden="true" />
      </button>
    );
  } else if (isVisible && (ambient || userStarted)) {
    const sources = videoSources(asset.base);
    body = (
      <div className="media-video-wrap" style={aspectStyle(asset)}>
        <video
          ref={(element) => {
            // React doesn't reliably reflect `muted` to the DOM; browsers require it for autoplay.
            if (element && ambient) element.muted = true;
          }}
          className="media-video"
          poster={poster.webp}
          preload={ambient ? "auto" : "metadata"}
          playsInline
          autoPlay
          muted={ambient}
          loop={ambient}
          controls={!ambient}
          aria-label={asset.alt}
          onPlay={() => setIsPaused(false)}
          onPause={() => setIsPaused(true)}
        >
          {sources.map((source, index) => (
            <source
              key={source.src}
              src={source.src}
              type={source.type}
              onError={index === sources.length - 1 ? () => setFailed(true) : undefined}
            />
          ))}
        </video>
        {ambient ? (
          <button
            type="button"
            className="media-ambient-toggle"
            aria-label={isPaused ? "Play clip" : "Pause clip"}
            onClick={(event) => {
              const video = event.currentTarget.parentElement?.querySelector("video");
              if (!video) return;
              if (video.paused) void video.play();
              else video.pause();
            }}
          >
            <span aria-hidden="true">{isPaused ? "▶" : "❚❚"}</span>
          </button>
        ) : null}
      </div>
    );
  } else {
    body = (
      <button
        type="button"
        className="media-open"
        style={aspectStyle(asset)}
        onClick={() => setUserStarted(true)}
        aria-label={`Play video: ${asset.alt}`}
      >
        {posterImage}
        <span className="media-play" aria-hidden="true" />
      </button>
    );
  }

  return (
    <figure ref={ref} className={`media-frame is-${variant}`} data-media-slot={asset.id}>
      {body}
      {variant === "inline" && asset.caption ? <figcaption className="media-caption">{asset.caption}</figcaption> : null}
      {isOpen ? <Lightbox asset={asset} onClose={close} /> : null}
    </figure>
  );
}

/** Look up a manifest entry by id and render the right component or a placeholder. */
export function MediaSlot({ id, variant = "inline" }: { id: string; variant?: SlotVariant }) {
  const asset = getMedia(id);

  if (!asset) return <MediaPlaceholder id={id} reason="unregistered" variant={variant} />;
  if (asset.status === "pending") {
    return SHOW_PENDING_MEDIA ? <MediaPlaceholder asset={asset} id={id} variant={variant} /> : null;
  }
  return asset.kind === "video" ? <MediaVideo asset={asset} variant={variant} /> : <MediaFigure asset={asset} variant={variant} />;
}
