import { useEffect, useState } from "react";
import { api } from "../../lib/api";

type Food = { _id:string; name:string; price:number; category:string; imageUrl?:string };

export default function Foods(){
  const [foods,setFoods]=useState<Food[]>([]);
  const [form,setForm]=useState<Partial<Food>>({ name:"", price:0, category:"", imageUrl:"" });
  const [editing,setEditing]=useState<string|null>(null);

  async function load(){ const {data}=await api.get('/admin/foods'); setFoods(data); }
  useEffect(()=>{ load(); },[]);

  async function uploadFile(f: File){
    const fd = new FormData();
    fd.append('file', f);
    // axios will automatically set the correct multipart boundary header.
    // Setting it manually strips the boundary and makes Multer ignore the payload.
    const { data } = await api.post('/admin/upload', fd);
    return data.url as string;
  }
  async function onFile(e: React.ChangeEvent<HTMLInputElement>){
    const file = e.target.files?.[0]; if(!file) return;
    const url = await uploadFile(file);
    setForm(prev=>({ ...prev, imageUrl: url }));
  }

  async function submit(e:any){
    e.preventDefault();
    if(editing){
      await api.put(`/admin/foods/${editing}`, form);
    }else{
      await api.post('/admin/foods', form);
    }
    setForm({ name:"", price:0, category:"", imageUrl:"" }); setEditing(null); load();
  }
  async function del(id:string){ if(confirm('Xoá món?')){ await api.delete(`/admin/foods/${id}`); load(); } }
  function edit(f:Food){ setEditing(f._id); setForm(f); }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <form onSubmit={submit} className="border rounded p-4 space-y-2">
        <h3 className="font-semibold">{editing? 'Sửa món' : 'Thêm món'}</h3>
        <input value={form.name||""} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Tên" className="border p-2 w-full rounded"/>
        <input type="number" value={form.price||0} onChange={e=>setForm({...form,price:+e.target.value})} placeholder="Giá (VND)" className="border p-2 w-full rounded"/>
        <input value={form.category||""} onChange={e=>setForm({...form,category:e.target.value})} placeholder="Danh mục" className="border p-2 w-full rounded"/>
        <input value={form.imageUrl||""} onChange={e=>setForm({...form,imageUrl:e.target.value})} placeholder="Ảnh (URL)" className="border p-2 w-full rounded"/>
        <input type="file" accept="image/*" onChange={onFile} className="border p-2 w-full rounded"/>
        {form.imageUrl && <img src={form.imageUrl} className="h-16 rounded border" />}
        <button className="bg-black text-white px-4 py-2 rounded">{editing? 'Lưu' : 'Tạo mới'}</button>
      </form>

      <div className="space-y-2">
        {foods.map(f=>(
          <div key={f._id} className="flex items-center justify-between border p-3 rounded">
            <div className="flex items-center gap-3">
              {f.imageUrl && <img src={f.imageUrl} className="h-12 w-12 object-cover rounded" />}
              <div>
                <div className="font-medium">{f.name}</div>
                <div className="text-sm opacity-70">{f.category} • {f.price.toLocaleString()} VND</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="border px-3 py-1 rounded" onClick={()=>edit(f)}>Sửa</button>
              <button className="border px-3 py-1 rounded text-red-600" onClick={()=>del(f._id)}>Xoá</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
