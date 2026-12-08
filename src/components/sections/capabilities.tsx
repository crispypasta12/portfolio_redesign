"use client";

import { capabilities } from "@/content/capabilities";
import { Reveal, SectionHeading } from "@/components/ui/section-primitives";

export function Capabilities() {
  return (
    <section className="section page" id="capabilities">
      <SectionHeading
        label="// capabilities"
        title="What I Build"
        subtitle="Six service lines, from bare silicon to a unit you can hand a customer."
      />
      <ol className="capability-grid">
        {capabilities.map((capability, index) => (
          <li key={capability.id} className="capability-item">
            <Reveal delay={(index % 3) * 0.08} className="tech-reveal">
              <article className="tech-card capability-card" id={`capability-${capability.id}`}>
                <div className="tech-card-body">
                  <span className="mono-label capability-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{capability.title}</h3>
                  <p className="capability-outcome">{capability.outcome}</p>
                </div>
                <ul className="capability-list">
                  {capability.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {capability.link ? (
                  <a href={capability.link.href} className="inline-link capability-link">
                    {capability.link.label} →
                  </a>
                ) : null}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
