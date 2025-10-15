import { api, auth } from "../../lib/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin(){
  const nav = useNavigate();
  const [err,setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try{
      const { data } = await api.post('/auth/login', {
        email: fd.get('email'), password: fd.get('password')
      });
      auth.setToken(data.token);
      nav('/admin');
    } catch (e:any){ setErr(e?.response?.data?.message || "Login failed"); }
  }
  return (
    <form onSubmit={submit} className="max-w-sm mx-auto p-6 space-y-3">
      <h1 className="text-xl font-semibold">Admin Login</h1>
      <input name="email" placeholder="Email" className="border p-2 w-full rounded" required/>
      <input type="password" name="password" placeholder="Password" className="border p-2 w-full rounded" required/>
      <button className="w-full bg-black text-white py-2 rounded">Sign in</button>
      {err && <p className="text-red-600">{err}</p>}
    </form>
  );
}
