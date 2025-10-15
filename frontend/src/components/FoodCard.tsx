import { useCart } from "../store/cart";

export default function FoodCard({ f }: any){
  const add = useCart(s=>s.add);
  return (
    <div className="border rounded-lg p-3 space-y-2">
      {f.imageUrl ? <img src={f.imageUrl} className="w-full rounded" /> : <div className="aspect-video bg-gray-100 rounded"/>}
      <div className="font-medium">{f.name}</div>
      <div className="text-sm opacity-70">{Number(f.price).toLocaleString()} VND</div>
      <button
        type="button"                                  // 👈 quan trọng
        className="px-3 py-2 bg-black text-white rounded"
        onClick={()=>{
          // log kiểm tra nhanh:
          console.log('ADD_TO_CART', f._id, f.name);
          add({ foodId: f._id, name:f.name, price:Number(f.price), qty:1 });
        }}
      >
        Thêm
      </button>
    </div>
  );
}
