import { Link } from "react-router-dom";
import React, { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import PropertyCard from './PropertyCard';
import SearchFilters from './SearchFilters';
import LanguageToggle from './LanguageToggle';
import BrandHeader from './BrandHeader';
import AgentHero from './AgentHero';
import { mockTestimonials, mockAgent } from '../mockData';
import { translations, formatCurrency } from '../i18n';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Award, 
  Users, 
  Home, 
  Star,
  ChevronRight,
  CheckCircle,
  Send,
  MessageCircle
} from 'lucide-react';

const RealEstateHome = () => {
  const [language, setLanguage] = useState('he'); // Always Hebrew
  const [filters, setFilters] = useState({});
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [showAllProperties, setShowAllProperties] = useState(false);

  const t = (key) => translations.he[key] || key; // Always use Hebrew
  const isRTL = true; // Always RTL for Hebrew

  // Fetch properties from API
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';
        const response = await axios.get(`${BACKEND_URL}/api/properties`);
        setProperties(response.data.properties || []);
      } catch (error) {
        console.error('Error fetching properties:', error);
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  // Filter properties based on current filters
  const filteredProperties = useMemo(() => {
    let filtered = properties;

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(property =>
        property.title[language].toLowerCase().includes(searchLower) ||
        property.location[language].toLowerCase().includes(searchLower) ||
        property.type.toLowerCase().includes(searchLower)
      );
    }

    if (filters.type && filters.type !== 'all') {
      filtered = filtered.filter(property => property.type === filters.type);
    }

    if (filters.bedrooms && filters.bedrooms !== 'any') {
      filtered = filtered.filter(property => property.bedrooms >= parseInt(filters.bedrooms));
    }

    if (filters.bathrooms && filters.bathrooms !== 'any') {
      filtered = filtered.filter(property => property.bathrooms >= parseInt(filters.bathrooms));
    }

    if (filters.priceRange && filters.priceRange !== 'any') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(property => 
        property.price >= min && property.price <= max
      );
    }

    return filtered;
  }, [filters, language, properties]);

  const displayProperties = showAllProperties ? filteredProperties : filteredProperties.slice(0, 6);

  const handleSearch = () => {
    console.log('Searching with filters:', filters);
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const handleViewDetails = (propertyId) => {
    // Navigate to property details page
    window.location.href = `/property/${propertyId}`;
  };

  const handleContactAgent = (property) => {
    console.log('Contact agent for property:', property.title[language]);
    alert(`${isRTL ? 'יצירת קשר לגבי' : 'Contacting agent about'} ${property.title[language]}`);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';
      const response = await axios.post(`${BACKEND_URL}/api/contact`, contactForm);
      
      if (response.status === 200) {
        alert(isRTL ? 'תודה על פנייתך! עמית יחזור אליך בקרוב.' : 'Thank you for your message! Amit will contact you soon.');
        setContactForm({ name: '', email: '', phone: '', message: '' });
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      alert(isRTL ? 'שגיאה בשליחת ההודעה. אנא נסו שנית.' : 'Error sending message. Please try again.');
    }
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <BrandHeader language={language} onLanguageChange={setLanguage} />

      {/* Hero Section */}
      <AgentHero />

      {/* Search Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">{t('Find Your Dream Property')}</h2>
            <p className="text-gray-600 mt-2">{t('Search through our exclusive listings')}</p>
          </div>
          
          <SearchFilters
            language={language}
            filters={filters}
            onFiltersChange={setFilters}
            onSearch={handleSearch}
            onClear={handleClearFilters}
          />
        </div>
      </section>

      {/* Properties Section */}
      <section id="properties" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{t('Featured Properties')}</h2>
              <p className="text-gray-600 mt-2">
                {filteredProperties.length} {t('properties available')}
              </p>
            </div>
            
            {filteredProperties.length > 6 && (
              <Button 
                variant="outline" 
                onClick={() => setShowAllProperties(!showAllProperties)}
                className="hover:bg-gray-50"
              >
                {showAllProperties ? t('Show Less') : t('View All Properties')}
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              // Loading skeleton
              [...Array(6)].map((_, i) => (
                <Card key={i} className="shadow-lg border-0 animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-4">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                  </CardContent>
                </Card>
              ))
            ) : (
              displayProperties.map((property) => (
                <PropertyCard
                  key={property.id || property._id}
                  property={property}
                  language={language}
                  onViewDetails={handleViewDetails}
                  onContact={handleContactAgent}
                />
              ))
            )}
          </div>

          {!loading && filteredProperties.length === 0 && (
            <div className="text-center py-16">
              <Home className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('No Properties Found')}</h3>
              <p className="text-gray-600">{t('Try adjusting your search filters to find more properties.')}</p>
              <Button 
                onClick={handleClearFilters}
                className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {t('Clear Filters')}
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">{t('What Clients Say')}</h2>
            <p className="text-gray-600 mt-2">{t('Trusted by families across the region')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="shadow-lg border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.text[language]}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name[language]}</p>
                    <p className="text-sm text-gray-600">{testimonial.location[language]}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">{t('Get In Touch')}</h2>
            <p className="text-gray-600 mt-2">{t("Ready to find your dream home? Let's talk!")}</p>
          </div>

          <Card className="shadow-xl border-0">
            <CardContent className="p-8">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('Name')} *</label>
                    <Input
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      className="h-12"
                      placeholder={t('Your full name')}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('Email')} *</label>
                    <Input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      className="h-12"
                      placeholder={t('your.email@example.com')}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('Phone')}</label>
                  <Input
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                    className="h-12"
                    placeholder={t('(555) 123-4567')}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('Message')} *</label>
                  <Textarea
                    required
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    placeholder={t('Tell me about your dream home or any questions you have...')}
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                  <Send className="h-5 w-5 mr-2" />
                  {t('Send Message')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
            <div className="md:col-span-2 space-y-6">
              <div className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
                <img 
                  src={require('../assets/new-logo.jpg')} 
                  alt="Amit Wolf Real Estate" 
                  className="h-16 w-16 object-contain rounded-lg shadow-md" 
                />
                <div>
                  <h3 className="text-2xl font-bold text-white">{isRTL ? 'עמית וולף | נדל״ן' : 'Amit Wolf | Real Estate'}</h3>
                  <p className="text-emerald-400 font-medium">{mockAgent.title[language]} • {isRTL ? `רישיון ${mockAgent.licenseNumber}` : `License ${mockAgent.licenseNumber}`}</p>
                </div>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                {mockAgent.bio[language]}
              </p>
              
              {/* WhatsApp Footer Button */}
              <div className="pt-4">
                <a 
                  href={`https://wa.me/972528070128?text=${encodeURIComponent("שלום עמית, אשמח לשוחח לגבי שירותי הנדל״ן שלך")}`}
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center space-x-3 space-x-reverse px-6 py-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{isRTL ? 'שלחו הודעה בוואטסאפ' : 'Send WhatsApp Message'}</span>
                </a>
              </div>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-emerald-400 mb-4">{t('Contact Info')}</h4>
              <div className="space-y-4 text-gray-300">
                <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                  <div className="p-2 bg-emerald-600/20 rounded-lg">
                    <Phone className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">052-807-0128</p>
                    <p className="text-sm text-gray-400">{isRTL ? 'זמין 24/7' : 'Available 24/7'}</p>
                  </div>
                </div>
                <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                  <div className="p-2 bg-emerald-600/20 rounded-lg">
                    <Mail className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">amit@wolf-realestate.com</p>
                    <p className="text-sm text-gray-400">{isRTL ? 'מענה מהיר' : 'Quick Response'}</p>
                  </div>
                </div>
                <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                  <div className="p-2 bg-emerald-600/20 rounded-lg">
                    <MapPin className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{isRTL ? 'קריית אונו והאזור' : 'Kiryat Ono & Area'}</p>
                    <p className="text-sm text-gray-400">{isRTL ? 'אזור השירות' : 'Service Area'}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Services */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-emerald-400 mb-4">{t('Services')}</h4>
              <ul className="space-y-3 text-gray-300">
                {mockAgent.specialties[language].map((specialty, index) => (
                  <li key={index} className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''} hover:text-white transition-colors`}>
                    <CheckCircle className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    <span>{specialty}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-4 mt-6 border-t border-gray-700">
                <p className="text-emerald-400 font-semibold mb-2">{isRTL ? 'שעות פעילות:' : 'Working Hours:'}</p>
                <p className="text-gray-300 text-sm">
                  {isRTL ? 'ראשון - חמישי: 9:00 - 21:00' : 'Sun - Thu: 9:00 - 21:00'}
                </p>
                <p className="text-gray-300 text-sm">
                  {isRTL ? 'שישי: 9:00 - 14:00' : 'Fri: 9:00 - 14:00'}
                </p>
              </div>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-center md:text-right">
                &copy; 2025 {isRTL ? 'עמית וולף | משווק נדל״ן מוסמך' : 'Amit Wolf | Licensed Real Estate Marketer'}. 
                {' '}{t('All rights reserved')}
              </p>
              <div className="flex items-center space-x-4 space-x-reverse">
                <span className="text-gray-500 text-sm">{isRTL ? 'בניה ועיצוב:' : 'Built with:'}</span>
                <div className="flex items-center space-x-1 space-x-reverse">
                  <span className="text-emerald-400 text-sm font-medium">React</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-emerald-400 text-sm font-medium">Tailwind</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RealEstateHome;