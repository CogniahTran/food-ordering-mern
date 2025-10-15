import { Request, Response } from 'express';

type Client = { id: string; res: Response };
const clients = new Map<string, Client>();

export function sseHandler(req: Request, res: Response) {
  // headers SSE
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    // CORS cho Safari qua CDN: nên để ở middleware cors tổng
  });
  res.flushHeaders?.();

  const id = `${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
  clients.set(id, { id, res });

  // ping giữ kết nối (mỗi 25s)
  const keepAlive = setInterval(() => {
    try { res.write(`: ping\n\n`); } catch { /* ignore */ }
  }, 25000);

  req.on('close', () => {
    clearInterval(keepAlive);
    clients.delete(id);
  });

  // chào mừng
  res.write(`event: ready\ndata: ${JSON.stringify({ ok: true })}\n\n`);
}

// Gửi event có tên
export function sseBroadcast(event: string, data: any) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const { res } of clients.values()) {
    try { res.write(msg); } catch {/* client có thể đã đóng */}
  }
}
