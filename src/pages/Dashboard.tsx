import IconTile from "../components/IconTile";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  PiShoppingCartSimpleBold,
  PiUsersBold,
  PiGitBranchBold,
  PiRobotBold,
  PiTrendUpBold,
  PiGearSixBold,
  PiSignOutBold,
} from "react-icons/pi";

export default function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const items = [
    { to: "/subcategorias/comercial",      subtitle: "Gestión",  title: "Gestión Comercial",                  icon: <PiShoppingCartSimpleBold /> },
    { to: "/subcategorias/clientes",       subtitle: "Gestión",  title: "Gestión de Clientes y Proveedores",  icon: <PiUsersBold /> },
    { to: "/subcategorias/sucursales",     subtitle: "Gestión",  title: "Gestión de Sucursales y Usuarios",   icon: <PiGitBranchBold /> },
    { to: "/subcategorias/automatizacion", subtitle: "Autom",    title: "Automatización e Inteligencia",      icon: <PiRobotBold /> },
    { to: "/subcategorias/analisis",       subtitle: "Análisis", title: "Análisis Predictivo",                icon: <PiTrendUpBold /> },
    { to: "/subcategorias/config",         subtitle: "Config",   title: "Configuración General",              icon: <PiGearSixBold /> },
  ];

  return (
    <main style={{ padding: "26px" }}>
      <div className="sv-header">
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900 }}>
          Bienvenido/a a Sistema de Ventas Chacon 001
        </h1>
        <button className="sv-btn-outline" onClick={handleLogout} aria-label="Volver al Login">
          <PiSignOutBold /> Volver al Login
        </button>
      </div>

      <h2 className="sv-section-title">Categorías</h2>

      <div className="sv-grid sv-stagger">
        {items.map((it, i) => (
          <div className="sv-stagger-item" style={{ ["--i" as any]: i }} key={it.to}>
            <IconTile to={it.to} subtitle={it.subtitle} title={it.title} icon={it.icon} />
          </div>
        ))}
      </div>
    </main>
  );
}