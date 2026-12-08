"use client";

import { capabilities, type CapabilityIcon } from "@/content/capabilities";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Reveal, SectionHeading } from "@/components/ui/section-primitives";

const iconPaths: Record<CapabilityIcon, React.ReactNode> = {
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <rect x="10" y="10" width="4" height="4" rx="0.5" />
      <path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3" />
    </>
  ),
  signal: (
    <>
      <circle cx="12" cy="12" r="1.6" />
      <path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.4 10.1 4 4 0 0 0 7 18Z" />
      <path d="M12 15.5v-5M9.8 12.6 12 10.4l2.2 2.2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 19 6v5.5c0 4.3-3 7.7-7 9.5-4-1.8-7-5.2-7-9.5V6l7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  test: (
    <>
      <path d="M3 12h3l2-5 3 10 2.5-7 1.5 2H21" />
      <path d="M3 20h18" />
    </>
  ),
  box: (
    <>
      <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Z" />
      <path d="M3.5 7 12 11.5 20.5 7M12 11.5v10" />
    </>
  ),
};

function CapabilityGlyph({ icon }: { icon: CapabilityIcon }) {
  return (
    <span className="capability-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">{iconPaths[icon]}</svg>
    </span>
  );
}

export function Capabilities() {
  return (
    <section className="section page" id="capabilities">
      <SectionHeading
        label="// capabilities"
        title="What I Build"
        subtitle="Six service lines, from bare silicon to a unit you can hand a customer."
      />

      <Reveal>
        <nav className="capability-rail" aria-label="Service lines, from silicon to enclosure">
          <ol>
            {capabilities.map((capability, index) => (
              <li key={capability.id}>
                <a href={`#capability-${capability.id}`} className="capability-rail-step">
                  <span className="capability-rail-index">{String(index + 1).padStart(2, "0")}</span>
                  {capability.layer}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Reveal>

      <ol className="capability-grid">
        {capabilities.map((capability, index) => (
          <li key={capability.id} className="capability-item">
            <Reveal delay={(index % 2) * 0.08} className="tech-reveal">
              <GlowCard
                as="article"
                className="capability-card"
                glowColor="amber"
                customSize
                id={`capability-${capability.id}`}
                aria-labelledby={`capability-${capability.id}-title`}
              >
                <header className="capability-head">
                  <CapabilityGlyph icon={capability.icon} />
                  <div className="capability-meta">
                    <span className="capability-index">
                      {String(index + 1).padStart(2, "0")} / {capability.layer}
                    </span>
                    <h3 id={`capability-${capability.id}-title`}>{capability.title}</h3>
                  </div>
                </header>

                <p className="capability-outcome">{capability.outcome}</p>

                <div className="capability-block">
                  <h4 className="capability-block-label">What&apos;s included</h4>
                  <ul className="capability-list">
                    {capability.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="capability-block">
                  <h4 className="capability-block-label">You get</h4>
                  <ul className="capability-deliverables">
                    {capability.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="tag-row capability-tools" aria-label="Tools">
                  {capability.tools.map((tool) => (
                    <span key={tool} className="tag">
                      {tool}
                    </span>
                  ))}
                </div>

                <footer className="capability-proof">
                  <span className="capability-proof-label">Proven by</span>
                  <p>{capability.proof.text}</p>
                  <a
                    href={capability.proof.href}
                    className="inline-link capability-link"
                    {...(capability.proof.external
                      ? {
                          target: "_blank",
                          rel: "noreferrer",
                          "aria-label": `${capability.proof.label} (opens in a new tab)`,
                        }
                      : {})}
                  >
                    {capability.proof.label} {capability.proof.external ? "↗" : "→"}
                  </a>
                </footer>
              </GlowCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
