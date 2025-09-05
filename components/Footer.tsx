import { Sparkles, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Servicii',
      links: [
        { label: 'Curățenie Rezidențială', page: 'servicii' },
        { label: 'Curățenie Comercială', page: 'servicii' },
        { label: 'Curățenie Generală', page: 'servicii' },
        { label: 'Curățenie Auto', page: 'servicii' },
      ]
    },
    {
      title: 'Companie',
      links: [
        { label: 'Despre Noi', page: 'acasa' },
        { label: 'Parteneri', page: 'parteneri' },
        { label: 'Proiecte', page: 'proiecte' },
        { label: 'Contact', page: 'contact' },
      ]
    },
    {
      title: 'Suport',
      links: [
        { label: 'Întrebări Frecvente', page: 'contact' },
        { label: 'Termeni și Condiții', page: 'terms' },
        { label: 'Politica Confidențialitate', page: 'privacy' },
        { label: 'Garanții', page: 'contact' },
      ]
    }
  ];

  return (
    <footer className="wisper-gradient text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-white/20 rounded-lg mr-3">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <span className="font-montserrat font-bold text-xl text-white">
                  WhisperCleaning
                </span>
              </div>
              <p className="text-white/90 mb-6 leading-relaxed">
                Liderul în servicii profesionale de curățenie din București. 
                Oferim soluții complete pentru casă, birou și auto cu rezultate garantate.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-white/80" />
                  <span className="text-white/90">+40 721 123 456</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-white/80" />
                  <span className="text-white/90">contact@wispercleaning.ro</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-white/80" />
                  <span className="text-white/90">Str. Victoriei nr. 123, București</span>
                </div>
              </div>
            </div>

            {/* Footer Sections */}
            {footerSections.map((section, index) => (
              <div key={index}>
                <h4 className="font-semibold text-white mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <button
                        onClick={() => {
                          setCurrentPage(link.page);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-white/80 hover:text-white transition-colors text-sm"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Media & Newsletter */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/20">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <span className="text-white/80 text-sm">Urmărește-ne:</span>
              <div className="flex gap-3">
                <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                  <Facebook className="h-5 w-5 text-white" />
                </button>
                <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                  <Instagram className="h-5 w-5 text-white" />
                </button>
                <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                  <Linkedin className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-white/80 text-sm">
                © {currentYear} WhisperCleaning. Toate drepturile rezervate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}