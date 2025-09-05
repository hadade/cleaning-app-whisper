export default function PrivacyPolicy() {
  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-16">
          <h1 className="text-4xl font-montserrat font-bold wisper-text-gradient mb-8">
            Politica de Confidențialitate
          </h1>
          <p className="text-gray-600 mb-8">
            Ultima actualizare: {new Date().toLocaleDateString('ro-RO')}
          </p>

          <div className="prose prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introducere</h2>
              <p className="text-gray-700 leading-relaxed">
                WhisperCleaning SRL ("noi", "compania noastră") respectă confidențialitatea 
                datelor dumneavoastră personale și se angajează să protejeze informațiile pe 
                care ni le furnizați. Această politică explică cum colectăm, folosim și 
                protejăm datele dumneavoastră personale.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Date Colectate</h2>
              <p className="text-gray-700 leading-relaxed mb-4">Colectăm următoarele categorii de date:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Date de identificare: nume, prenume, număr de telefon, adresă email</li>
                <li>Date de contact: adresa de domiciliu sau de la locul de muncă</li>
                <li>Informații despre serviciile solicitate și preferințele dumneavoastră</li>
                <li>Date despre utilizarea site-ului web și interacțiunile cu serviciile noastre</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Utilizarea Datelor</h2>
              <p className="text-gray-700 leading-relaxed mb-4">Folosim datele dumneavoastră pentru:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Prestarea serviciilor de curățenie solicitate</li>
                <li>Comunicarea cu dumneavoastră despre serviciile noastre</li>
                <li>Îmbunătățirea calității serviciilor oferite</li>
                <li>Trimiterea de oferte și promoții (cu consimțământul dumneavoastră)</li>
                <li>Respectarea obligațiilor legale și fiscale</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Partajarea Datelor</h2>
              <p className="text-gray-700 leading-relaxed">
                Nu vindem, nu închiriem și nu partajăm datele dumneavoastră personale cu 
                terțe părți în scopuri comerciale. Datele pot fi partajate doar în situații 
                strict necesare pentru prestarea serviciilor sau când legea ne obligă.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Securitatea Datelor</h2>
              <p className="text-gray-700 leading-relaxed">
                Implementăm măsuri tehnice și organizaționale adecvate pentru a proteja 
                datele dumneavoastră împotriva accesului neautorizat, alterării, divulgării 
                sau distrugerii accidentale.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Drepturile Dumneavoastră</h2>
              <p className="text-gray-700 leading-relaxed mb-4">În conformitate cu GDPR, aveți următoarele drepturi:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Dreptul de acces la datele personale</li>
                <li>Dreptul de rectificare a datelor inexacte</li>
                <li>Dreptul de ștergere a datelor ("dreptul de a fi uitat")</li>
                <li>Dreptul de restricționare a prelucrării</li>
                <li>Dreptul la portabilitatea datelor</li>
                <li>Dreptul de opoziție față de prelucrare</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Contact</h2>
              <p className="text-gray-700 leading-relaxed">
                Pentru orice întrebări despre această politică sau pentru exercitarea 
                drepturilor dumneavoastră, ne puteți contacta la:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mt-4">
                <p className="text-gray-700">Email: contact@wispercleaning.ro</p>
                <p className="text-gray-700">Telefon: +40 721 123 456</p>
                <p className="text-gray-700">Adresă: Str. Victoriei nr. 123, Sector 1, București</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}