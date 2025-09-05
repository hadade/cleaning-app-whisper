import { Star, Quote, Award, Users, ThumbsUp, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Partners() {
  const partners = [
    {
      name: 'Hotel Radisson',
      logo: '🏨',
      description: 'Parteneriat pentru mentenanța hotelurilor'
    },
    {
      name: 'Office Complex Central',
      logo: '🏢',
      description: 'Curățenie zilnică pentru 15 birouri'
    },
    {
      name: 'Restaurant La Mama',
      logo: '🍽️',
      description: 'Servicii specializate HoReCa'
    },
    {
      name: 'Clinica MedLife',
      logo: '🏥',
      description: 'Dezinfectare medicală specializată'
    }
  ];

  const reviews = [
    {
      name: 'Maria Popescu',
      role: 'Proprietar Apartament',
      rating: 5,
      comment: 'Excelenți! Vin de 2 ani la mine acasă și sunt întotdeauna foarte mulțumită. Echipa este profesională și atentă la detalii. Casa miroase incredibil după fiecare curățenie.',
      avatar: '👩‍💼'
    },
    {
      name: 'Alexandru Ionescu',
      role: 'Manager Birou',
      rating: 5,
      comment: 'Colaborăm cu WhisperCleaning pentru biroul nostru de 6 luni. Calitatea serviciilor este constantă, iar echipa este foarte de încredere. Recomand cu încredere!',
      avatar: '👨‍💼'
    },
    {
      name: 'Elena Dumitrescu',
      role: 'Proprietar Restaurant',
      rating: 5,
      comment: 'Servicii excepționale pentru restaurantul nostru. Înțeleg perfect standardele HoReCa și respectă toate normele. Prețuri corecte și rezultate impecabile.',
      avatar: '👩‍🍳'
    },
    {
      name: 'Mihai Constantin',
      role: 'Proprietar Vilă',
      rating: 5,
      comment: 'Am o vilă mare și WhisperCleaning face o treabă fantastică. Sunt punctuali, organizați și foarte atenți. Casa arată mereu perfect după vizita lor.',
      avatar: '🏡'
    }
  ];

  const stats = [
    { icon: Users, value: '500+', label: 'Clienți Activi' },
    { icon: CheckCircle, value: '5000+', label: 'Servicii Finalizate' },
    { icon: Award, value: '4.9/5', label: 'Rating Mediu' },
    { icon: ThumbsUp, value: '98%', label: 'Clienți Mulțumiți' }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-montserrat font-bold wisper-text-gradient mb-6">
            Partenerii Și Clienții Noștri
          </h2>
          <p className="text-xl text-gray-600">
            Încrederea clienților noștri este cea mai bună dovadă a calității serviciilor oferite.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-md">
              <stat.icon className="h-12 w-12 text-green-700 mx-auto mb-4" />
              <div className="text-3xl font-bold wisper-text-gradient mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Partners */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center text-gray-900 mb-8">
            Parteneri de Încredere
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">{partner.logo}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{partner.name}</h4>
                <p className="text-gray-600 text-sm">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div>
          <h3 className="text-2xl font-semibold text-center text-gray-900 mb-8">
            Recenzii de la Clienți
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-600">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{review.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">({review.rating}/5)</span>
                    </div>
                    <blockquote className="text-gray-700 mb-3 italic">
                      "{review.comment}"
                    </blockquote>
                    <div>
                      <div className="font-semibold text-gray-900">{review.name}</div>
                      <div className="text-sm text-gray-600">{review.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="wisper-gradient rounded-2xl p-8 text-white">
            <Quote className="h-12 w-12 mx-auto mb-4 text-white/80" />
            <h3 className="text-2xl font-semibold mb-4">
              Alătură-te comunității de clienți mulțumiți!
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Peste 500 de clienți ne-au ales pentru calitatea și profesionalismul serviciilor noastre. 
              Fii următorul care beneficiază de standardele noastre înalte.
            </p>
            <Button 
              size="lg" 
              className="bg-white text-green-800 hover:bg-gray-100 px-8"
            >
              Începe Colaborarea
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}