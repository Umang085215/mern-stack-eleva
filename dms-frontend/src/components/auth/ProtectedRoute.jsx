import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

// allowedModules: [] (optional) — route requires that module to be in modules
// allowedRoles: [] (optional) — allow route by role name
export default function ProtectedRoute({
  children,
  allowedModules = [],
  allowedRoles = [],
}) {
  const { token, role, modules } = useAuth();

  if (!token) return <Navigate to="/login" replace />;

  // allowedRoles check
  if (allowedRoles.length && !allowedRoles.includes(role))
    return <Navigate to="/unauthorized" replace />;

  // allowedModules check
  if (allowedModules.length) {
    const ok = allowedModules.some((m) => modules.includes(m));
    if (!ok) return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
