export default function TermsConditions() {
  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-16">
          <h1 className="text-4xl font-montserrat font-bold wisper-text-gradient mb-8">
            Termeni și Condiții
          </h1>
          <p className="text-gray-600 mb-8">
            Ultima actualizare: {new Date().toLocaleDateString('ro-RO')}
          </p>

          <div className="prose prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Definiții</h2>
              <p className="text-gray-700 leading-relaxed">
                În prezentul document, prin "WhisperCleaning", "compania", "noi" se înțelege 
                WhisperCleaning SRL, iar prin "client", "dumneavoastră" se înțelege persoana 
                fizică sau juridică care contractează serviciile noastre.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Servicii Oferite</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                WhisperCleaning oferă servicii profesionale de curățenie pentru:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Locuințe rezidențiale (apartamente, case, vile)</li>
                <li>Spații comerciale (birouri, magazine, restaurante)</li>
                <li>Servicii specializate (curățenie generală, auto)</li>
                <li>Servicii de întreținere regulate</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Contractarea Serviciilor</h2>
              <p className="text-gray-700 leading-relaxed">
                Serviciile se contractează prin completarea formularului de contact, 
                apel telefonic sau email. Confirmarea serviciului se face prin 
                comunicarea detaliilor despre data, ora și specificațiile lucrării.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Prețuri și Plata</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Prețurile sunt comunicate în urma evaluării gratuita a locației</li>
                <li>Plata se poate face cash la finalizarea serviciilor sau prin transfer bancar</li>
                <li>Pentru servicii regulate, se pot face contracte cu plata lunară</li>
                <li>Prețurile includ toate materialele și echipamentele necesare</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Obligațiile Clientului</h2>
              <p className="text-gray-700 leading-relaxed mb-4">Clientul se obligă să:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Asigure accesul în locația unde se prestează serviciile</li>
                <li>Informeze despre eventualele hazarde sau probleme speciale</li>
                <li>Asigure condiții de siguranță pentru echipă</li>
                <li>Respecte programarea convențată</li>
                <li>Efectueze plata în termenele stabilite</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Garanții și Răspunderea</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Garantăm calitatea serviciilor prestate conform standardelor stabilite</li>
                <li>În caz de nemulțumire justificată, oferim remediere gratuită în 48 de ore</li>
                <li>Avem asigurare de răspundere civilă pentru eventuale daune</li>
                <li>Echipele sunt instruite și verificate pentru profesionalism</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Anulări și Modificări</h2>
              <p className="text-gray-700 leading-relaxed">
                Anulările sau modificările de program trebuie comunicate cu minimum 24 de ore 
                înainte de ora programată. Anulările tardive pot fi taxate cu 50% din valoarea serviciului.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Forța Majoră</h2>
              <p className="text-gray-700 leading-relaxed">
                Compania nu își asumă răspunderea pentru neîndeplinirea obligațiilor din 
                cauza evenimentelor de forță majoră (condiții meteorologice extreme, 
                restricții guvernamentale, etc.).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Legislație Aplicabilă</h2>
              <p className="text-gray-700 leading-relaxed">
                Prezentul contract se supune legislației române. Orice litigii se vor 
                soluționa pe cale amiabilă sau în instanțele competente din România.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Contact</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  Pentru întrebări despre acești termeni și condiții:
                </p>
                <p className="text-gray-700">Email: legal@wispercleaning.ro</p>
                <p className="text-gray-700">Telefon: +40 721 123 456</p>
                <p className="text-gray-700">
                  Adresă: Str. Victoriei nr. 123, Sector 1, București, România
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}