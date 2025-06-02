import React from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole: string;
}

function ProtectedRoute({ children, allowedRole }: ProtectedRouteProps) {
  const userRole = localStorage.getItem("rol");

  if (userRole !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;