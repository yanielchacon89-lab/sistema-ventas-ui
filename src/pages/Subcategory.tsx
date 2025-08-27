// src/pages/Subcategory.tsx
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  PiStorefrontBold,
  PiStackBold,
  PiTagBold,
  PiGaugeBold,
  PiUsersThreeBold,
  PiBuildingsBold,
  PiUserGearBold,
  PiRobotBold,
  PiChartLineUpBold,
  PiGearBold,
  PiArrowLeftBold,
} from "react-icons/pi";

type Tile = { id: string; title: string; subtitle: string; to: string; icon: JSX.Element };

const MAP: Record<string, { name: string; tiles: Tile[] }> = {
  comercial: {
    name: "Gestión Comercial",
    tiles: [
      { id: "prod", title: "Productos", subtitle: "Alta y gestión de artículos", to: "#", icon: <PiStorefrontBold className="sv-icon" /> },
      { id: "kits", title: "Kits y Combos", subtitle: "Arma combos y packs", to: "#", icon: <PiStackBold className="sv-icon" /> },
      { id: "tags", title: "Etiquetas", subtitle: "Chips como Oferta/Nuevo", to: "#", icon: <PiTagBold className="sv-icon" /> },
      { id: "listas", title: "Listas de Precios", subtitle: "Minorista/Mayorista", to: "#", icon: <PiGaugeBold className="sv-icon" /> },
    ],
  },
  clientes: {
    name: "Clientes y Proveedores",
    tiles: [
      { id: "cli", title: "Clientes", subtitle: "Altas, edición y segmentos", to: "#", icon: <PiUsersThreeBold className="sv-icon" /> },
      { id: "prov", title: "Proveedores", subtitle: "Abastecimiento y acuerdos", to: "#", icon: <PiStorefrontBold className="sv-icon" /> },
      { id: "seg", title: "Segmentos", subtitle: "Agrupación inteligente", to: "#", icon: <PiTagBold className="sv-icon" /> },
    ],
  },
  sucursales: {
    name: "Sucursales y Usuarios",
    tiles: [
      { id: "suc", title: "Sucursales", subtitle: "Almacenes y PDV", to: "#", icon: <PiBuildingsBold className="sv-icon" /> },
      { id: "usr", title: "Usuarios", subtitle: "Cuentas y permisos", to: "#", icon: <PiUserGearBold className="sv-icon" /> },
    ],
  },
  automatizacion: {
    name: "Automatización e Inteligencia",
    tiles: [{ id: "bots", title: "Bots / Reglas", subtitle: "Tareas programadas", to: "#", icon: <PiRobotBold className="sv-icon" /> }],
  },
  analisis: {
    name: "Análisis Predictivo",
    tiles: [{ id: "kpi", title: "Indicadores y Reportes", subtitle: "KPI, ABC, forecasting", to: "#", icon: <PiChartLineUpBold className="sv-icon" /> }],
  },
  config: {
    name: "Configuración General",
    tiles: [{ id: "cfg", title: "Parámetros del Sistema", subtitle: "Preferencias y ajustes", to: "#", icon: <PiGearBold className="sv-icon" /> }],
  },
};

export default function Subcategory() {
  const { categoryId = "" } = useParams();
  const navigate = useNavigate();

  const section = MAP[categoryId] ?? { name: "Subcategorías", tiles: [] };

  return (
    <main style={{ padding: 26 }}>
      <header className="sv-header">
        <div>
          <h1 style={{ margin: 0 }}>
            Subcategorías · <span style={{ color: "var(--sv-electric)" }}>{section.name}</span>
          </h1>
        </div>

        <button className="sv-btn-outline" onClick={() => navigate(-1)}>
          <PiArrowLeftBold /> Volver
        </button>
      </header>

      <div className="sv-grid sv-stagger" style={{ marginTop: 14 }}>
        {section.tiles.map((t, idx) => (
          <Link
            key={t.id}
            to={t.to}
            className="sv-stagger-item"
            style={{ ["--i" as any]: idx }}
          >
            <div className="sv-card" style={{ display: "grid", gap: 8 }}>
              {t.icon}
              <div className="sv-text">
                <span className="sv-title">{t.title}</span>
                <span className="sv-subtitle">{t.subtitle}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}