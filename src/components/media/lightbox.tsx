"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { MediaAsset } from "@/content/media-manifest";
import { posterSources, imageSources, videoSources } from "@/components/media/media-paths";

const FOCUSABLE =
  'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

/**
 * Full-size viewer. Portalled to <body> so it is never trapped inside a transformed
 * ancestor (Signature Work sits inside a rotate/scale scroll container).
 * Escape closes, focus is trapped while open and restored to the opener on close.
 */
export function Lightbox({ asset, onClose }: { asset: MediaAsset; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [onClose]);

  const label = asset.caption ?? asset.alt;
  const poster = posterSources(asset.base);

  return createPortal(
    <div className="lightbox" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        className="lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label="Close viewer">
          <span aria-hidden="true">×</span>
        </button>
        <figure className="lightbox-figure">
          {asset.kind === "video" ? (
            <video
              className="lightbox-media"
              controls
              autoPlay
              playsInline
              preload="metadata"
              poster={poster.webp}
              aria-label={asset.alt}
            >
              {videoSources(asset.base).map((source) => (
                <source key={source.src} src={source.src} type={source.type} />
              ))}
            </video>
          ) : (
            <picture>
              <source srcSet={imageSources(asset.base).webp} type="image/webp" />
              <img className="lightbox-media" src={imageSources(asset.base).jpg} alt={asset.alt} decoding="async" />
            </picture>
          )}
          {asset.caption ? <figcaption className="media-caption">{asset.caption}</figcaption> : null}
        </figure>
      </div>
    </div>,
    document.body,
  );
}
