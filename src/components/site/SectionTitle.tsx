import type { ReactNode } from "react";

export default function SectionTitle({
  index,
  label,
  children,
  mobileAction,
}: {
  index: string;
  label: string;
  children: ReactNode;
  mobileAction?: ReactNode;
}) {
  return (
    <div className="section-title reveal">
      <div className="title-row">
        <p className="eyebrow">
          <span>{index}</span>
          <span className="desktop-label">{label}</span>
        </p>
        <h2 className="mobile-heading">{label}</h2>
        {mobileAction}
      </div>
      <h2 className="desktop-heading">{children}</h2>
    </div>
  );
}
