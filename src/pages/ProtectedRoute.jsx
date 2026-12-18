import { useAuth } from "./Auth.jsx";
import React from "react";
import { Navigate } from "../vendor/runtime.js";
const ProtectedRoute = ({ children: children }) => {
  let { user: user, loading: loading } = useAuth();
  return loading ? (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-12 h-12 border-4 border-[#0050A0] border-t-transparent rounded-full animate-spin" />
    </div>
  ) : user ? (
    children
  ) : (
    <Navigate to="/login" />
  );
};
export { ProtectedRoute };
