// src/pages/comercial/ProductForm.tsx
import { Link, useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { useEffect, useState } from "react";
import { PiFloppyDiskBold, PiArrowLeftBold } from "react-icons/pi";

type Props = { mode: "create" | "edit" };

export default function ProductForm({ mode }: Props) {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    codigo: "",
    nombre: "",
    descripcion: "",
    precioCompra: 0,
    margen: 30,
    precioVenta: 0,
    controlaStock: true,
    stockMin: 5,
    stockMax: 100,
    activo: true,
  });

  useEffect(() => {
    if (mode === "edit" && id) {
      setForm((f) => ({
        ...f,
        codigo: "SKU-000" + id,
        nombre: "Producto " + id,
        descripcion: "Descripción de ejemplo",
        precioCompra: 10,
        margen: 30,
        precioVenta: 13,
      }));
    }
  }, [mode, id]);

  return (
    <main style={{ padding: 26 }}>
      <PageHeader
        title={mode === "create" ? "Nuevo producto" : `Editar producto #${id}`}
        breadcrumb={
          <>
            Gestión Comercial / <Link to="/comercial/productos">Productos</Link> /{" "}
            <span style={{ color: "var(--sv-electric)" }}>{mode === "create" ? "Nuevo" : "Editar"}</span>
          </>
        }
        actions={
          <div style={{ display: "flex", gap: 8 }}>
            <button className="sv-btn-outline" onClick={() => navigate(-1)}>
              <PiArrowLeftBold /> Volver
            </button>
            <button className="sv-btn-outline" onClick={() => alert("Guardar (mock)")}>
              <PiFloppyDiskBold /> Guardar
            </button>
          </div>
        }
      />

      <div className="sv-grid">
        <div className="sv-card" style={{ display: "grid", gap: 12 }}>
          <div className="sv-text">
            <span className="sv-title">Básico</span>
            <span className="sv-subtitle">Código, nombre y descripción</span>
          </div>
          <div className="sv-field">
            <label className="sv-label">Código (SKU)</label>
            <input className="sv-input" value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} placeholder="SKU-0001" />
          </div>
          <div className="sv-field">
            <label className="sv-label">Nombre</label>
            <input className="sv-input" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Ej: Mouse Inalámbrico" />
          </div>
          <div className="sv-field">
            <label className="sv-label">Descripción</label>
            <textarea className="sv-input" rows={4} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} placeholder="Detalles para el equipo de ventas…" />
          </div>
        </div>

        <div className="sv-card" style={{ display: "grid", gap: 12 }}>
          <div className="sv-text">
            <span className="sv-title">Comercial</span>
            <span className="sv-subtitle">Precios e impuestos</span>
          </div>
          <div className="sv-field">
            <label className="sv-label">Precio compra (USD)</label>
            <input type="number" className="sv-input" value={form.precioCompra} onChange={(e) => setForm({ ...form, precioCompra: Number(e.target.value) })} />
          </div>
          <div className="sv-field">
            <label className="sv-label">Margen %</label>
            <input type="number" className="sv-input" value={form.margen} onChange={(e) => setForm({ ...form, margen: Number(e.target.value) })} />
          </div>
          <div className="sv-field">
            <label className="sv-label">Precio venta sugerido</label>
            <input disabled className="sv-input" value={(form.precioCompra * (1 + form.margen / 100)).toFixed(2)} />
          </div>
        </div>

        <div className="sv-card" style={{ display: "grid", gap: 12 }}>
          <div className="sv-text">
            <span className="sv-title">Inventario</span>
            <span className="sv-subtitle">Control de stock</span>
          </div>
          <div className="sv-field">
            <label className="sv-label">Controla stock</label>
            <select className="sv-input" value={form.controlaStock ? "1" : "0"} onChange={(e) => setForm({ ...form, controlaStock: e.target.value === "1" })}>
              <option value="1">Sí</option>
              <option value="0">No</option>
            </select>
          </div>
          <div className="sv-field" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label className="sv-label">Stock mínimo</label>
              <input type="number" className="sv-input" value={form.stockMin} onChange={(e) => setForm({ ...form, stockMin: Number(e.target.value) })} />
            </div>
            <div>
              <label className="sv-label">Stock máximo</label>
              <input type="number" className="sv-input" value={form.stockMax} onChange={(e) => setForm({ ...form, stockMax: Number(e.target.value) })} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}