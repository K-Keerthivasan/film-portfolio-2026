import type { ExperienceItem } from "@/data/resume";
import { Building2, Calendar, CheckCircle2 } from "lucide-react";

type TimelineProps = {
  entries: ExperienceItem[];
};

export default function Timeline({ entries }: TimelineProps) {
  return (
    <div className="timeline roadmap">
      {entries.map((entry) => (
        <article key={`${entry.role}-${entry.company}`} className="timeline-item">
          <div className="timeline-marker" aria-hidden="true" />
          <div className="timeline-content">
            <h3>{entry.role}</h3>
            <p className="timeline-meta">
              <span className="meta-item">
                <Building2 className="icon icon-sm" aria-hidden="true" />
                <span>{entry.company}</span>
              </span>
              <span className="meta-item">
                <Calendar className="icon icon-sm" aria-hidden="true" />
                <span>{entry.time}</span>
              </span>
            </p>
            <ul className="list-with-icons">
              {entry.bullets.map((bullet) => (
                <li key={bullet}>
                  <CheckCircle2 className="icon icon-sm icon-muted" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
