import { useCart } from "../store/cart";
import { api } from "../lib/api";
import { useState } from "react";

export default function Checkout(){
  const cart = useCart();
  const [msg,setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = {
      userName: fd.get("name"),
      address: fd.get("address"),
      phone: fd.get("phone"),
      items: cart.items.map(i=>({ foodId:i.foodId, qty:i.qty }))
    };
    const res = await api.post('/orders', body);
    if(res.status===201){ setMsg("Đặt hàng thành công!"); cart.clear(); }
  }
  return (
    <form onSubmit={submit} className="max-w-2xl mx-auto p-6 space-y-3">
      <h2 className="text-xl font-semibold">Thanh toán</h2>
      <input name="name" placeholder="Họ tên" className="border p-2 w-full rounded" required/>
      <textarea name="address" placeholder="Địa chỉ" className="border p-2 w-full rounded" required/>
      <input name="phone" placeholder="SĐT" className="border p-2 w-full rounded" required/>
      <button className="w-full bg-black text-white py-2 rounded">Đặt hàng</button>
      {msg && <p className="text-green-600">{msg}</p>}
    </form>
  );
}
