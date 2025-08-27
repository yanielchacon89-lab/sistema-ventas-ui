export default function Pos() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-4">
      <div className="bg-surface/90 border border-border rounded-lg p-4 shadow-soft min-h-[360px]">
        <div className="text-sm font-medium mb-3">Buscar producto</div>
        <input
          placeholder="Código de barras o nombre…"
          className="w-full h-11 px-3 rounded-md bg-[#0c131d] border border-[#1a2736] outline-none focus:border-primary"
        />
        <div className="text-muted text-sm mt-3">Pronto: resultados.</div>
      </div>
      <div className="bg-surface/90 border border-border rounded-lg p-4 shadow-soft min-h-[360px]">
        <div className="text-sm font-medium mb-3">Ticket en curso</div>
        <div className="text-muted text-sm">Pronto: líneas de ticket.</div>
        <button
          className="mt-4 w-full h-12 rounded-md text-white font-medium border border-[#0f6a92]
                     bg-gradient-to-r from-primary to-primaryDim hover:from-[#05b3ff] hover:to-[#1280ad]"
        >
          Cobrar
        </button>
      </div>
    </div>
  );
}