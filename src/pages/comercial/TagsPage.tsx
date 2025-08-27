// src/pages/comercial/TagsPage.tsx
import PageHeader from "../../components/PageHeader";
import { PiPlusBold } from "react-icons/pi";

export default function TagsPage() {
  return (
    <main style={{ padding: 26 }}>
      <PageHeader
        title="Etiquetas"
        breadcrumb={<>Gestión Comercial / <span style={{ color: "var(--sv-electric)" }}>Etiquetas</span></>}
        actions={<button className="sv-btn-outline"><PiPlusBold /> Nueva etiqueta (mock)</button>}
      />
      <div className="sv-grid sv-stagger">
        <div className="sv-stagger-item" style={{ ["--i" as any]: 0 }}>
          <div className="sv-card" style={{ display: "grid", gap: 8 }}>
            <div className="sv-text">
              <span className="sv-title">Etiquetas (demo)</span>
              <span className="sv-subtitle">Crea y asigna colores a tus etiquetas.</span>
            </div>
            <div style={{ color: "var(--sv-muted)" }}>
              Aquí tendrás CRUD de etiquetas y asignación masiva desde productos.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}