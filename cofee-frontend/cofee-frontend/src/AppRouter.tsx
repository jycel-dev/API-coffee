import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import AdminPage from "./AdminPage";
import AdminPanel from "./AdminPanel";
import CafeList from "./CafeList";
import ProtectedRoute from "./ProtectedRoute";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Página de inicio de sesión */}
        <Route path="/" element={<Login />} />

        {/* Registro de usuarios */}
        <Route path="/register" element={<Register />} />

        {/* Página de bienvenida del admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminPage />
            </ProtectedRoute>
          }
        />

        {/* Panel de administración con funciones CRUD */}
        <Route
          path="/admin/panel"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminPanel />
            </ProtectedRoute>
          }
        />

        {/* Vista de cafés para usuarios normales */}
        <Route
          path="/cafes"
          element={
            <ProtectedRoute allowedRole="USER">
              <CafeList />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;