import { Link } from "react-router-dom";
import { Phone, MessageCircle, Menu, Globe } from "lucide-react";
import { useState } from "react";
import LanguageToggle from "./LanguageToggle";

export default function BrandHeader({ language = 'he', onLanguageChange }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const wa = '972528070128'; // Temporary hardcode to ensure functionality
  const waHref = wa ? `https://wa.me/${wa}?text=${encodeURIComponent("שלום עמית, אשמח לשוחח לגבי נכסי נדל״ן")}` : null;

  return (
    <header className="w-full bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-4 space-x-reverse">
            <div className="relative">
              <img 
                src={require('../assets/new-logo.jpg')} 
                alt="Amit Wolf Real Estate" 
                className="h-16 w-16 object-contain rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300" 
              />
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg blur opacity-25"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                עמית וולף
              </h1>
              <p className="text-sm text-emerald-600 font-medium">יועץ ומשווק נדל״ן</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 space-x-reverse">
            <LanguageToggle currentLanguage={language} onLanguageChange={onLanguageChange} />
            <a href="#properties" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-200">
              נכסים
            </a>
            <a href="#about" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-200">
              אודות
            </a>
            <a href="#contact" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-200">
              יצירת קשר
            </a>
            <Link to="/admin/login" className="text-gray-500 hover:text-emerald-600 transition-colors text-sm">
              כניסת אדמין
            </Link>
          </nav>

          {/* Contact Buttons */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <a 
              href="tel:+972528070128"
              className="hidden sm:inline-flex items-center space-x-2 space-x-reverse px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg font-medium transition-all duration-200 hover:shadow-md"
            >
              <Phone className="h-4 w-4" />
              <span>052-807-0128</span>
            </a>
            
            {waHref && (
              <a 
                href={waHref} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center space-x-2 space-x-reverse px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-medium rounded-lg transition-all duration-200 hover:shadow-lg transform hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            )}

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 bg-white/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-3">
              <a href="#properties" className="text-gray-700 hover:text-emerald-600 font-medium py-2">
                נכסים
              </a>
              <a href="#about" className="text-gray-700 hover:text-emerald-600 font-medium py-2">
                אודות
              </a>
              <a href="#contact" className="text-gray-700 hover:text-emerald-600 font-medium py-2">
                יצירת קשר
              </a>
              <a 
                href="tel:+972528070128"
                className="inline-flex items-center space-x-2 space-x-reverse text-emerald-600 font-medium py-2"
              >
                <Phone className="h-4 w-4" />
                <span>052-807-0128</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}