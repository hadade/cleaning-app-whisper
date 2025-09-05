'use client';

import { useState } from 'react';
import { Play, ExternalLink, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      id: 1,
      title: 'Renovare Apartament Luxury',
      type: 'Rezidențial',
      duration: '6 ore',
      beforeImage: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
      afterImage: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg',
      description: 'Curățenie completă după renovarea unui apartament de 4 camere în centrul Bucureștiului. Echipa noastră a realizat o curățenie profundă care a transformat spațiul.',
      challenges: [
        'Eliminarea prafului de construcții',
        'Curățarea resturilor de vopsea și adeziv', 
        'Dezinfectarea completă a spațiilor'
      ],
      results: [
        'Spațiu complet curat și gata de locuit',
        'Eliminarea completă a mirosurilor de renovare',
        'Client 100% mulțumit'
      ]
    },
    {
      id: 2,
      title: 'Birou Corporate 500m²',
      type: 'Comercial',
      duration: '4 ore',
      beforeImage: 'https://images.pexels.com/photos/4098343/pexels-photo-4098343.jpeg',
      afterImage: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg',
      description: 'Servicii regulate de curățenie pentru un birou corporate cu 50+ angajați. Menținerea unui standard înalt de igienă și curățenie în fiecare zi.',
      challenges: [
        'Program flexibil adaptat orelor de birou',
        'Curățenie discretă fără deranjarea activității',
        'Standarde înalte de igienă'
      ],
      results: [
        'Mediu de lucru curat și plăcut',
        'Reducerea bolilor profesionale',
        'Productivitate îmbunătățită'
      ]
    },
    {
      id: 3,
      title: 'Restaurant Fine Dining',
      type: 'HoReCa',
      duration: '3 ore',
      beforeImage: 'https://images.pexels.com/photos/3201920/pexels-photo-3201920.jpeg',
      afterImage: 'https://images.pexels.com/photos/1449773/pexels-photo-1449773.jpeg',
      description: 'Curățenie specializată pentru restaurant de categoria premium, respectând toate normele HACCP și standardele de igienă alimentară.',
      challenges: [
        'Respectarea normelor HACCP',
        'Curățenie bucătărie profesională',
        'Program nocturn pentru a nu deranja clienții'
      ],
      results: [
        'Conformitate 100% cu normele sanitare',
        'Mediu sigur pentru prepararea alimentelor',
        'Satisfacție completă din partea managementului'
      ]
    },
    {
      id: 4,
      title: 'Vilă cu Piscină',
      type: 'Rezidențial Premium',
      duration: '8 ore',
      beforeImage: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
      afterImage: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg',
      description: 'Curățenie completă pentru o vilă de 300m² cu piscină exterioară, grădină și multiple spații de recreere.',
      challenges: [
        'Curățenie spații exterioare extinse',
        'Întreținerea zonei piscine',
        'Coordonarea mai multor echipe'
      ],
      results: [
        'Vilă impecabilă pregătită pentru evenimente',
        'Piscină cristalină și zone exterioare curate',
        'Client fidel de 3 ani'
      ]
    }
  ];

  const videoProjects = [
    {
      title: 'Curățenie Birou - Timelapse',
      thumbnail: 'https://images.pexels.com/photos/4098343/pexels-photo-4098343.jpeg',
      duration: '2:30'
    },
    {
      title: 'Transformare Apartament',
      thumbnail: 'https://images.pexels.com/photos/4107278/pexels-photo-4107278.jpeg',
      duration: '3:45'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-montserrat font-bold wisper-text-gradient mb-6">
            Proiectele Noastre
          </h2>
          <p className="text-xl text-gray-600">
            Descoperă transformările pe care le-am realizat și calitatea muncii noastre 
            prin proiectele finalizate cu succes.
          </p>
        </div>

        {/* Project Gallery */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative">
                <div className="grid grid-cols-2 h-48">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.beforeImage}
                      alt={`${project.title} - Înainte`}
                      className="w-full h-full object-cover project-image"
                    />
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                      ÎNAINTE
                    </div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src={project.afterImage}
                      alt={`${project.title} - După`}
                      className="w-full h-full object-cover project-image"
                    />
                    <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
                      DUPĂ
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center">
                  <ExternalLink className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">
                    {project.type}
                  </span>
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {project.duration}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {project.description.substring(0, 100)}...
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Video Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center text-gray-900 mb-8">
            Video Prezentări
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {videoProjects.map((video, index) => (
              <div key={index} className="relative bg-gray-900 rounded-xl overflow-hidden group cursor-pointer">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-64 object-cover opacity-70"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 p-4 rounded-full group-hover:scale-110 transition-transform">
                    <Play className="h-8 w-8 text-green-700" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="font-semibold">{video.title}</h4>
                  <p className="text-sm text-gray-300">{video.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-gray-50 to-green-50 rounded-2xl p-8 border border-green-100">
            <Award className="h-12 w-12 text-green-700 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Vrei să fii următorul nostru proiect de succes?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Contactează-ne astăzi pentru o evaluare gratuită și să discutăm 
              cum putem transforma spațiul tău într-un mediu perfect curat.
            </p>
            <Button 
              size="lg" 
              className="wisper-gradient text-white hover:opacity-90 px-8"
            >
              Începe Proiectul Tău
            </Button>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        {selectedProject && (
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-semibold">
                {selectedProject.title}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-red-700">Înainte</h4>
                  <img
                    src={selectedProject.beforeImage}
                    alt="Înainte"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-green-700">După</h4>
                  <img
                    src={selectedProject.afterImage}
                    alt="După"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="font-semibold text-gray-900">Tip Proiect</div>
                  <div className="text-green-700">{selectedProject.type}</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">Durată</div>
                  <div className="text-green-700">{selectedProject.duration}</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">Status</div>
                  <div className="text-green-700">Finalizat</div>
                </div>
              </div>

              <div>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Provocări:</h4>
                    <ul className="space-y-2">
                      {selectedProject.challenges.map((challenge: string, index: number) => (
                        <li key={index} className="flex items-start gap-2 text-gray-600">
                          <div className="h-2 w-2 bg-red-500 rounded-full mt-2"></div>
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Rezultate:</h4>
                    <ul className="space-y-2">
                      {selectedProject.results.map((result: string, index: number) => (
                        <li key={index} className="flex items-start gap-2 text-gray-600">
                          <div className="h-2 w-2 bg-green-600 rounded-full mt-2"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button 
                  className="flex-1 wisper-gradient text-white"
                  onClick={() => setSelectedProject(null)}
                >
                  Solicită Serviciu Similar
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedProject(null)}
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