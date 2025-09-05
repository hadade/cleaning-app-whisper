'use client';

import { useState } from 'react';
import { Home, Building2, Wrench, Car, ArrowRight, Check, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function Services() {
  const [selectedService, setSelectedService] = useState<any>(null);

  const services = [
    {
      id: 'residential',
      icon: Home,
      title: 'Curățenie Rezidențială',
      shortDescription: 'Servicii complete de curățenie pentru casa ta',
      price: 'de la 80 RON',
      image: 'https://images.pexels.com/photos/4107278/pexels-photo-4107278.jpeg',
      details: {
        description: 'Oferim servicii complete de curățenie pentru locuințe, adaptate nevoilor tale specifice. Echipa noastră profesională se ocupă de fiecare detaliu pentru a-ți transforma casa într-un spațiu curat și confortabil.',
        includes: [
          'Aspirarea și spălarea podelelor',
          'Curățarea și dezinfectarea băilor',
          'Curățarea bucătăriei și electronicelor',
          'Ștergerea prafului pe toate suprafețele',
          'Curățarea geamurilor interioare',
          'Organizarea spațiilor de depozitare'
        ],
        duration: '2-4 ore',
        frequency: 'Săptămânal, bi-săptămânal sau la cerere',
        guarantee: 'Garanție 100% pentru satisfacție'
      }
    },
    {
      id: 'commercial',
      icon: Building2,
      title: 'Curățenie Comercială',
      shortDescription: 'Soluții profesionale pentru birouri și spații comerciale',
      price: 'de la 150 RON',
      image: 'https://images.pexels.com/photos/4098343/pexels-photo-4098343.jpeg',
      details: {
        description: 'Servicii specializate de curățenie pentru birouri, magazine, restaurante și alte spații comerciale. Înțelegem importanța unui mediu curat pentru succesul afacerii tale.',
        includes: [
          'Curățenie zilnică sau periodică',
          'Dezinfectarea spațiilor de lucru',
          'Curățarea și întreținerea podelelor',
          'Golirea coșurilor de gunoi',
          'Curățarea băilor și bucătăriilor',
          'Servicii de curățenie după construcții'
        ],
        duration: '1-6 ore (în funcție de spațiu)',
        frequency: 'Zilnic, săptămânal sau lunar',
        guarantee: 'Contract cu garanții de calitate'
      }
    },
    {
      id: 'deep',
      icon: Wrench,
      title: 'Curățenie Generală',
      shortDescription: 'Curățenie profundă pentru toate zonele',
      price: 'de la 200 RON',
      image: 'https://images.pexels.com/photos/4099471/pexels-photo-4099471.jpeg',
      details: {
        description: 'Serviciul nostru de curățenie generală include o curățare profundă și detaliată a întregului spațiu, ideală pentru mutări, evenimente speciale sau curățenie sezonieră.',
        includes: [
          'Curățarea în profunzime a tuturor camerelor',
          'Spălarea geamurilor interior și exterior',
          'Curățarea dulapurilor pe interior',
          'Dezinfectarea completă a băilor',
          'Curățarea aparatelor electrocasnice',
          'Eliminarea petelor și urmelor dificile'
        ],
        duration: '4-8 ore',
        frequency: 'La cerere sau sezoniera',
        guarantee: 'Revisitare gratuită în 48 de ore'
      }
    },
    {
      id: 'car',
      icon: Car,
      title: 'Curățenie Auto',
      shortDescription: 'Spălare și curățenie completă pentru vehicule',
      price: 'de la 120 RON',
      image: 'https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg',
      details: {
        description: 'Servicii complete de curățenie auto, de la spălare exterioară până la curățenie detaliată a interiorului. Redăm strălucirea și prospețimea vehiculului tău.',
        includes: [
          'Spălare exterioară cu șamponare',
          'Aspirarea interiorului complet',
          'Curățarea și îngrijirea tapițeriei',
          'Curățarea geamurilor și oglinzilor',
          'Dezinfectarea suprafețelor',
          'Aplicarea produselor de protecție'
        ],
        duration: '1-3 ore',
        frequency: 'La cerere',
        guarantee: 'Rezultate vizibile sau banii înapoi'
      }
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-montserrat font-bold wisper-text-gradient mb-6">
            Serviciile Noastre
          </h2>
          <p className="text-xl text-gray-600">
            Descoperă gama completă de servicii de curățenie profesională, 
            adaptate perfect nevoilor tale specifice.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover project-image"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-4 right-4 p-2 wisper-gradient rounded-full">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {service.shortDescription}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold wisper-text-gradient">
                    {service.price}
                  </span>
                  <ArrowRight className="h-5 w-5 text-green-700 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-gray-50 to-green-50 rounded-2xl p-8 border border-green-100">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Ai nevoie de o consultație personalizată?
            </h3>
            <p className="text-gray-600 mb-6">
              Contactează-ne pentru o evaluare gratuită și o ofertă adaptată nevoilor tale.
            </p>
            <Button 
              size="lg" 
              className="wisper-gradient text-white hover:opacity-90 px-8"
            >
              Solicită Consultație Gratuită
            </Button>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        {selectedService && (
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-semibold flex items-center gap-3">
                <selectedService.icon className="h-8 w-8 text-green-700" />
                {selectedService.title}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-64 object-cover rounded-lg"
              />
              
              <p className="text-gray-700 leading-relaxed">
                {selectedService.details.description}
              </p>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-600" />
                  Ce Include:
                </h4>
                <ul className="space-y-2">
                  {selectedService.details.includes.map((item: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <Clock className="h-6 w-6 text-green-700 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900">Durată</div>
                  <div className="text-sm text-gray-600">{selectedService.details.duration}</div>
                </div>
                <div className="text-center">
                  <div className="h-6 w-6 text-green-700 mx-auto mb-2 font-bold">↻</div>
                  <div className="font-semibold text-gray-900">Frecvența</div>
                  <div className="text-sm text-gray-600">{selectedService.details.frequency}</div>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 text-green-700 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900">Garanție</div>
                  <div className="text-sm text-gray-600">{selectedService.details.guarantee}</div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button 
                  className="flex-1 wisper-gradient text-white"
                  onClick={() => setSelectedService(null)}
                >
                  Solicită Ofertă
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedService(null)}
                >
                  Închide
                </Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}