// src/pages/Category.tsx
import { Link, useNavigate } from "react-router-dom";
import {
  PiShoppingCartBold,
  PiUsersBold,
  PiShareNetworkBold,
  PiRobotBold,
  PiChartLineUpBold,
  PiGearBold,
  PiSignOutBold,
} from "react-icons/pi";
import { useAuth } from "../auth/AuthContext";

export default function Category() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const tiles = [
    { id: "comercial",    title: "Gestión Comercial",                 subtitle: "Productos, Kits, Etiquetas, Listas",     icon: <PiShoppingCartBold className="sv-icon" /> },
    { id: "clientes",     title: "Gestión de Clientes y Proveedores", subtitle: "Clientes, Proveedores, Segmentos",       icon: <PiUsersBold className="sv-icon" /> },
    { id: "sucursales",   title: "Gestión de Sucursales y Usuarios",  subtitle: "Sucursales, Usuarios y Permisos",        icon: <PiShareNetworkBold className="sv-icon" /> },
    { id: "automatizacion",title:"Automatización e Inteligencia",     subtitle: "Bots, reglas y tareas automáticas",      icon: <PiRobotBold className="sv-icon" /> },
    { id: "analisis",      title:"Análisis Predictivo",                subtitle: "Indicadores y forecasting",              icon: <PiChartLineUpBold className="sv-icon" /> },
    { id: "config",        title:"Configuración General",              subtitle: "Preferencias del sistema",               icon: <PiGearBold className="sv-icon" /> },
  ];

  const handleLogout = () => {
    logout();          // borra sv_auth y contexto
    navigate("/login", { replace: true });
  };

  return (
    <main style={{ padding: 26 }}>
      <header className="sv-header">
        <div>
          <h1 style={{ margin: 0 }}>Bienvenido/a a Sistema de Ventas Chacon 001</h1>
          <div className="sv-kicker">Categorías</div>
        </div>

        <button className="sv-btn-outline" onClick={handleLogout} aria-label="Cerrar sesión">
          <PiSignOutBold /> Cerrar sesión
        </button>
      </header>

      <div className="sv-grid sv-stagger" style={{ marginTop: 14 }}>
        {tiles.map((t, idx) => (
          <Link
            key={t.id}
            to={`/subcategorias/${t.id}`}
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