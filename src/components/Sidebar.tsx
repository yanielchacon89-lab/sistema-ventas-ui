import { NavLink } from "react-router-dom";
import {
  Home,
  ShoppingCart,
  Users,
  Building2,
  Bot,
  LineChart,
  Settings,
} from "lucide-react";

const navItems = [
  { to: "/", label: "Inicio", icon: Home },
  { to: "/gestion-comercial", label: "Comercial", icon: ShoppingCart },
  { to: "/gestion-clientes", label: "Clientes", icon: Users },
  { to: "/gestion-sucursales", label: "Sucursales", icon: Building2 },
  { to: "/automatizacion", label: "Automatización", icon: Bot },
  { to: "/analisis", label: "Análisis", icon: LineChart },
  { to: "/configuracion", label: "Config", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-60 flex-col bg-[#0c1220] border-r border-white/5">
      <div className="px-6 py-6 text-lg font-bold text-white">
        Sistema Ventas
      </div>
      <nav className="flex flex-col gap-1 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all",
                  "text-zinc-400 hover:text-orange-400 hover:bg-orange-500/10",
                  isActive
                    ? "text-orange-400 bg-orange-500/10 ring-1 ring-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.6)]"
                    : "ring-1 ring-transparent",
                ].join(" ")
              }
            >
              <Icon className="h-5 w-5" strokeWidth={2} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}