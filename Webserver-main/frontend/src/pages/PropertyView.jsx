
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import api from "../lib/api";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Bed,
  Bath,
  Square,
  ArrowLeft,
  Share2,
  Copy,
  MessageSquare,
  Heart
} from "lucide-react";
import { translations } from "../i18n";

export default function PropertyView(){
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [language, setLanguage] = useState('he');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const t = (key) => translations[language][key] || key;
  const isRTL = language === 'he';

  useEffect(()=>{
    async function loadProperty(){ 
      try {
        const { data } = await api.get(`/properties/${id}`);
        setProperty(data);
      } catch (err) {
        console.error('Error loading property:', err);
        setError('שגיאה בטעינת הנכס');
      } finally {
        setLoading(false);
      }
    }
    loadProperty();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">טוען פרטי נכס...</p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">הנכס לא נמצא</h1>
          <p className="text-gray-600 mb-4">{error || 'הנכס המבוקש לא קיים במערכת'}</p>
          <Link to="/">
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
              <ArrowLeft className="h-4 w-4 mr-2" />
              חזור לעמוד הבית
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const title = property.title?.[language] || property.title?.he || property.title?.en || "נכס";
  const description = property.description?.[language] || property.description?.he || property.description?.en || "";
  const location = property.location?.[language] || property.location?.he || property.location?.en || "";
  const features = property.features?.[language] || property.features?.he || [];
  const contactInfo = property.contactInfo || {};

  const formatPrice = (price) => {
    return new Intl.NumberFormat('he-IL', {
      style: 'currency',
      currency: 'ILS',
      minimumFractionDigits: 0
    }).format(price);
  };

  const shareProperty = () => {
    const url = window.location.href;
    const text = `${title} - ${formatPrice(property.price)}`;
    
    if (navigator.share) {
      navigator.share({ title: text, url });
    } else {
      navigator.clipboard.writeText(url);
      alert('הקישור הועתק ללוח');
    }
  };

  const whatsappShare = () => {
    const url = window.location.href;
    const text = `${title} - ${formatPrice(property.price)} ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "name": title,
    "description": description,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": location
    },
    "image": property.image,
    "offers": {
      "@type": "Offer",
      "price": property.price,
      "priceCurrency": "ILS"
    },
    "floorSize": {
      "@type": "QuantitativeValue",
      "value": property.sqft,
      "unitText": "SQM"
    },
    "numberOfRooms": property.bedrooms,
    "numberOfBathroomsTotal": property.bathrooms
  };

  return (
    <HelmetProvider>
      <div className={`min-h-screen bg-gray-50 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        <Helmet>
          <title>{title} | עמית וולף נדל"ן</title>
          <meta name="description" content={description.slice(0, 160)} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description.slice(0, 160)} />
          {property.image && <meta property="og:image" content={property.image} />}
          <meta property="og:type" content="website" />
          <link rel="canonical" href={window.location.href} />
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        </Helmet>

        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center text-emerald-600 hover:text-emerald-700">
                <ArrowLeft className="h-5 w-5 mr-2" />
                חזור לעמוד הבית
              </Link>
              
              <div className="flex items-center space-x-4 space-x-reverse">
                <Button variant="outline" onClick={shareProperty} className="hidden sm:flex">
                  <Share2 className="h-4 w-4 mr-2" />
                  שתף
                </Button>
                <Button onClick={whatsappShare} className="bg-green-600 hover:bg-green-700 text-white">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  שתף בוואטסאפ
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Property Images */}
              {property.image && (
                <Card className="mb-8 overflow-hidden">
                  <img 
                    src={property.image} 
                    alt={title}
                    className="w-full h-96 object-cover"
                  />
                </Card>
              )}

              {/* Property Details */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="mb-6">
                    <Badge className="mb-4 bg-emerald-100 text-emerald-800 border-emerald-200">
                      {property.type === 'house' ? 'בית' : 
                       property.type === 'condo' ? 'דירה' : 
                       property.type === 'townhouse' ? 'בית עירוני' : property.type}
                    </Badge>
                    
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
                    
                    <div className="flex items-center text-gray-600 mb-4">
                      <MapPin className="h-5 w-5 mr-2" />
                      <span className="text-lg">{location}</span>
                    </div>
                    
                    <div className="text-3xl font-bold text-emerald-600 mb-6">
                      {formatPrice(property.price)}
                    </div>
                  </div>

                  {/* Property Stats */}
                  <div className="grid grid-cols-3 gap-6 mb-8 p-4 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <Bed className="h-8 w-8 mx-auto text-emerald-600 mb-2" />
                      <div className="text-2xl font-bold text-gray-900">{property.bedrooms}</div>
                      <div className="text-gray-600">חדרי שינה</div>
                    </div>
                    <div className="text-center">
                      <Bath className="h-8 w-8 mx-auto text-emerald-600 mb-2" />
                      <div className="text-2xl font-bold text-gray-900">{property.bathrooms}</div>
                      <div className="text-gray-600">חדרי רחצה</div>
                    </div>
                    <div className="text-center">
                      <Square className="h-8 w-8 mx-auto text-emerald-600 mb-2" />
                      <div className="text-2xl font-bold text-gray-900">{property.sqft}</div>
                      <div className="text-gray-600">מ"ר</div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">תיאור הנכס</h2>
                    <p className="text-gray-700 leading-relaxed text-lg">{description}</p>
                  </div>

                  {/* Features */}
                  {features && features.length > 0 && (
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">מאפיינים</h2>
                      <div className="flex flex-wrap gap-2">
                        {features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-sm">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Phone className="h-10 w-10 text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{contactInfo.name || 'עמית וולף'}</h3>
                    <p className="text-gray-600">משווק נדל"ן מורשה</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <Phone className="h-5 w-5 text-emerald-600" />
                      <span className="text-lg">{contactInfo.phone || '050-123-4567'}</span>
                    </div>
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <Mail className="h-5 w-5 text-emerald-600" />
                      <span>{contactInfo.email || 'amit.wolf@realestate.co.il'}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                      <Phone className="h-5 w-5 mr-2" />
                      התקשר עכשיו
                    </Button>
                    <Button variant="outline" className="w-full" onClick={whatsappShare}>
                      <MessageSquare className="h-5 w-5 mr-2" />
                      שלח וואטסאפ
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Mail className="h-5 w-5 mr-2" />
                      שלח אימייל
                    </Button>
                  </div>

                  <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">מעוניין בנכס?</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      השאר פרטים ונחזור אליך בהקדם האפשרי
                    </p>
                    <Button variant="outline" className="w-full text-emerald-600 border-emerald-600 hover:bg-emerald-600 hover:text-white">
                      השאר פרטים
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
}
