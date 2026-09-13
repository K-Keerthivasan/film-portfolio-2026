import { ArrowUpRight, Radio } from "lucide-react";
import type { ManagedPage } from "@/data/projects";

type ManagedPagesProps = {
  pages: ManagedPage[];
};

export default function ManagedPages({ pages }: ManagedPagesProps) {
  if (!pages.length) return null;

  return (
    <div className="managed-grid">
      {pages.map((page) => {
        const style = { "--card-accent": page.accent } as React.CSSProperties;

        const inner = (
          <>
            <div className="managed-head">
              <span className="managed-live">
                <Radio className="icon icon-sm" aria-hidden="true" />
                Managing
              </span>
              <span className="managed-platform">{page.platform}</span>
            </div>

            <h3 className="managed-name">{page.name}</h3>
            {page.handle ? <p className="managed-handle">{page.handle}</p> : null}
            {page.focus ? <p className="managed-focus">{page.focus}</p> : null}
            {page.description ? (
              <p className="managed-body">{page.description}</p>
            ) : null}

            {page.services.length ? (
              <ul className="managed-services">
                {page.services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            ) : null}

            <div className="managed-foot">
              <span>{page.since ? `Since ${page.since}` : ""}</span>
              {page.url ? (
                <span className="managed-link-hint">
                  Visit page
                  <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
                </span>
              ) : null}
            </div>
          </>
        );

        return page.url ? (
          <a
            key={page.slug}
            className="managed-card"
            style={style}
            href={page.url}
            target="_blank"
            rel="noreferrer"
          >
            {inner}
          </a>
        ) : (
          <article key={page.slug} className="managed-card is-static" style={style}>
            {inner}
          </article>
        );
      })}
    </div>
  );
}
