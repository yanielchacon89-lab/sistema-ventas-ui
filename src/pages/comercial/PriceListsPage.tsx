// src/pages/comercial/PriceListsPage.tsx
import PageHeader from "../../components/PageHeader";
import { PiPlusBold } from "react-icons/pi";

export default function PriceListsPage() {
  return (
    <main style={{ padding: 26 }}>
      <PageHeader
        title="Listas de precios"
        breadcrumb={<>Gestión Comercial / <span style={{ color: "var(--sv-electric)" }}>Listas de precios</span></>}
        actions={<button className="sv-btn-outline"><PiPlusBold /> Nueva lista (mock)</button>}
      />
      <div className="sv-grid sv-stagger">
        <div className="sv-stagger-item" style={{ ["--i" as any]: 0 }}>
          <div className="sv-card" style={{ display: "grid", gap: 8 }}>
            <div className="sv-text">
              <span className="sv-title">Editor de reglas (demo)</span>
              <span className="sv-subtitle">Ámbito, tipo, volúmenes, fechas y canal.</span>
            </div>
            <div style={{ color: "var(--sv-muted)" }}>
              Incluiremos una vista de <b>precios de ejemplo</b> para simular el cálculo y mostrar qué regla aplicó.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}