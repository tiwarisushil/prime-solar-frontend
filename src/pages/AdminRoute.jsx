import { useAuth } from "./Auth.jsx";
import React from "react";
import { Navigate } from "../vendor/runtime.js";
const AdminRoute = ({ children: children }) => {
  let { user: user } = useAuth();
  return user?.role === `admin` ? children : <Navigate to="/dashboard/stats" />;
};
export { AdminRoute };
