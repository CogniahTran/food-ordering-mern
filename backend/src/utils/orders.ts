interface OrderItemLike {
  name?: string;
  price?: number | string;
  qty?: number | string;
  note?: string;
  food?: any;
}

interface OrderLike {
  _id: unknown;
  userName?: string;
  address?: string;
  phone?: string;
  status?: string;
  createdAt?: Date;
  total?: number | string;
  items?: OrderItemLike[];
}

export interface DisplayOrderItem {
  name: string;
  price: number;
  qty: number;
  note: string;
}

export interface DisplayOrder {
  id: string;
  userName: string;
  address: string;
  phone: string;
  status: string;
  createdAt?: Date;
  total: number;
  items: DisplayOrderItem[];
}

const toNumber = (value: unknown, fallback = 0): number => {
  const numeric = typeof value === 'string' ? Number.parseFloat(value) : Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
};

export const normalizeOrderItems = (items: OrderItemLike[] = []): DisplayOrderItem[] =>
  items.map((item) => {
    const fallbackName = item.food?.name ?? '(món đã xoá)';
    const fallbackPrice = item.food?.price ?? 0;

    return {
      name: item.name ?? fallbackName ?? '',
      price: toNumber(item.price ?? fallbackPrice),
      qty: toNumber(item.qty, 0),
      note: item.note ?? '',
    };
  });

export const normalizeOrder = (order: OrderLike): DisplayOrder => {
  const items = normalizeOrderItems(order.items ?? []);
  const computedTotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return {
    id: String(order._id ?? ''),
    userName: order.userName ?? '',
    address: order.address ?? '',
    phone: order.phone ?? '',
    status: order.status ?? 'pending',
    createdAt: order.createdAt,
    total: toNumber(order.total, computedTotal) || computedTotal,
    items,
  };
};

export const normalizeOrders = (orders: OrderLike[] | Readonly<OrderLike[]>): DisplayOrder[] =>
  orders.map(normalizeOrder);
