import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

/**
 * Hoja de estilos de override únicamente para el login.
 * NO afecta categorías ni el resto del sistema.
 */
import "../assets/login-override.css";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("yanielchacon89@gmail.com");
  const [password, setPassword] = useState("****");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate("/", { replace: true });
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    setTimeout(() => {
      localStorage.setItem("sv_auth", "1");
      login();
      navigate("/", { replace: true });
    }, 350);
  };

  return (
    <main
      className="login-bg"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
      }}
    >
      {/* 
        Usa tus clases existentes. 
        - El glow fuerte SOLO aparece al pasar el mouse sobre la tarjeta
          (.futuristic-glow:hover) o cuando algún input tiene foco (.futuristic-glow:focus-within)
      */}
      <form
        className="login-card futuristic-glow"
        onSubmit={handleSubmit}
        autoComplete="off"
        tabIndex={-1}
      >
        <h1 className="login-title">Sistema de Ventas</h1>
        <p className="login-subtitle">Inicia sesión para continuar</p>

        <label htmlFor="email" className="login-label">
          Correo
        </label>
        <input
          id="email"
          className="login-input"
          type="email"
          placeholder="correo@empresa.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password" className="login-label">
          Contraseña
        </label>
        <input
          id="password"
          className="login-input"
          type="password"
          placeholder="••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="login-button"
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </main>
  );
}