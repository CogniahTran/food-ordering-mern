import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts";
import { connectAdminSSE } from "../../lib/sse";

type Point = { date:string; revenue:number; count:number };

export default function Dashboard(){
  const [data,setData]=useState<Point[]>([]);
  const [by,setBy]=useState<'day'|'month'>('day');

  async function load(){
    const to = new Date();
    const from = new Date(); from.setDate(from.getDate() - (by==='day'? 30 : 365));
    const { data } = await api.get('/admin/stats/revenue', {
      params: { from: from.toISOString(), to: to.toISOString(), by }
    });
    setData(data);
  }
  useEffect(()=>{
  const es = connectAdminSSE();
  const onStatus = (e: MessageEvent) => {
    try {
      const p = JSON.parse(e.data);
      if (p.status === 'done') load();
    } catch {}
  };
  es.addEventListener('order:status', onStatus as any);
  return ()=> es.close();
}, [by]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-semibold">Doanh thu</h2>
        <select className="border p-2 rounded" value={by} onChange={e=>setBy(e.target.value as any)}>
          <option value="day">Theo ngày (30d)</option>
          <option value="month">Theo tháng (12m)</option>
        </select>
      </div>

      <div className="border rounded p-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="date"/>
            <YAxis/>
            <Tooltip/>
            <Line type="monotone" dataKey="revenue" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="border rounded p-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="date"/>
            <YAxis/>
            <Tooltip/>
            <Bar dataKey="count" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
