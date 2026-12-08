"use client";

import { GlowCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/ui/section-primitives";

type Pastime = {
  title: string;
  /** Short line under the title: the handle or domain, or a note when there's no link. */
  meta: string;
  /** External link; leave undefined for a non-clickable tile. */
  href?: string;
  icon: React.ReactNode;
};

const pastimes: Pastime[] = [
  {
    title: "Photography",
    meta: "framesbyraqueed.com",
    href: "https://www.framesbyraqueed.com/",
    icon: (
      <>
        <path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
        <circle cx="12" cy="13" r="4" />
      </>
    ),
  },
  {
    title: "Cinematography",
    meta: "@framesbyraqueed",
    href: "https://www.instagram.com/framesbyraqueed/",
    icon: (
      <>
        <rect x="2.5" y="6" width="13" height="12" rx="2" />
        <path d="m15.5 10.5 6-3.5v10l-6-3.5" />
      </>
    ),
  },
  {
    title: "3D Printing",
    meta: "layercade.com",
    href: "https://www.layercade.com",
    icon: (
      <>
        <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Z" />
        <path d="M3.5 7 12 11.5 20.5 7M12 11.5v10" />
      </>
    ),
  },
  {
    title: "Gaming",
    meta: "Just for fun",
    icon: (
      <>
        <path d="M7 8h10a4 4 0 0 1 4 4l.6 4.2a2 2 0 0 1-3.5 1.6L16 15H8l-2.1 2.8a2 2 0 0 1-3.5-1.6L3 12a4 4 0 0 1 4-4Z" />
        <path d="M8 10.5v3M6.5 12h3M15.5 11h.01M17.5 13h.01" />
      </>
    ),
  },
];

function TileBody({ pastime }: { pastime: Pastime }) {
  return (
    <>
      <span className="otc-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">{pastime.icon}</svg>
      </span>
      <span className="otc-text">
        <span className="otc-title">{pastime.title}</span>
        <span className="otc-meta">{pastime.meta}</span>
      </span>
      {pastime.href ? (
        <span className="otc-arrow" aria-hidden="true">
          ↗
        </span>
      ) : null}
    </>
  );
}

/** Compact row of tiles below the closing CTA. Keeps the legacy #hobbies anchor. */
export function OffTheClock() {
  return (
    <section className="page off-the-clock" id="hobbies" aria-labelledby="off-the-clock-title">
      <Reveal>
        <div className="otc-panel">
          <div className="otc-head">
            <span className="section-label">{"// off the clock"}</span>
            <h2 id="off-the-clock-title" className="otc-heading">
              Off the clock
            </h2>
            <p className="otc-sub">What I do when I&apos;m not writing firmware.</p>
          </div>
          <ul className="otc-grid">
            {pastimes.map((pastime) => (
              <li key={pastime.title}>
                {pastime.href ? (
                  <a
                    href={pastime.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${pastime.title}: ${pastime.meta} (opens in a new tab)`}
                    className="otc-link"
                  >
                    <GlowCard className="otc-tile is-link" glowColor="amber" customSize>
                      <TileBody pastime={pastime} />
                    </GlowCard>
                  </a>
                ) : (
                  <GlowCard className="otc-tile" glowColor="amber" customSize>
                    <TileBody pastime={pastime} />
                  </GlowCard>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
