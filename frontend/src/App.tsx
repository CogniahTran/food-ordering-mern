import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminLogin from "./pages/admin/Login";
import Guard from "./pages/admin/Guard";
import Dashboard from "./pages/admin/Dashboard";
import Foods from "./pages/admin/Foods";
import Orders from "./pages/admin/Orders";

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        {/* User */}
        <Route path="/" element={<Home/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/checkout" element={<Checkout/>}/>

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin/>}/>
        <Route element={<Guard/>}>
          <Route path="/admin" element={<AdminLayout/>}>
            <Route index element={<Dashboard/>}/>
            <Route path="foods" element={<Foods/>}/>
            <Route path="orders" element={<Orders/>}/>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
