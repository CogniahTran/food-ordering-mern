import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type CartItem = { foodId:string; name:string; price:number; qty:number };

type S = {
  items: CartItem[];
  add: (i: CartItem)=>void;
  inc: (id:string)=>void;
  dec: (id:string)=>void;
  clear: ()=>void;
  total: ()=>number;
};

export const useCart = create<S>()(
  persist(
    (set, get) => ({
      items: [],
      add: (i) => set(s => {
        const f = s.items.find(x => x.foodId === i.foodId);
        return {
          items: f
            ? s.items.map(x => x.foodId === i.foodId ? { ...x, qty: x.qty + i.qty } : x)
            : [...s.items, i]
        };
      }),
      inc: id => set(s => ({ items: s.items.map(x => x.foodId === id ? { ...x, qty: x.qty + 1 } : x) })),
      dec: id => set(s => ({ items: s.items.map(x => x.foodId === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x) })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((t, i) => t + i.price * i.qty, 0),
    }),
    {
      name: 'cart', // key trong localStorage
      storage: createJSONStorage(() => localStorage),
      // (tuỳ chọn) version, migrate nếu cần sau này
    }
  )
);
