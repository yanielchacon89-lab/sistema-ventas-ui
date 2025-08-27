// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth/AuthContext";

/** Páginas base */
import Login from "./pages/Login";
import Category from "./pages/Category";
import Subcategory from "./pages/Subcategory";

/** Gestión Comercial (las que ya existían) */
import ProductsList from "./pages/comercial/ProductsList";
import ProductForm from "./pages/comercial/ProductForm";
import PriceListsPage from "./pages/comercial/PriceListsPage";
import KitsCombos from "./pages/comercial/KitsCombos";
// Si tienes TagsPage, descomenta la siguiente línea y la ruta correspondiente
// import TagsPage from "./pages/comercial/TagsPage";

/** Tema global */
import "./assets/ventas-theme.css";

/* --------- Guards --------- */
function PrivateRoute({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function PublicOnly({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/" replace /> : children;
}

/* --------- App --------- */
export default function App(): JSX.Element {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Públicas */}
          <Route
            path="/login"
            element={
              <PublicOnly>
                <Login />
              </PublicOnly>
            }
          />

          {/* Privadas */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Category />
              </PrivateRoute>
            }
          />

          <Route
            path="/subcategorias/:categoryId"
            element={
              <PrivateRoute>
                <Subcategory />
              </PrivateRoute>
            }
          />

          {/* ===== Gestión Comercial (igual que antes) ===== */}
          <Route
            path="/comercial/productos"
            element={
              <PrivateRoute>
                <ProductsList />
              </PrivateRoute>
            }
          />
          <Route
            path="/comercial/productos/nuevo"
            element={
              <PrivateRoute>
                <ProductForm mode="create" />
              </PrivateRoute>
            }
          />
          <Route
            path="/comercial/productos/:id"
            element={
              <PrivateRoute>
                <ProductForm mode="edit" />
              </PrivateRoute>
            }
          />
          <Route
            path="/comercial/listas"
            element={
              <PrivateRoute>
                <PriceListsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/comercial/kits"
            element={
              <PrivateRoute>
                <KitsCombos />
              </PrivateRoute>
            }
          />
          {/* Si tienes TagsPage, habilita esta ruta
          <Route
            path="/comercial/etiquetas"
            element={
              <PrivateRoute>
                <TagsPage />
              </PrivateRoute>
            }
          />
          */}

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}