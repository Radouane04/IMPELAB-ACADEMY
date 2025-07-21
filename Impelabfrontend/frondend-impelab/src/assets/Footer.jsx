import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-[#F7F9FA] border-t text-sm text-gray-600">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Logo seul */}
        <div>
          <img src="img/logo impelab academy.png" alt="Logo IMPELAB" className="w-20 h-20" />
          <p className="text-gray-600 mt-2">
            Plateforme dédiée à l'innovation, aux projets étudiants et à l'apprentissage collaboratif.
          </p>
        </div>

        {/* Liens rapides */}
        <div>
          <h3 className="font-semibold text-[#0DA39A] mb-3">Liens rapides</h3>
          <ul className="space-y-2">
            <li><a href="/about" className="hover:text-[#27C6BD] transition">À propos</a></li>
            <li><a href="/formations" className="hover:text-[#27C6BD] transition">Formations</a></li>
            <li><a href="/contact" className="hover:text-[#27C6BD] transition">Contact</a></li>
            <li><a href="/login" className="hover:text-[#27C6BD] transition">Espace Admin</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-[#0DA39A] mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-[#097E77]" /> +212 6 12 34 56 78
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-[#097E77]" /> contact@impelab.ma
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-[#097E77]" /> Marrakech, Maroc
            </li>
          </ul>
        </div>

        {/* Réseaux sociaux */}
        <div>
          <h3 className="font-semibold text-[#0DA39A] mb-3">Suivez-nous</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-[#0DA39A]"><Facebook size={20} /></a>
            <a href="#" className="hover:text-[#27C6BD]"><Instagram size={20} /></a>
          </div>
        </div>
      </div>

      {/* Bas de page */}
      <div className="text-center py-4 text-gray-500 border-t">
        © 2025. Tous droits réservés.
      </div>
    </footer>
  );
}
