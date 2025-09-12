import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  UsersRound,
  BriefcaseBusiness,
  FlaskConical,
  ClipboardCheck,
  Gauge,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

const poles = [
  {
    title: 'Formation Professionnelle',
    icon: BookOpen,
    bullets: [
      'Formations concrètes et immersives',
      'Contenus alignés avec le marché du travail',
    ],
    link: '/formations',
    cta: 'Explorer',
  },
  {
    title: 'Accompagnement des Talents',
    icon: UsersRound,
    bullets: ['Mentorat, coaching et suivi individualisé'],
    link: '/stages',
    cta: 'Découvrir',
  },
  {
    title: 'Recrutement',
    icon: BriefcaseBusiness,
    bullets: [
      'Identification de profils prometteurs',
      'Recrutement pour nos entreprises partenaires',
    ],
    link: '/emplois',
    cta: 'Voir les Offres',
  },
];

const impelabPoles = [
  {
    title: 'Pôle Analyses',
    icon: FlaskConical,
    description: 'Analyses chimiques & microbiologiques pour garantir la conformité et la sécurité sanitaire des aliments.'
  },
  {
    title: 'Pôle Hygiène',
    icon: ShieldCheck,
    description: 'Audits et inspections pour assurer des environnements sains et conformes.'
  },
  {
    title: 'Pôle Conseil',
    icon: ClipboardCheck,
    description: 'Accompagnement stratégique en sécurité sanitaire des aliments et certification.'
  },
  {
    title: 'Pôle Métrologie',
    icon: Gauge,
    description: 'Vérification et étalonnage des équipements pour une précision optimale.'
  },
  {
    title: 'Pôle Academy',
    icon: BookOpen,
    description: 'Formations professionnelles pour renforcer vos compétences en agroalimentaire.'
  }
];

export default function Home() {
  return (
    <div className="font-sans text-[#2F2F2F] bg-[#F9FBFC]">
      {/* HERO */}
      <section
        className="relative bg-cover bg-center bg-no-repeat min-h-screen flex items-center justify-center px-4"
        style={{ backgroundImage: "url('/img/FORMATION IMPELAB.png')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center text-white max-w-4xl px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold mb-8"
          >
            Bienvenue sur <span className="text-[#6CD6D0]">IMPELAB Academy</span>
          </motion.h1>
<br />
<br />


          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-lg md:text-2xl text-gray-200"
          >
            Développez vos compétences, maîtrisez les dernières technologies, et ouvrez les portes de votre avenir professionnel à travers des formations pratiques animées par des experts.
          </motion.p>
        </div>
      </section>

      {/* ESPACE */}
      <div className="h-24" />

      {/* PÔLES */}
      <section className="px-6 bg-[#F9FBFC]">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-20 text-[#27C6BD]">
          Nos Pôles d'Expertise
        </h2>
<br />
<br />

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {poles.map(({ title, icon: Icon, bullets, link, cta }) => (
            <motion.div
              key={title}
              whileHover={{ y: -6, boxShadow: '0 12px 28px rgba(0,0,0,0.12)' }}
              className="bg-white p-8 rounded-2xl border-t-4 border-[#6CD6D0] text-center shadow-md transition-all"
            >
              <div className="flex justify-center mb-6">
                <Icon className="text-[#27C6BD]" size={40} strokeWidth={1.5} />
              </div>

              <h3 className="text-xl font-semibold text-[#27C6BD] mb-4">
                {title}
              </h3>

              <ul className="text-gray-600 text-base mb-6 space-y-2 text-left list-disc list-inside min-h-[100px]">
                {bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <Link
                to={link}
                className="inline-block bg-[#6CD6D0] text-white px-5 py-2 rounded-full hover:bg-[#27C6BD] transition font-medium"
              >
                {cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ESPACE */}
      <div className="h-24" />

      {/* VIDÉO MODERNISÉE */}
      <section id="video" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#27C6BD] mb-4">
              Découvrez notre univers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Plongez au cœur de l'expérience IMPELAB Academy
            </p>
          </div>
          
          <div className="aspect-w-16 aspect-h-9 shadow-2xl rounded-3xl overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              className="w-full min-h-[500px]"
              src="https://www.youtube.com/embed/3_vetToIJk0?si=rMpHfAU1DOv7oVIi=1"
              title="Présentation IMPELAB"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* À PROPOS D'IMPELAB MODERNISÉ */}
      <section className="py-20 px-6 bg-[#F9FBFC]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#27C6BD] mb-4">
              <span className="relative inline-block">
                IMPELAB
                <span className="absolute bottom-0 left-0 w-full h-1 bg-[#6CD6D0] transform translate-y-2"></span>
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Expert en analyses et conseil agroalimentaire, nous vous accompagnons à travers 5 pôles de compétence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {impelabPoles.map(({title, icon: Icon, description}) => (
              <motion.div 
                key={title}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 transition-all h-full flex flex-col"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-[#E8F6F5] rounded-full mr-4">
                    <Icon className="text-[#27C6BD]" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#27C6BD]">{title}</h3>
                </div>
                <p className="text-gray-600 flex-grow">{description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-lg italic text-gray-700 mb-8 max-w-3xl mx-auto px-4 py-6 bg-white rounded-xl shadow-sm">
              "Avec IMPELAB, sécurisez votre production et optimisez votre performance"
            </p>
            <motion.a
              href="http://www.impelab.com/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-[#27C6BD] to-[#6CD6D0] text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all font-medium text-lg"
            >
              Découvrir IMPELAB
            </motion.a>
          </div>
        </div>
      </section>

      {/* FOOTER MODERNE */}
      <footer className="bg-[#2F2F2F] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <h4 className="text-2xl font-bold text-[#6CD6D0] mb-6">IMPELAB</h4>
              <p className="text-gray-300 mb-6">
                Expert en analyses et conseil agroalimentaire, au service de la sécurité alimentaire et du développement des compétences.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.linkedin.com/company/labo-impelab/about/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#6CD6D0] transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-[#6CD6D0] transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-[#6CD6D0] transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-[#6CD6D0] mb-6">Navigation</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="text-gray-300 hover:text-white transition">Accueil</Link></li>
                <li><Link to="/formations" className="text-gray-300 hover:text-white transition">Formations</Link></li>
                <li><Link to="/stages" className="text-gray-300 hover:text-white transition">Stages</Link></li>
                <li><Link to="/emplois" className="text-gray-300 hover:text-white transition">Emplois</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-[#6CD6D0] mb-6">Contact</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 mt-0.5 text-[#6CD6D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  contact@impelab.com
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 mt-0.5 text-[#6CD6D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +212 524 336 378
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 mt-0.5 text-[#6CD6D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  40000, Quartier Industriel Sidi Ghanem 3,<br />
                  Lot N 7, Rte De Safi, Marrakech, MA
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} IMPELAB. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}