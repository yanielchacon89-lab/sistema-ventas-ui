import type { LucideIcon } from "lucide-react";
import { ShoppingCart, Users, Building2, Bot, LineChart, Settings } from "lucide-react";

export type ModuleItem = {
  title: string;
  subtitle: string;
  path: string;
  icon: LucideIcon;
};

export const modules: ModuleItem[] = [
  { title: "Gestión", subtitle: "Gestión Comercial", path: "/gestion-comercial", icon: ShoppingCart },
  { title: "Gestión", subtitle: "Gestión de Clientes y Proveedores", path: "/gestion-clientes", icon: Users },
  { title: "Gestión", subtitle: "Gestión de Sucursales y Usuarios", path: "/gestion-sucursales", icon: Building2 },
  { title: "Autom",   subtitle: "Automatización e Inteligencia",     path: "/automatizacion",     icon: Bot },
  { title: "Análisis",subtitle: "Análisis Predictivo",               path: "/analisis",           icon: LineChart },
  { title: "Config",  subtitle: "Configuración General",             path: "/configuracion",      icon: Settings },
];

export const CATEGORIES = modules;
export default modules;