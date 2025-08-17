import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Eye, 
  MessageCircle, 
  Heart,
  Phone
} from 'lucide-react';
import { translations, formatCurrency } from '../i18n';

const PropertyCard = ({ property, language, onViewDetails, onContact }) => {
  const t = (key) => translations[language][key] || key;
  const isRTL = language === 'he';
  
  const wa = '972528070128'; // Temporary hardcode to ensure functionality
  const waHref = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(`שלום עמית, אשמח לקבל פרטים נוספים על הנכס: ${property.title[language]} במחיר ${formatCurrency(property.price, language)}`)}` : null;

  const handleViewDetails = () => {
    onViewDetails(property.id || property._id);
  };

  const handleContactAgent = () => {
    onContact(property);
  };

  const propertyType = {
    apartment: isRTL ? 'דירה' : 'Apartment',
    house: isRTL ? 'בית' : 'House',
    penthouse: isRTL ? 'פנטהאוז' : 'Penthouse',
    studio: isRTL ? 'סטודיו' : 'Studio'
  };

  return (
    <Card className="group overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
      {/* Property Image */}
      <div className="relative h-64 overflow-hidden">
        {(property.images && property.images.length > 0) || property.image ? (
          <img
            src={property.images?.[0] || property.image}
            alt={property.title[language]}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
            <div className="text-center text-emerald-600">
              <Square className="h-12 w-12 mx-auto mb-2" />
              <p className="text-sm font-medium">{t('No Image Available')}</p>
            </div>
          </div>
        )}
        
        {/* Property Type Badge */}
        <div className="absolute top-4 right-4">
          <Badge className="bg-white/90 text-gray-800 hover:bg-white/95 shadow-md">
            {propertyType[property.type] || property.type}
          </Badge>
        </div>

        {/* Favorite Button */}
        <button className="absolute top-4 left-4 p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all duration-200 group-hover:scale-110">
          <Heart className="h-4 w-4 text-gray-600 hover:text-red-500 transition-colors" />
        </button>

        {/* Price Overlay */}
        <div className="absolute bottom-4 right-4">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 rounded-lg shadow-lg">
            <p className="font-bold text-lg">
              {formatCurrency(property.price, language)}
            </p>
          </div>
        </div>
      </div>

      <CardContent className="p-6 space-y-4">
        {/* Property Title & Location */}
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            {property.title[language]}
          </h3>
          <div className={`flex items-center space-x-2 text-gray-600 ${isRTL ? 'space-x-reverse' : ''}`}>
            <MapPin className="h-4 w-4 text-emerald-600" />
            <span className="text-sm">{property.location[language]}</span>
          </div>
        </div>

        {/* Property Features */}
        <div className={`flex items-center space-x-6 ${isRTL ? 'space-x-reverse' : ''} py-3 border-t border-gray-100`}>
          <div className={`flex items-center space-x-2 ${isRTL ? 'space-x-reverse' : ''}`}>
            <Bed className="h-4 w-4 text-emerald-600" />
            <span className="text-sm font-medium text-gray-700">
              {property.bedrooms} {isRTL ? 'חדרים' : 'Beds'}
            </span>
          </div>
          <div className={`flex items-center space-x-2 ${isRTL ? 'space-x-reverse' : ''}`}>
            <Bath className="h-4 w-4 text-emerald-600" />
            <span className="text-sm font-medium text-gray-700">
              {property.bathrooms} {isRTL ? 'אמבטיות' : 'Baths'}
            </span>
          </div>
          <div className={`flex items-center space-x-2 ${isRTL ? 'space-x-reverse' : ''}`}>
            <Square className="h-4 w-4 text-emerald-600" />
            <span className="text-sm font-medium text-gray-700">
              {property.size} {isRTL ? 'מ"ר' : 'sqm'}
            </span>
          </div>
        </div>

        {/* Description */}
        {property.description && property.description[language] && (
          <p className="text-gray-600 text-sm line-clamp-2">
            {property.description[language]}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col space-y-3 pt-4 border-t border-gray-100">
          <Button
            onClick={handleViewDetails}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Eye className="h-4 w-4 mr-2" />
            {t('View Details')}
          </Button>
          
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={handleContactAgent}
              variant="outline"
              size="sm"
              className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 transition-all duration-200"
            >
              <Phone className="h-4 w-4 mr-1" />
              {isRTL ? 'התקשר' : 'Call'}
            </Button>
            
            {waHref && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-green-600 text-green-600 hover:bg-green-50 transition-all duration-200"
              >
                <a href={waHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  WhatsApp
                </a>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;