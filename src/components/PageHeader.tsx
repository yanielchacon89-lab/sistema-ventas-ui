// src/components/PageHeader.tsx
import { ReactNode } from "react";

type Props = { title: string; breadcrumb?: ReactNode; actions?: ReactNode; };

export default function PageHeader({ title, breadcrumb, actions }: Props) {
  return (
    <div className="sv-header">
      <div style={{ display: "grid" }}>
        {breadcrumb && (
          <div style={{ color: "var(--sv-muted)", fontSize: ".9rem", marginBottom: 6 }}>
            {breadcrumb}
          </div>
        )}
        <h2 className="sv-section-title" style={{ margin: 0 }}>{title}</h2>
      </div>
      <div>{actions}</div>
    </div>
  );
}