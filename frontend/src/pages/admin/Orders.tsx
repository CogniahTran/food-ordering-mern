import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { connectAdminSSE } from "../../lib/sse";

const STATUSES = ['pending','confirmed','delivering','done','canceled'];

type OrderItemDTO = { name: string; price: number; qty: number; note?: string };
type OrderDTO = {
  _id: string;
  userName: string;
  address: string;
  phone: string;
  status: string;
  total: number;
  createdAt: string;
  items: OrderItemDTO[];
};

const fmt = (n: any) => Number(n ?? 0).toLocaleString('vi-VN');

export default function Orders() {
  const [orders, setOrders] = useState<OrderDTO[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [status, setStatus] = useState<string>("");

  async function load() {
    try {
      const { data } = await api.get('/admin/orders', { params: { page, limit:10, status: status||undefined }});
      setOrders(data.items);
      setPages(data.pages);
    } catch (err) {
      console.error("Load orders failed:", err);
      setOrders([]);
    }
  }

  useEffect(() => {
    load();
  }, [page, status]);
   async function updateStatus(id:string, status:string){
    await api.patch(`/admin/orders/${id}/status`, { status });
    load();
  }
  // ✅ SSE realtime updates
  useEffect(() => {
    const es = connectAdminSSE();

    function onNew() {
      if (page === 1 && (status === "" || status === "pending")) load();
    }
    function onStatus(e: MessageEvent) {
      try {
        const p = JSON.parse(e.data);
        setOrders((prev) =>
          prev.map((x) => (x._id === p.id ? { ...x, status: p.status } : x))
        );
      } catch (e) {
        console.warn("Parse SSE failed:", e);
      }
    }

    es.addEventListener("order:new", onNew as any);
    es.addEventListener("order:status", onStatus as any);

    return () => es.close();
  }, [page, status]);

  async function changeStatus(id: string, s: string) {
    await api.patch(`/admin/orders/${id}/status`, { status: s });
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-3">
        <select
          className="border p-2 rounded"
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value);
          }}
        >
          <option value="">Tất cả</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o._id} className="border rounded-lg p-3">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold">{o.userName}</div>
                <div className="text-sm opacity-75">{o.phone}</div>
                <div className="text-sm">{o.address}</div>
                <div className="text-sm mt-1">Tổng: {fmt(o.total)} VND</div>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-75">
                  {new Date(o.createdAt).toLocaleString("vi-VN")}
                </div>
                <select
                  className="border p-1 rounded mt-2"
                  value={o.status}
                  onChange={e => updateStatus(o._id, e.target.value)}
                >
                  {['pending','confirmed','delivering','done','canceled'].map(s=>(
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
              <div className="mt-3 space-y-1 text-sm">
              {o.items.map((it, idx)=>(
                <div key={idx} className="flex justify-between">
                  <span>{it.name} × {it.qty}</span>
                  <span>{fmt(it.price * it.qty)} VND</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 justify-center mt-3">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="border px-3 py-1 rounded"
        >
          Prev
        </button>
        <span>
          Page {page}/{pages}
        </span>
        <button
          disabled={page >= pages}
          onClick={() => setPage((p) => p + 1)}
          className="border px-3 py-1 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
