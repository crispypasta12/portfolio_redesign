"use client";

import { fabricationClientWork, fabricationIntro, printSphere } from "@/content/fabrication";
import { MediaSlot } from "@/components/media/media-slot";
import { Reveal, SectionHeading } from "@/components/ui/section-primitives";

function TagRow({ tags }: { tags: string[] }) {
  return (
    <div className="tag-row">
      {tags.map((tag) => (
        <span key={tag} className="tag">
          {tag}
        </span>
      ))}
    </div>
  );
}

export function Fabrication() {
  return (
    <section className="section page" id="fabrication">
      <SectionHeading
        label="// fabrication"
        title="Hardware & Fabrication"
        subtitle="Firmware is half a device. I design and produce the other half."
      />

      <Reveal>
        <div className="fab-intro">
          <div className="fab-intro-copy">
            <p>{fabricationIntro.paragraph}</p>
            <a href="#capability-enclosure" className="inline-link">
              Service line 06: Enclosure Design &amp; Small-Batch Production →
            </a>
          </div>
          <div className="fab-intro-media">
            {fabricationIntro.mediaIds.map((id) => (
              <MediaSlot key={id} id={id} />
            ))}
          </div>
        </div>
      </Reveal>

      <h3 className="fab-subhead">Client work</h3>
      <div className="fab-client-grid">
        {fabricationClientWork.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08} className="tech-reveal">
            <article className="tech-card fab-card">
              <MediaSlot id={project.mediaId} />
              <div className="tech-card-body">
                <h4>{project.title}</h4>
                {project.client ? <p className="fab-client">Client: {project.client}</p> : null}
                <p>{project.summary}</p>
              </div>
              <TagRow tags={project.tags} />
            </article>
          </Reveal>
        ))}
      </div>

      <h3 className="fab-subhead">Where it meets firmware</h3>
      <Reveal>
        <article className="tech-card fab-card fab-feature">
          <MediaSlot id={printSphere.mediaId} />
          <div className="fab-feature-copy">
            <div className="tech-card-body">
              <span className="mono-label">Firmware + hardware + enclosure</span>
              <h4>{printSphere.title}</h4>
              <p>{printSphere.summary}</p>
            </div>
            <TagRow tags={printSphere.tags} />
          </div>
        </article>
      </Reveal>
    </section>
  );
}
