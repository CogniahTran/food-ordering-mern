import { useEffect, useState } from "react";
import { api } from "../lib/api";
import FoodCard from "../components/FoodCard";
import { auth } from "../lib/api";
import { useCart } from "../store/cart";

export default function Home(){
  const [foods, setFoods] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const u = auth.user();

  async function load(){
    const { data } = await api.get('/foods', { params: { page, limit: 12, q } });
    setFoods(data.items); setPages(data.pages);
  }
  useEffect(()=>{ load(); },[page, q]);

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-4">
      <div className="flex items-center gap-2 justify-between">
        <input className="border rounded px-3 py-2 w-full" placeholder="Tìm món..."
               value={q} onChange={e=>{ setPage(1); setQ(e.target.value); }}/>
        <a className="underline ml-3" href="/cart">Giỏ hàng</a>
        {u?.role==='admin' && <a className="underline ml-3" href="/admin">Admin</a>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {foods.map(f=><FoodCard key={f._id} f={f}/>)}
      </div>
      <div className="flex gap-2 justify-center">
        <button disabled={page<=1} onClick={()=>setPage(p=>p-1)} className="border px-3 py-1 rounded">Prev</button>
        <span>Page {page}/{pages}</span>
        <button disabled={page>=pages} onClick={()=>setPage(p=>p+1)} className="border px-3 py-1 rounded">Next</button>
      </div>
    </main>
  );
}
