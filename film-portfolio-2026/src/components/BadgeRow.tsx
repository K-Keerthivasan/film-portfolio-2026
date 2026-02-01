import type { ReactNode } from "react";

type BadgeRowProps = {
  items: string[];
  variant?: "primary" | "secondary";
  iconMap?: Record<string, ReactNode>;
};

export default function BadgeRow({
  items,
  variant = "primary",
  iconMap,
}: BadgeRowProps) {
  return (
    <div className="badge-row">
      {items.map((item) => (
        <span
          key={item}
          className={`badge ${variant === "secondary" ? "secondary" : ""}`}
        >
          {iconMap?.[item] ? (
            <span className="badge-icon">{iconMap[item]}</span>
          ) : null}
          <span>{item}</span>
        </span>
      ))}
    </div>
  );
}
