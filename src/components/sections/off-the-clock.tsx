"use client";

import { Reveal } from "@/components/ui/section-primitives";

type Pastime = { title: string; icon: React.ReactNode };

const pastimes: Pastime[] = [
  {
    title: "Music",
    icon: <path d="M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />,
  },
  {
    title: "Photography",
    icon: (
      <>
        <path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
        <circle cx="12" cy="13" r="4" />
      </>
    ),
  },
  {
    title: "Traveling",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
  },
  {
    title: "Gaming",
    icon: (
      <>
        <path d="M7 8h10a4 4 0 0 1 4 4l.6 4.2a2 2 0 0 1-3.5 1.6L16 15H8l-2.1 2.8a2 2 0 0 1-3.5-1.6L3 12a4 4 0 0 1 4-4Z" />
        <path d="M8 10.5v3M6.5 12h3M15.5 11h.01M17.5 13h.01" />
      </>
    ),
  },
  {
    title: "Guitar Rig",
    icon: (
      <>
        <path d="m19 2 3 3-6.5 6.5M15.5 8.5l-4.7 4.7" />
        <path d="M10.8 13.2a3.5 3.5 0 0 0-5 .6L3.2 17a2.6 2.6 0 0 0 3.8 3.8l3.2-2.6a3.5 3.5 0 0 0 .6-5Z" />
        <path d="M7 16.5h.01" />
      </>
    ),
  },
];

/** Compact one-row strip below the closing CTA. Keeps the legacy #hobbies anchor. */
export function OffTheClock() {
  return (
    <section className="page off-the-clock" id="hobbies" aria-labelledby="off-the-clock-title">
      <Reveal>
        <div className="off-the-clock-inner">
          <div className="off-the-clock-head">
            <span className="section-label">{"// off the clock"}</span>
            <h2 id="off-the-clock-title" className="off-the-clock-title">
              Off the clock
            </h2>
          </div>
          <ul className="off-the-clock-list">
            {pastimes.map((pastime) => (
              <li key={pastime.title} className="off-the-clock-item">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {pastime.icon}
                </svg>
                {pastime.title}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
