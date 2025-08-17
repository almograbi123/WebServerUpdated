
import { useEffect, useState } from "react";
import api from "../../lib/api";
import CloudinaryUploader from "../../components/CloudinaryUploader";
import { useAuth } from "../../context/AuthContext";

function Row({ p, onEdit, onDelete }) {
  return (
    <tr>
      <td className="border px-2 py-1">{p.title?.he || p.title}</td>
      <td className="border px-2 py-1">{p.location?.he || p.location}</td>
      <td className="border px-2 py-1">{p.bedrooms}</td>
      <td className="border px-2 py-1">{p.sqft}</td>
      <td className="border px-2 py-1">{p.price?.toLocaleString('he-IL')}</td>
      <td className="border px-2 py-1 space-x-2">
        <button onClick={()=>onEdit(p)} className="bg-yellow-500 text-white px-2 py-1 rounded">ערוך</button>
        <button onClick={()=>onDelete(p)} className="bg-red-600 text-white px-2 py-1 rounded">מחק</button>
      </td>
    </tr>
  );
}

function PropertyForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(()=> ({
    title_he: initial?.title?.he || "",
    title_en: initial?.title?.en || "",
    description_he: initial?.description?.he || "",
    description_en: initial?.description?.en || "",
    location_he: initial?.location?.he || "",
    location_en: initial?.location?.en || "",
    price: initial?.price || 0,
    bedrooms: initial?.bedrooms || 3,
    bathrooms: initial?.bathrooms || 2,
    sqft: initial?.sqft || 80,
    type: initial?.type || "condo",
    status: initial?.status || "for-sale",
    image: initial?.image || "",
  }));
  function upd(k,v){ setForm(s=>({...s,[k]:v})); }
  async function submit(e){
    e.preventDefault();
    const payload = {
      title: { he: form.title_he, en: form.title_en },
      description: { he: form.description_he, en: form.description_en },
      location: { he: form.location_he, en: form.location_en },
      price: Number(form.price), 
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms), 
      sqft: Number(form.sqft),
      type: form.type,
      status: form.status,
      image: form.image
    };
    await onSave(payload);
  }
  return (
    <form onSubmit={submit} className="grid gap-2 p-3 border rounded bg-gray-50">
      <input className="border p-2 rounded" placeholder="כותרת עברית" value={form.title_he} onChange={e=>upd("title_he", e.target.value)} />
      <input className="border p-2 rounded" placeholder="כותרת אנגלית" value={form.title_en} onChange={e=>upd("title_en", e.target.value)} />
      <textarea className="border p-2 rounded" placeholder="תיאור עברית" value={form.description_he} onChange={e=>upd("description_he", e.target.value)} />
      <textarea className="border p-2 rounded" placeholder="תיאור אנגלית" value={form.description_en} onChange={e=>upd("description_en", e.target.value)} />
      <input className="border p-2 rounded" placeholder="מיקום עברית" value={form.location_he} onChange={e=>upd("location_he", e.target.value)} />
      <input className="border p-2 rounded" placeholder="מיקום אנגלית" value={form.location_en} onChange={e=>upd("location_en", e.target.value)} />
      <div className="grid grid-cols-3 gap-2">
        <input className="border p-2 rounded" placeholder="מחיר" type="number" value={form.price} onChange={e=>upd("price", e.target.value)} />
        <input className="border p-2 rounded" placeholder="חדרי שינה" type="number" value={form.bedrooms} onChange={e=>upd("bedrooms", e.target.value)} />
        <input className="border p-2 rounded" placeholder="חדרי אמבטיה" type="number" value={form.bathrooms} onChange={e=>upd("bathrooms", e.target.value)} />
        <input className="border p-2 rounded" placeholder="מ״ר" type="number" value={form.sqft} onChange={e=>upd("sqft", e.target.value)} />
        <select className="border p-2 rounded" value={form.type} onChange={e=>upd("type", e.target.value)}>
          <option value="condo">דירה</option>
          <option value="house">בית</option>
          <option value="townhouse">בית עירוני</option>
        </select>
        <select className="border p-2 rounded" value={form.status} onChange={e=>upd("status", e.target.value)}>
          <option value="for-sale">למכירה</option>
          <option value="sold">נמכר</option>
          <option value="rented">מושכר</option>
        </select>
      </div>
      <input className="border p-2 rounded" placeholder="תמונה: URL" value={form.image} onChange={e=>upd("image", e.target.value)} />
      <CloudinaryUploader onUploaded={(url)=>upd("image", url)} />
      <div className="flex gap-2">
        <button className="bg-green-600 text-white px-3 py-2 rounded">שמור</button>
        <button type="button" onClick={onCancel} className="bg-gray-400 text-white px-3 py-2 rounded">ביטול</button>
      </div>
    </form>
  );
}

export default function AdminDashboard(){
  const { logout } = useAuth();
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  async function fetchList(){
    const { data } = await api.get("/properties");
    setList(data.properties || data.items || []);
  }
  useEffect(()=>{ fetchList(); },[]);

  async function saveNew(payload){
    await api.post("/properties", payload);
    setShowForm(false);
    await fetchList();
  }
  async function saveEdit(payload){
    await api.put(`/properties/${editing.id || editing._id}`, payload);
    setEditing(null);
    await fetchList();
  }
  async function onDelete(p){
    if (!confirm("למחוק נכס זה?")) return;
    await api.delete(`/properties/${p.id || p._id}`);
    await fetchList();
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">ניהול נכסים</h1>
        <div className="flex gap-2">
          <button onClick={()=>{setEditing(null); setShowForm(true);}} className="bg-blue-600 text-white px-3 py-2 rounded">נכס חדש</button>
          <button onClick={logout} className="bg-gray-600 text-white px-3 py-2 rounded">התנתק</button>
        </div>
      </div>

      {showForm && <PropertyForm onSave={saveNew} onCancel={()=>setShowForm(false)} />}
      {editing && <PropertyForm initial={editing} onSave={saveEdit} onCancel={()=>setEditing(null)} />}

      <table className="w-full border-collapse mt-4">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1 text-right">כותרת</th>
            <th className="border px-2 py-1 text-right">עיר</th>
            <th className="border px-2 py-1">חדרים</th>
            <th className="border px-2 py-1">מ״ר</th>
            <th className="border px-2 py-1">מחיר</th>
            <th className="border px-2 py-1">פעולות</th>
          </tr>
        </thead>
        <tbody>
          {list.map(p => <Row key={p.id || p._id} p={p} onEdit={setEditing} onDelete={onDelete} />)}
        </tbody>
      </table>
    </div>
  );
}
