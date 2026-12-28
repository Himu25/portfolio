import type { ReactNode } from "react";

export default function SectionTitle({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="section-title reveal">
      <p className="eyebrow">
        <span>{index}</span>
        {label}
      </p>
      <h2>{children}</h2>
    </div>
  );
}
