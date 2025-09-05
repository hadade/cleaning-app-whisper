'use client';

import { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navigation({ currentPage, setCurrentPage }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'acasa', label: 'Acasă' },
    { id: 'servicii', label: 'Servicii' },
    { id: 'parteneri', label: 'Parteneri' },
    { id: 'proiecte', label: 'Proiectele Noastre' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavClick('acasa')}
          >
            <div className="p-2 wisper-gradient rounded-lg mr-3 group-hover:scale-105 transition-transform">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="font-montserrat font-bold text-xl wisper-text-gradient">
              WhisperCleaning
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-medium transition-colors duration-200 ${
                  currentPage === item.id
                    ? 'text-green-800 border-b-2 border-green-800'
                    : 'text-gray-700 hover:text-green-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button 
              className="wisper-gradient text-white hover:opacity-90 transition-opacity"
              onClick={() => handleNavClick('contact')}
            >
              Solicită Ofertă
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-green-700 hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    currentPage === item.id
                      ? 'text-green-800 bg-green-50'
                      : 'text-gray-700 hover:text-green-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button 
                className="w-full mt-4 wisper-gradient text-white"
                onClick={() => handleNavClick('contact')}
              >
                Solicită Ofertă
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}