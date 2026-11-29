import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../api.js";

// Wrap every page that needs a logged-in user
export default function ProtectedRoute() {
  return getToken() ? <Outlet /> : <Navigate to="/login" replace />;
}
