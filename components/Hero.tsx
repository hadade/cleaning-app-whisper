'use client';

import { ArrowRight, Shield, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroProps {
  onContactClick?: () => void;
}

export default function Hero({ onContactClick }: HeroProps) {
  const features = [
    {
      icon: Shield,
      title: 'Siguranță Garantată',
      description: 'Produse ecologice și echipe verificate'
    },
    {
      icon: Clock,
      title: 'Program Flexibil',
      description: 'Ne adaptăm programului tău'
    },
    {
      icon: Award,
      title: 'Calitate Premium',
      description: 'Rezultate excepționale de fiecare dată'
    }
  ];

  return (
    <section className="pt-16 pb-20 wisper-gradient-reverse">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in-up">
            <h1 className="text-5xl lg:text-6xl font-montserrat font-bold leading-tight">
              <span className="text-white">Curățenie</span><br />
              <span className="text-gray-200">Profesională</span><br />
              <span className="text-white">cu Wisper</span>
            </h1>
            
            <p className="text-xl text-gray-200 leading-relaxed max-w-lg">
              Transformăm spațiile tale într-un mediu curat și sănătos. 
              Echipă profesională, tehnologii moderne și rezultate garantate.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-white text-green-800 hover:bg-gray-100 font-semibold px-8 py-4 text-lg group"
                onClick={onContactClick}
              >
                Solicită Ofertă Gratuită
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-green-800 px-8 py-4 text-lg"
              >
                Vezi Serviciile
              </Button>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6 pt-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{feature.title}</h3>
                    <p className="text-sm text-gray-200">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative animate-fade-in-up">
            <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <img
                src="https://images.pexels.com/photos/4098343/pexels-photo-4098343.jpeg"
                alt="Servicii profesionale de curățenie"
                className="w-full h-96 object-cover rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-800">500+</div>
                  <div className="text-sm text-gray-600">Clienți Mulțumiți</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}