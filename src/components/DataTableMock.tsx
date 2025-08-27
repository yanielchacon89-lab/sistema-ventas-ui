// src/components/DataTableMock.tsx
import { useMemo, useState } from "react";

type Column<T> = { key: keyof T | string; header: string; render?: (row: T) => React.ReactNode; width?: number | string; };
type Props<T> = { data: T[]; columns: Column<T>[]; onSearch?: (q: string) => void; searchPlaceholder?: string; rightActions?: React.ReactNode; };

export default function DataTableMock<T extends { id: string | number }>({
  data, columns, onSearch, searchPlaceholder = "Buscar...", rightActions,
}: Props<T>) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    if (!q) return data;
    const needle = q.toLowerCase();
    return data.filter((row) => Object.values(row).some((v) => String(v).toLowerCase().includes(needle)));
  }, [data, q]);

  return (
    <div className="sv-card" style={{ display: "block" }}>
      <div style={{ display: "flex", gap: 12, justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <input className="sv-input" value={q} onChange={(e) => { setQ(e.target.value); onSearch?.(e.target.value); }} placeholder={searchPlaceholder} style={{ maxWidth: 320 }} />
        {rightActions}
      </div>

      <div className="sv-stagger">
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderSpacing: 0 }}>
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={String(c.key)} style={{ textAlign: "left", padding: "10px 12px", color: "var(--sv-muted)", fontWeight: 600, width: c.width }}>
                    {c.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <tr key={row.id} className="sv-stagger-item" style={{ ["--i" as any]: i }}>
                  {columns.map((c) => (
                    <td key={String(c.key)} style={{ padding: "12px" }}>
                      {c.render ? c.render(row) : String((row as any)[c.key])}
                    </td>
                  ))}
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={columns.length} style={{ padding: 16, color: "var(--sv-muted)" }}>
                    Sin resultados…
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}