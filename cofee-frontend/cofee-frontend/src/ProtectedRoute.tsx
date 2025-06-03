import React from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole: string;
}

function ProtectedRoute({ children, allowedRole }: ProtectedRouteProps) {
  const userRole = localStorage.getItem("role"); // 🔥 Cambiar "rol" por "role"

  console.log("🔍 Validando acceso con rol:", userRole); // 🛠️ Depuración

  if (userRole !== allowedRole) {
    console.log("🚫 Acceso denegado. Redirigiendo a inicio.");
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
