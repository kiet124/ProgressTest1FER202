import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthState } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuthState();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/login" replace />;
  return children;
}