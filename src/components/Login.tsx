import { useEffect, useState } from "react";

type Props = {
  welcome?: string;
  onSubmit?: (user: { username: string; password: string; remember: boolean }) => void;
};

export default function Login({
  welcome = "Bienvenido/a, por favor inicia sesión para continuar",
  onSubmit,
}: Props) {
  const appName = "Sistema de Ventas Chacon 001";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  // errores por campo
  const [uErr, setUErr] = useState<string | null>(null);
  const [pErr, setPErr] = useState<string | null>(null);

  // indicador de Caps Lock
  const [capsOn, setCapsOn] = useState(false);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => setCapsOn(e.getModifierState?.("CapsLock") ?? false);
    window.addEventListener("keydown", handler);
    window.addEventListener("keyup", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      window.removeEventListener("keyup", handler);
    };
  }, []);

  const validate = () => {
    let ok = true;
    setUErr(null);
    setPErr(null);

    if (!username.trim()) {
      setUErr("Ingresa tu usuario.");
      ok = false;
    }
    if (!password.trim()) {
      setPErr("Ingresa tu contraseña.");
      ok = false;
    } else if (password.length < 4) {
      setPErr("La contraseña debe tener al menos 4 caracteres.");
      ok = false;
    }
    return ok;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      // simulación: aquí conectaremos BD/API
      await new Promise((r) => setTimeout(r, 450));
      onSubmit?.({ username, password, remember });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface/90 backdrop-blur-md p-8 rounded-2xl border border-border shadow-lift w-[480px]">
      {/* Encabezado */}
      <div className="mb-5">
        <h1 className="text-2xl font-semibold tracking-tight">{appName}</h1>
        <p className="text-sm text-muted mt-1">{welcome}</p>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Usuario */}
        <div>
          <label className="block text-sm text-muted mb-1">Usuario</label>
          <div className="relative">
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ej: admin"
              autoComplete="username"
              className={`w-full h-12 px-3 pr-10 rounded-md bg-[#0c131d] border outline-none transition
                ${uErr ? "border-[#d44] focus:border-[#ff6b6b] ring-2 ring-[#ff6b6b33]" : "border-[#1a2736] focus:border-primary ring-2 ring-primary/20"}`}
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 opacity-60">👤</span>
          </div>
          {uErr && <p className="mt-1 text-xs text-red-300">{uErr}</p>}
        </div>

        {/* Contraseña */}
        <div>
          <label className="block text-sm text-muted mb-1">Contraseña</label>
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className={`w-full h-12 px-3 pr-20 rounded-md bg-[#0c131d] border outline-none transition
                ${pErr ? "border-[#d44] focus:border-[#ff6b6b] ring-2 ring-[#ff6b6b33]" : "border-[#1a2736] focus:border-primary ring-2 ring-primary/20"}`}
              onKeyDown={(e) => setCapsOn(e.getModifierState?.("CapsLock") ?? false)}
              onKeyUp={(e) => setCapsOn(e.getModifierState?.("CapsLock") ?? false)}
            />
            <button
              type="button"
              onClick={() => setShowPass((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded
                         bg-[#111a24] border border-[#1a2736] hover:bg-[#152233] transition"
              aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
              title={showPass ? "Ocultar" : "Mostrar"}
            >
              {showPass ? "Ocultar" : "Ver"}
            </button>
          </div>
          {capsOn && !showPass && (
            <p className="mt-1 text-xs text-warning">Aviso: Caps Lock activado.</p>
          )}
          {pErr && <p className="mt-1 text-xs text-red-300">{pErr}</p>}
        </div>

        {/* Recordarme + enlace */}
        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center gap-2 select-none">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="accent-[#00A2FF]"
            />
            <span className="text-muted">Recordarme</span>
          </label>
          <a href="#" onClick={(e) => e.preventDefault()} className="text-primary hover:underline">
            ¿Olvidaste tu contraseña?
          </a>
        </div>

        {/* Botón */}
        <button
          type="submit"
          disabled={loading}
          className="group relative w-full h-12 rounded-md text-white font-medium border border-[#0f6a92]
                     bg-gradient-to-r from-primary to-primaryDim
                     hover:from-[#05b3ff] hover:to-[#1280ad]
                     focus:outline-none focus:ring-4 focus:ring-primary/30
                     active:scale-[0.98] transition
                     disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <span className="absolute inset-0 -z-10 rounded-md blur-md opacity-0
                           bg-gradient-to-r from-primary/40 to-primaryDim/40
                           group-hover:opacity-100 transition"></span>
          {loading ? "Entrando…" : "Entrar"}
        </button>
      </form>

      {/* Pie */}
      <div className="mt-4 text-[11px] text-muted/80 text-center">
        © {new Date().getFullYear()} {appName}. Todos los derechos reservados.
      </div>
    </div>
  );
}