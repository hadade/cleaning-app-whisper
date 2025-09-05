import { Users, Target, Heart, Zap } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Users,
      title: 'Echipă Expertă',
      description: 'Personal calificat cu experiență vastă în domeniul curățeniei profesionale.'
    },
    {
      icon: Target,
      title: 'Rezultate Precise',
      description: 'Atenție la detalii și standarde înalte pentru fiecare proiect.'
    },
    {
      icon: Heart,
      title: 'Grijă pentru Mediu',
      description: 'Utilizăm doar produse ecologice, sigure pentru familie și mediu.'
    },
    {
      icon: Zap,
      title: 'Eficiență Maximă',
      description: 'Procese optimizate pentru rezultate rapide și durabile.'
    }
  ];

  return (
    <section id="despre" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-montserrat font-bold wisper-text-gradient mb-6">
            Despre WhisperCleaning
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Cu peste 5 ani de experiență în industria curățeniei, 
            WhisperCleaning s-a impus ca lider în furnizarea de servicii 
            profesionale de curățenie pentru locuințe și birouri.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Misiunea Noastră
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Credem că un mediu curat contribuie esențial la calitatea vieții. 
              De aceea, ne dedicăm să oferim servicii de curățenie de înaltă calitate, 
              folosind tehnologii moderne și produse prietenoase cu mediul.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Fiecare membru al echipei noastre este instruit să respecte cele mai 
              înalte standarde de calitate și să trateze casa sau biroul tău cu 
              aceeași grijă ca și propria locuință.
            </p>
          </div>
          
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/4107278/pexels-photo-4107278.jpeg"
              alt="Echipa WhisperCleaning"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold wisper-text-gradient">5+</div>
                <div className="text-sm text-gray-600">Ani Experiență</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow group"
            >
              <div className="inline-flex items-center justify-center p-3 wisper-gradient rounded-full mb-4 group-hover:scale-110 transition-transform">
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                {value.title}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}