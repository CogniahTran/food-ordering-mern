import { useCart } from "../store/cart";
import { Link } from "react-router-dom";

export default function Cart(){
  const { items, inc, dec, total } = useCart();
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-3">
      <h2 className="text-xl font-semibold">Giỏ hàng</h2>
      {items.map(i=>(
        <div key={i.foodId} className="flex items-center justify-between border p-3 rounded">
          <div>{i.name}</div>
          <div className="flex items-center gap-2">
            <button className="border px-2 rounded" onClick={()=>dec(i.foodId)}>-</button>
            <span>{i.qty}</span>
            <button className="border px-2 rounded" onClick={()=>inc(i.foodId)}>+</button>
          </div>
          <div>{(i.price*i.qty).toLocaleString()} VND</div>
        </div>
      ))}
      <div className="flex justify-between font-medium">
        <span>Tổng</span><span>{total().toLocaleString()} VND</span>
      </div>
      <Link to="/checkout" className="block text-center bg-black text-white py-2 rounded">Thanh toán</Link>
    </main>
  );
}
