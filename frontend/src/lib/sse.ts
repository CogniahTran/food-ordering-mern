import { auth } from './api';

// Add this global type augmentation for ImportMeta
interface ImportMetaEnv {
  VITE_API_URL?: string;
}

// Augment the global ImportMeta interface
declare global {
  interface ImportMeta {
    env: ImportMetaEnv;
  }
}

export function connectAdminSSE() {
  const base = import.meta.env.VITE_API_URL || 'http://localhost:4000';
  const token = auth.getToken() || '';
  const url = `${base}/api/admin/stream?token=${encodeURIComponent(token)}`;
  const es = new EventSource(url, { withCredentials: false });

  return es;
}
