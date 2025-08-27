// src/pages/comercial/ProductDetailMock.tsx
import { useState } from "react";
import PageHeader from "../../components/PageHeader";
import {
  PiCubeBold,
  PiCurrencyDollarBold,
  PiWarehouseBold,
  PiTruckBold,
  PiTagBold,
  PiFlowArrowBold,
  PiFilesBold,
  PiArrowLeftBold,
  PiCheckCircleBold,
  PiXCircleBold,
  PiWarningBold,
} from "react-icons/pi";
import { useNavigate } from "react-router-dom";

export default function ProductDetailMock() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("resumen");

  // Datos mock del producto
  const product = {
    nombre: "Mouse Inalámbrico Logitech M185",
    sku: "SKU-0001",
    estado: "activo" as "activo" | "inactivo",
    precioVenta: 14.99,
    stockDisponible: 3,
    stockMinimo: 5,
    imagen: "https://via.placeholder.com/200x200.png?text=Mouse",
    vencimiento: null as string | null, // ej: "2025-12-01"
  };

  const tabs = [
    { id: "resumen", label: "Resumen", icon: <PiCubeBold /> },
    { id: "comercial", label: "Comercial", icon: <PiCurrencyDollarBold /> },
    { id: "inventario", label: "Inventario", icon: <PiWarehouseBold /> },
    { id: "abastecimiento", label: "Abastecimiento", icon: <PiTruckBold /> },
    { id: "clasificacion", label: "Clasificación", icon: <PiTagBold /> },
    { id: "relaciones", label: "Relaciones", icon: <PiFlowArrowBold /> },
    { id: "documentos", label: "Documentos", icon: <PiFilesBold /> },
  ];

  return (
    <main style={{ padding: 26 }}>
      <PageHeader
        title="Ficha de Producto"
        breadcrumb={
          <>
            Gestión Comercial / Productos /{" "}
            <span style={{ color: "var(--sv-electric)" }}>Detalle</span>
          </>
        }
        actions={
          <button className="sv-btn-outline" onClick={() => navigate(-1)}>
            <PiArrowLeftBold /> Volver
          </button>
        }
      />

      {/* Tabs */}
      <div className="sv-tabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`sv-tab ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Contenido */}
      <div className="sv-grid sv-stagger" style={{ marginTop: 20 }}>
        {tab === "resumen" && (
          <div className="sv-stagger-item" style={{ ["--i" as any]: 0 }}>
            <div className="sv-card" style={{ display: "grid", gap: 16 }}>
              {/* Imagen y título */}
              <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                <img
                  src={product.imagen}
                  alt={product.nombre}
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: 12,
                    objectFit: "cover",
                    border: "1px solid var(--sv-border)",
                  }}
                />
                <div>
                  <h3 style={{ margin: 0 }}>{product.nombre}</h3>
                  <div style={{ color: "var(--sv-muted)" }}>
                    Código / SKU: {product.sku}
                  </div>
                  {/* Estado */}
                  {product.estado === "activo" ? (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        marginTop: 6,
                        color: "limegreen",
                        fontSize: "0.9rem",
                      }}
                    >
                      <PiCheckCircleBold /> Activo
                    </span>
                  ) : (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        marginTop: 6,
                        color: "crimson",
                        fontSize: "0.9rem",
                      }}
                    >
                      <PiXCircleBold /> Inactivo
                    </span>
                  )}
                </div>
              </div>

              {/* Info clave */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginTop: 10,
                }}
              >
                <div className="sv-field">
                  <span className="sv-label">Precio de venta</span>
                  <span className="sv-title">
                    ${product.precioVenta.toFixed(2)}
                  </span>
                </div>
                <div className="sv-field">
                  <span className="sv-label">Stock disponible</span>
                  <span className="sv-title">
                    {product.stockDisponible} unidades
                  </span>
                </div>
              </div>

              {/* Alertas */}
              <div style={{ marginTop: 12 }}>
                {product.stockDisponible <= product.stockMinimo && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      color: "gold",
                      fontSize: "0.9rem",
                    }}
                  >
                    <PiWarningBold /> Stock bajo — mínimo recomendado:{" "}
                    {product.stockMinimo}
                  </div>
                )}
                {product.estado !== "activo" && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      color: "crimson",
                      fontSize: "0.9rem",
                    }}
                  >
                    <PiXCircleBold /> Producto inactivo
                  </div>
                )}
                {product.vencimiento && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      color: "orange",
                      fontSize: "0.9rem",
                    }}
                  >
                    <PiWarningBold /> Vence el {product.vencimiento}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {tab !== "resumen" && (
          <div className="sv-stagger-item" style={{ ["--i" as any]: 1 }}>
            <div className="sv-card">
              <div className="sv-text">
                <span className="sv-title">Próximamente</span>
                <span className="sv-subtitle">
                  Aquí se mostrarán los datos de la sección “{tab}”.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}