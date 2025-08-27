// src/pages/comercial/KitsCombos.tsx
import PageHeader from "../../components/PageHeader";
import { Link } from "react-router-dom";
import { PiPlusBold } from "react-icons/pi";

export default function KitsCombos() {
  return (
    <main style={{ padding: 26 }}>
      <PageHeader
        title="Kits y Combos"
        breadcrumb={<>Gestión Comercial / <span style={{ color: "var(--sv-electric)" }}>Kits y Combos</span></>}
        actions={<button className="sv-btn-outline"><PiPlusBold /> Nuevo kit (mock)</button>}
      />
      <div className="sv-grid sv-stagger">
        <div className="sv-stagger-item" style={{ ["--i" as any]: 0 }}>
          <div className="sv-card" style={{ display: "grid", gap: 8 }}>
            <div className="sv-text">
              <span className="sv-title">Kits (demo)</span>
              <span className="sv-subtitle">Constructor visual y política de precio.</span>
            </div>
            <div style={{ color: "var(--sv-muted)" }}>
              Aquí irán: buscador de productos, tabla de componentes, precio final y vista previa.
            </div>
            <Link to="/comercial/productos" className="sv-btn-outline" style={{ width: "fit-content" }}>
              Ver productos
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}