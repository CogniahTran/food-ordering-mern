import { Outlet, Link, useNavigate } from "react-router-dom";
import { auth } from "../../lib/api";

export default function AdminLayout(){
  const nav = useNavigate();
  function logout(){ auth.clear(); nav('/admin/login'); }
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Admin</h1>
        <nav className="flex gap-4">
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/foods">Foods</Link>
          <Link to="/admin/orders">Orders</Link>
          <button onClick={logout} className="underline text-red-600">Logout</button>
        </nav>
      </div>
      <Outlet/>
    </div>
  );
}
