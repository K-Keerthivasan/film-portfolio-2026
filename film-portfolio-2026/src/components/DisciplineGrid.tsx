import Link from "next/link";
import { ArrowUpRight, Boxes, Clapperboard, Share2, Wand2, Workflow } from "lucide-react";
import { disciplines } from "@/data/disciplines";

const iconFor = {
  social: Share2,
  content: Clapperboard,
  vfx: Wand2,
  game: Boxes,
  automation: Workflow,
} as const;

export default function DisciplineGrid() {
  return (
    <div className="discipline-grid">
      {disciplines.map((discipline) => {
        const Icon = iconFor[discipline.id as keyof typeof iconFor] ?? Clapperboard;

        return (
          <Link
            key={discipline.id}
            href={`/gallery?focus=${encodeURIComponent(discipline.category)}`}
            className="discipline-card"
            style={{ "--card-accent": discipline.accent } as React.CSSProperties}
          >
            <span className="discipline-icon" aria-hidden="true">
              <Icon className="icon icon-md" />
            </span>
            <p className="discipline-label">{discipline.label}</p>
            <h3 className="discipline-headline">{discipline.headline}</h3>
            <p className="discipline-body">{discipline.description}</p>
            <div className="discipline-tools">
              {discipline.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <span className="discipline-cta">
              See the work
              <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
