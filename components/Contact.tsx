'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon',
      details: ['+40 721 123 456', '+40 721 654 321'],
      available: 'Luni - Sâmbătă, 8:00 - 20:00'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['contact@wispercleaning.ro', 'info@wispercleaning.ro'],
      available: 'Răspuns în maxim 2 ore'
    },
    {
      icon: MapPin,
      title: 'Adresă',
      details: ['Str. Victoriei nr. 123', 'Sector 1, București'],
      available: 'Sediul central'
    },
    {
      icon: Clock,
      title: 'Program',
      details: ['Luni - Sâmbătă: 8:00 - 20:00', 'Duminică: la cerere'],
      available: 'Servicii de urgență 24/7'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-montserrat font-bold wisper-text-gradient mb-6">
            Contactează-ne
          </h2>
          <p className="text-xl text-gray-600">
            Suntem aici să răspundem la toate întrebările tale și să oferim 
            soluții personalizate pentru nevoile de curățenie.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Solicită o Ofertă Gratuită
            </h3>
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Numele tău *
                    </label>
                    <Input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Ion Popescu"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="ion@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Telefon *
                    </label>
                    <Input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="0721 123 456"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tip Serviciu
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Selectează serviciul</option>
                      <option value="residential">Curățenie Rezidențială</option>
                      <option value="commercial">Curățenie Comercială</option>
                      <option value="deep">Curățenie Generală</option>
                      <option value="car">Curățenie Auto</option>
                      <option value="other">Alte servicii</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mesajul tău
                  </label>
                  <Textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Descrie-ne nevoile tale și te vom contacta cu o ofertă personalizată..."
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg" 
                  className="w-full wisper-gradient text-white hover:opacity-90 font-semibold"
                >
                  Trimite Solicitarea
                  <Send className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  Prin trimiterea acestei solicitări, accepți{' '}
                  <span className="text-green-700 hover:underline cursor-pointer">
                    Termenii și Condițiile
                  </span>
                  {' '}și{' '}
                  <span className="text-green-700 hover:underline cursor-pointer">
                    Politica de Confidențialitate
                  </span>.
                </p>
              </form>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Mesaj Trimis cu Succes!
                </h3>
                <p className="text-gray-600">
                  Îți mulțumim pentru solicitare. Te vom contacta în cel mai scurt timp posibil.
                </p>
              </div>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Informații de Contact
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-3 wisper-gradient rounded-lg">
                      <info.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {info.title}
                      </h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-700">{detail}</p>
                      ))}
                      <p className="text-sm text-gray-500 mt-1">
                        {info.available}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Locația Noastră
              </h3>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p>Hartă Interactivă</p>
                  <p className="text-sm">Str. Victoriei nr. 123, Sector 1, București</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}