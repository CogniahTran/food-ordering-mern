import axios from 'axios';
import { jwtDecode } from 'jwt-decode'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api',
});

const tokenKey = 'token';
export const auth = {
  getToken: () => localStorage.getItem(tokenKey),
  setToken: (t: string) => localStorage.setItem(tokenKey, t),
  clear: () => localStorage.removeItem(tokenKey),
  user: (): null | { sub:string; email:string; role:string; exp:number } => {
    const t = localStorage.getItem(tokenKey); if(!t) return null;
    try { return jwtDecode(t); } catch { return null; }
  }
};

api.interceptors.request.use(cfg => {
  const t = auth.getToken();
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});
