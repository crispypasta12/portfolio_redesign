"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  authorList,
  isLeadAuthor,
  isSelfAuthor,
  publicationStats,
  publications,
  type Publication,
  type ResearchArea,
} from "@/content/publications";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Reveal, SectionHeading } from "@/components/ui/section-primitives";

const areas: ResearchArea[] = ["Grid cybersecurity", "Firmware security", "Wireless & antennas", "Additive manufacturing"];

const areaClass: Record<ResearchArea, string> = {
  "Grid cybersecurity": "is-grid",
  "Firmware security": "is-firmware",
  "Wireless & antennas": "is-wireless",
  "Additive manufacturing": "is-additive",
};

function Authors({ authors }: { authors: string }) {
  const names = authorList(authors);
  return (
    <p className="pub-authors">
      {names.map((name, index) => (
        <span key={`${name}-${index}`}>
          {isSelfAuthor(name) ? <strong className="pub-author-self">{name}</strong> : name}
          {index < names.length - 1 ? ", " : ""}
        </span>
      ))}
    </p>
  );
}

function roleLabel(publication: Publication) {
  if (authorList(publication.authors).length === 1) return "Sole author";
  return isLeadAuthor(publication) ? "Lead author" : "Co-author";
}

function PublicationCard({
  publication,
  isOpen,
  onToggle,
}: {
  publication: Publication;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const detailId = `pub-detail-${publication.id}`;
  const isTopCited = publication.citations === publicationStats.maxCitations;
  const share =
    publication.citations !== null ? Math.max(4, (publication.citations / publicationStats.maxCitations) * 100) : 0;

  return (
    <GlowCard
      as="article"
      id={`pub-${publication.id}`}
      className={`pub-card ${areaClass[publication.area]}${isOpen ? " is-open" : ""}`}
      glowColor="amber"
      customSize
      aria-labelledby={`pub-title-${publication.id}`}
    >
      <div className="pub-year" aria-hidden="true">
        <span className="pub-year-number">{publication.year}</span>
        <span className="pub-year-venue">{publication.venueShort}</span>
      </div>

      <div className="pub-body">
        <div className="pub-chips">
          <span className="pub-chip pub-chip-area">
            <span className="pub-dot" aria-hidden="true" />
            {publication.area}
          </span>
          <span className={`pub-chip${isLeadAuthor(publication) ? " is-lead" : ""}`}>{roleLabel(publication)}</span>
          <span className="pub-chip">{publication.kind}</span>
          {isTopCited ? <span className="pub-chip is-top">Most cited</span> : null}
        </div>

        <h3 id={`pub-title-${publication.id}`} className="pub-title">
          {publication.title}
        </h3>
        <Authors authors={publication.authors} />
        <p className="pub-venue">
          {publication.venue}
          {publication.location ? (
            <>
              <span aria-hidden="true"> · </span>
              {publication.location}
            </>
          ) : null}
          <span className="sr-only">, {publication.year}</span>
        </p>

        {publication.highlight ? (
          <p className="pub-highlight">
            <span className="pub-highlight-label">Key result</span>
            {publication.highlight}
          </p>
        ) : null}

        <div className="pub-actions">
          <button
            type="button"
            className="pub-action pub-toggle"
            aria-expanded={isOpen}
            aria-controls={detailId}
            onClick={onToggle}
          >
            {isOpen ? "Hide abstract" : "Read abstract"}
            <span className="pub-chevron" aria-hidden="true" />
          </button>
          {publication.doi ? (
            <a
              href={publication.doi}
              target="_blank"
              rel="noreferrer"
              className="pub-action"
              aria-label={`View "${publication.shortTitle}" on IEEE Xplore (opens in a new tab)`}
            >
              IEEE Xplore ↗
            </a>
          ) : null}
          {publication.downloadUrl ? (
            <a href={publication.downloadUrl} download className="pub-action">
              {publication.downloadLabel ?? "Download"} ↓
            </a>
          ) : null}
        </div>

        <div id={detailId} className="pub-detail" hidden={!isOpen}>
          <p>{publication.abstract}</p>
          {publication.funding ? (
            <p className="pub-funding">
              <span className="pub-detail-label">Funding</span>
              {publication.funding}
            </p>
          ) : null}
          <div className="tag-row">
            {publication.keywords.map((keyword) => (
              <span key={keyword} className="tag">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="pub-cite">
        {publication.citations !== null ? (
          <>
            <span className="pub-cite-number">{publication.citations}</span>
            <span className="pub-cite-label">citations</span>
            <span className="pub-cite-meter" aria-hidden="true">
              <span style={{ width: `${share}%` }} />
            </span>
          </>
        ) : publication.kind === "Book chapter" ? (
          <>
            <span className="pub-cite-number is-doc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" />
                <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M9 8h7M9 11.5h5" />
              </svg>
            </span>
            <span className="pub-cite-label">forthcoming</span>
          </>
        ) : (
          <>
            <span className="pub-cite-number is-doc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M6 3h8l4 4v14H6V3Z" />
                <path d="M14 3v4h4M9 12h6M9 16h6" />
              </svg>
            </span>
            <span className="pub-cite-label">full text</span>
          </>
        )}
      </div>
    </GlowCard>
  );
}

export function Publications() {
  const reduceMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
  const [filter, setFilter] = useState<ResearchArea | "all">("all");

  const visible = filter === "all" ? publications : publications.filter((p) => p.area === filter);
  const charted = publications.filter((p) => p.citations !== null);

  const toggle = (id: string) =>
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const jumpTo = (id: string) => {
    setFilter("all");
    setOpenIds((current) => new Set(current).add(id));
    window.requestAnimationFrame(() => {
      const card = document.getElementById(`pub-${id}`);
      card?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      card?.querySelector<HTMLButtonElement>(".pub-toggle")?.focus({ preventScroll: true });
    });
  };

  const stats = [
    { value: publicationStats.totalCitations, label: "Citations", note: "Google Scholar" },
    { value: publicationStats.papers, label: "IEEE papers", note: "+ M.S. thesis" },
    { value: publicationStats.hIndex, label: "h-index", note: `${publicationStats.years}` },
    { value: publicationStats.i10Index, label: "i10-index", note: `First author on ${publicationStats.leadAuthored} of ${publicationStats.papers}` },
  ];

  return (
    <section className="section page" id="publications">
      <SectionHeading
        label="// research"
        title="Publications"
        subtitle="IEEE peer-reviewed research on smart-grid cybersecurity, firmware security, and wireless sensing"
      />

      <Reveal>
        <div className="pub-overview">
          <dl className="pub-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="pub-stat">
                <dt className="pub-stat-label">{stat.label}</dt>
                <dd className="pub-stat-value">{stat.value}</dd>
                <dd className="pub-stat-note">{stat.note}</dd>
              </div>
            ))}
          </dl>

          <figure className="pub-chart">
            <figcaption className="pub-chart-caption">
              <span>Citations by paper</span>
              <span className="pub-chart-hint">Select a bar to open the paper</span>
            </figcaption>
            <ol className="pub-chart-list">
              {charted.map((publication, index) => {
                const width = ((publication.citations ?? 0) / publicationStats.maxCitations) * 100;
                return (
                  <li key={publication.id} style={{ "--i": index } as React.CSSProperties}>
                    <button
                      type="button"
                      className={`pub-bar ${areaClass[publication.area]}`}
                      onClick={() => jumpTo(publication.id)}
                      aria-label={`${publication.title}, ${publication.citations} citations. Open paper.`}
                    >
                      <span className="pub-bar-label">
                        {publication.shortTitle}
                        <span className="pub-bar-venue">
                          {publication.venueShort} {publication.year}
                        </span>
                      </span>
                      <span className="pub-bar-track" aria-hidden="true">
                        <span className="pub-bar-fill" style={{ "--w": `${width}%` } as React.CSSProperties} />
                      </span>
                      <span className="pub-bar-value" aria-hidden="true">
                        {publication.citations}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </figure>
        </div>
      </Reveal>

      <div className="pub-filters" role="group" aria-label="Filter by research area">
        <button
          type="button"
          className="pub-filter"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          All <span className="pub-filter-count">{publications.length}</span>
        </button>
        {areas.map((area) => (
          <button
            key={area}
            type="button"
            className={`pub-filter ${areaClass[area]}`}
            aria-pressed={filter === area}
            onClick={() => setFilter(area)}
          >
            <span className="pub-dot" aria-hidden="true" />
            {area}
            <span className="pub-filter-count">{publications.filter((p) => p.area === area).length}</span>
          </button>
        ))}
      </div>

      <ol className="pub-list">
        {visible.map((publication, index) => (
          <li key={publication.id}>
            <Reveal delay={Math.min(index, 4) * 0.05}>
              <PublicationCard
                publication={publication}
                isOpen={openIds.has(publication.id)}
                onToggle={() => toggle(publication.id)}
              />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
