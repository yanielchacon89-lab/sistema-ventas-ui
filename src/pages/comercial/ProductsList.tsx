// src/pages/comercial/ProductsList.tsx
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import DataTableMock from "../../components/DataTableMock";
import { PiPlusBold, PiPencilSimpleBold } from "react-icons/pi";

type Row = {
  id: string;
  codigo: string;
  nombre: string;
  precio: number;
  stock: number;
  activo: boolean;
};

const MOCK: Row[] = [
  { id: "1", codigo: "SKU-0001", nombre: "Mouse Inalámbrico", precio: 12.5, stock: 3,  activo: true },
  { id: "2", codigo: "SKU-0002", nombre: "Teclado Mecánico",  precio: 42.9, stock: 15, activo: true },
  { id: "3", codigo: "SKU-0003", nombre: "Monitor 24\"",      precio: 149,  stock: 6,  activo: true },
  { id: "4", codigo: "SKU-0004", nombre: "Pad Mouse XL",      precio: 7.99, stock: 120,activo: true },
];

export default function ProductsList() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: 26 }}>
      <PageHeader
        title="Productos"
        breadcrumb={<>Gestión Comercial / <span style={{ color: "var(--sv-electric)" }}>Productos</span></>}
        actions={
          <Link to="/comercial/productos/nuevo" className="sv-btn-outline">
            <PiPlusBold /> Nuevo producto
          </Link>
        }
      />

      <div className="sv-grid">
        <div className="sv-stagger-item" style={{ ["--i" as any]: 0 }}>
          <DataTableMock<Row>
            data={MOCK}
            columns={[
              { key: "codigo", header: "Código", width: 140 },
              { key: "nombre", header: "Nombre" },
              { key: "precio", header: "Precio (USD)", width: 140, render: (r) => `$${r.precio.toFixed(2)}` },
              { key: "stock",  header: "Stock", width: 100 },
              { key: "activo", header: "Estado", width: 110, render: (r) => (r.activo ? "Activo" : "Inactivo") },
              {
                key: "acciones",
                header: "Acciones",
                width: 150,
                render: (r) => (
                  <button
                    className="sv-btn-outline"
                    onClick={() => navigate(`/comercial/productos/${r.id}`)}
                  >
                    <PiPencilSimpleBold /> Editar
                  </button>
                ),
              },
            ]}
          />
        </div>
      </div>
    </main>
  );
}