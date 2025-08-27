import { Outlet, useNavigate } from "react-router-dom";

export default function Shell() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex bg-background text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-background-card border-r border-white/10 flex flex-col">
        <div className="px-6 py-4 border-b border-white/10">
          <h1 className="text-lg font-bold text-primary">Chacon 001</h1>
          <p className="text-xs text-white/50">Sistema de Ventas</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => nav("/")}
            className="w-full text-left px-3 py-2 rounded-md hover:bg-white/5 transition"
          >
            Dashboard
          </button>
          <button
            onClick={() => nav("/category/gestion-comercial")}
            className="w-full text-left px-3 py-2 rounded-md hover:bg-white/5 transition"
          >
            Gestión Comercial
          </button>
          <button
            onClick={() => nav("/category/configuracion")}
            className="w-full text-left px-3 py-2 rounded-md hover:bg-white/5 transition"
          >
            Configuración
          </button>
        </nav>

        <div className="px-4 py-3 border-t border-white/10 text-xs text-white/50">
          © {new Date().getFullYear()} Sistema de Ventas
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-14 bg-background-card border-b border-white/10 px-6 flex items-center justify-between">
          <div className="text-sm text-white/60">
            Bienvenido/a, <span className="text-accent font-medium">Usuario</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              placeholder="Buscar..."
              className="input h-9 w-56"
            />
            <div className="w-9 h-9 rounded-full bg-primary text-background grid place-items-center font-bold">
              U
            </div>
          </div>
        </header>

        {/* Content area */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}