import { Navigate, Outlet } from "react-router-dom";
import { auth } from "../../lib/api";

export default function Guard(){
  const u = auth.user();
  if(!u) return <Navigate to="/admin/login" replace />;
  if(u.role !== 'admin') return <Navigate to="/" replace />;
  return <Outlet/>;
}
