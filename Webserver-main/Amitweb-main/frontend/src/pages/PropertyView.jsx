
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import api from "../lib/api";

export default function PropertyView(){
  const { id } = useParams();
  const [p, setP] = useState(null);

  useEffect(()=>{
    async function load(){ 
      const { data } = await api.get(`/properties/${id}`);
      setP(data); 
    }
    load();
  }, [id]);

  if (!p) return <div className="max-w-4xl mx-auto p-4">טוען...</div>;
  const title = p?.title?.he || p?.title?.en || "נכס";
  const desc = p?.description?.he || p?.description?.en || "";
  const img = p?.images?.[0];
  const price = p?.price;

  const jsonLd = {
    "@context":"https://schema.org",
    "@type":"Apartment",
    "name": title,
    "description": desc,
    "address": { "@type":"PostalAddress", "addressLocality": p.city, "streetAddress": p.address || "" },
    "image": p.images || [],
    "offers": {
      "@type":"Offer",
      "price": price,
      "priceCurrency":"ILS"
    }
  };

  return (
    <HelmetProvider>
      <Helmet>
        <link rel="canonical" href={window.location.href} />
        <title>{title} | נכס</title>
        <meta name="description" content={desc.slice(0, 150)} />
        {img && <meta property="og:image" content={img} />}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-1">{title}</h1>
        <div className="mb-3 flex gap-2">
          <button onClick={()=>navigator.clipboard.writeText(window.location.href)} className="bg-gray-200 px-3 py-1 rounded">העתק קישור</button>
          <a target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(title+" ")+encodeURIComponent(window.location.href)}`} className="bg-green-500 text-white px-3 py-1 rounded">שתף ב‑WhatsApp</a>
          {navigator.share && <button onClick={()=>navigator.share({ title, url: window.location.href })} className="bg-blue-600 text-white px-3 py-1 rounded">שתף...</button>}
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            {img && <img src={img} alt={title} className="w-full rounded" />}
            <div className="grid grid-cols-3 gap-2 mt-2">
              {(p.images || []).slice(1).map((u,i)=>(
                <img key={i} src={u} alt={`${title} ${i+2}`} className="w-full h-24 object-cover rounded" />
              ))}
            </div>
          </div>
          <div>
            <div className="space-y-2">
              <div><strong>עיר:</strong> {p.city}</div>
              {p.address && <div><strong>כתובת:</strong> {p.address}</div>}
              {p.rooms != null && <div><strong>חדרים:</strong> {p.rooms}</div>}
              {p.area_sqm != null && <div><strong>מ"ר:</strong> {p.area_sqm}</div>}
              {price != null && <div className="text-xl font-semibold">{price.toLocaleString('he-IL')} ₪</div>}
            </div>
            <p className="mt-4 text-gray-700">{desc}</p>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
}
