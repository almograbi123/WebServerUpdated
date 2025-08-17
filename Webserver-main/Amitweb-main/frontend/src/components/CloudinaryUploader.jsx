
import { useState } from "react";

export default function CloudinaryUploader({ onUploaded, multiple=false, folder='properties' }){
  const [loading, setLoading] = useState(false);
  const cloud = import.meta.env.VITE_CLOUDINARY_CLOUD;

  async function handleFiles(files){
    if (!cloud){ alert("חסר CLOUDINARY_CLOUD ב-.env"); return; }
    setLoading(true);
    // fetch signed params from backend
    const signRes = await fetch(`${import.meta.env.VITE_API_BASE || ''}/cloudinary/sign`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ folder }) });
    if (!signRes.ok){ alert('שגיאה בחתימה ל-Cloudinary'); setLoading(false); return; }
    const { signature, timestamp, api_key } = await signRes.json();
    try {
      const urls = [];
      for (const file of files){
        const form = new FormData();
        form.append("file", file);
        form.append("api_key", api_key);
        form.append("timestamp", timestamp);
        form.append("signature", signature);
        form.append("folder", folder);
        const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method:"POST", body: form });
        const data = await res.json();
        if (data.secure_url) urls.push(data.secure_url);
      }
      onUploaded?.(urls);
    } finally {
      setLoading(false);
    }
  }

  return (
    <label className="inline-flex items-center gap-2 cursor-pointer">
      <input type="file" accept="image/*" multiple={multiple} onChange={e=>handleFiles(e.target.files)} hidden />
      <span className="bg-purple-600 text-white px-3 py-2 rounded">{loading ? "מעלה..." : "העלה תמונות"}</span>
    </label>
  );
}
