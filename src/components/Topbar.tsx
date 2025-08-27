export default function Topbar() {
  return (
    <header className="h-14 bg-[#0B1029]/40 backdrop-blur border-b border-border px-4 flex items-center justify-between">
      <div className="text-sm text-muted">
        Bienvenido/a a <span className="text-text font-medium">Sistema de Ventas Chacon 001</span>
      </div>
      <div className="flex items-center gap-3">
        <input
          placeholder="Buscar..."
          className="h-9 px-3 rounded-md bg-[#0c131d] border border-[#1a2736] outline-none focus:border-primary text-sm"
        />
        <div className="w-9 h-9 rounded-full bg-primary/25 border border-primary/40 grid place-items-center">
          🧑
        </div>
      </div>
    </header>
  );
}