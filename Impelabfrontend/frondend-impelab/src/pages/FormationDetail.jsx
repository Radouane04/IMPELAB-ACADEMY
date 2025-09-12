import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCalendar, FiClock, FiUsers, FiDollarSign, FiBook, FiTarget, FiAward, FiUser } from 'react-icons/fi';

export default function FormationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formation, setFormation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFormation = async () => {
      try {
        const { data } = await axios.get(`http://127.0.0.1:8000/api/formations/${id}`);
        setFormation(data);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement de la formation");
      } finally {
        setLoading(false);
      }
    };
    fetchFormation();
  }, [id]);

  const goToInscriptionPage = () => {
    navigate(`/inscription-formation/${id}`, { state: { formation } });
  };

  const goBack = () => {
    navigate(-1);
  };

  // Conversion en DHS (1€ = 11 DHS)
  const prixEnDHS = formation ? formation.prix * 11 : 0;

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#27C6BD]"></div>
    </div>
  );

  if (error) return (
    <div className="container mx-auto px-4 py-12 text-center">
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 max-w-2xl mx-auto" role="alert">
        <p>{error}</p>
        <button 
          onClick={goBack}
          className="mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded transition"
        >
          Retour
        </button>
      </div>
    </div>
  );

  if (!formation) return (
    <div className="container mx-auto px-4 py-12 text-center">
      <div className="bg-white rounded-xl shadow-md p-8 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Formation introuvable</h2>
        <button 
          onClick={goBack}
          className="px-4 py-2 bg-[#27C6BD] text-white hover:bg-[#1fa59c] rounded transition"
        >
          Retour aux formations
        </button>
      </div>
    </div>
  );

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Bouton retour isolé et visible */}
      <div className="container mx-auto px-4 pt-6">
        <motion.button 
          onClick={goBack}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center text-white bg-[#27C6BD] hover:bg-[#1fa59c] px-4 py-2 rounded-lg shadow-md transition-all"
        >
          <FiArrowLeft className="mr-2" /> Retour aux formations
        </motion.button>
      </div>

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="container mx-auto px-4 py-8 lg:py-12"
      >
        <motion.div 
          variants={itemVariants}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-[#27C6BD] to-[#2196F3] p-8 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{formation.intitule}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base">
              <span className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                <FiCalendar className="mr-1" /> 
                {new Date(formation.dateDebut).toLocaleDateString()} - {new Date(formation.dateFin).toLocaleDateString()}
              </span>
              <span className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                <FiClock className="mr-1" /> {formation.duree}
              </span>
              <span className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                <FiUsers className="mr-1" /> {formation.publicCible}
              </span>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main content */}
              <div className="lg:col-span-2">
                <motion.div variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                    <FiTarget className="mr-2" /> Objectifs de la formation
                  </h2>
                  <p className="text-gray-700 leading-relaxed">{formation.objectifs}</p>
                </motion.div>

                <motion.div variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                    <FiBook className="mr-2" /> Programme détaillé
                  </h2>
                  <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    {formation.contenu.split('\n').map((paragraph, i) => (
                      <p key={i} className="mb-3 last:mb-0 text-gray-700">{paragraph}</p>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                    <FiAward className="mr-2" /> Prérequis
                  </h2>
                  <p className="text-gray-700">
                    {formation.prerequis || "Aucun prérequis spécifique n'est nécessaire pour participer à cette formation."}
                  </p>
                </motion.div>

                {/* Section Formateur */}
                {formation.formateur && (
                  <motion.div variants={itemVariants} className="mb-8">
                    <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                      <FiUser className="mr-2" /> À propos du formateur
                    </h2>
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">{formation.formateur}</h3>
                      {formation.presentation_formateur && (
                        <p className="text-gray-700 leading-relaxed">
                          {formation.presentation_formateur}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Sidebar */}
              <div>
                <motion.div 
                  variants={itemVariants}
                  className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm sticky top-6"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">Informations pratiques</h3>
                  
                  <InfoCard 
                    icon={<FiDollarSign />}
                    label="Prix de la formation"
                    value={`${prixEnDHS} DHS`}
                    highlight
                  />
                  
                  <InfoCard 
                    icon={<FiUsers />}
                    label="Places disponibles"
                    value={formation.placesDisponibles > 5 
                      ? `${formation.placesDisponibles} places` 
                      : `Plus que ${formation.placesDisponibles} places!`}
                    warning={formation.placesDisponibles <= 5}
                  />
                  
                  <InfoCard 
                    icon={<FiClock />}
                    label="Durée"
                    value={formation.duree}
                  />
                  
                  <InfoCard 
                    icon={<FiCalendar />}
                    label="Période"
                    value={`${new Date(formation.dateDebut).toLocaleDateString()} - ${new Date(formation.dateFin).toLocaleDateString()}`}
                  />
                  
                  <InfoCard 
                    icon={<FiUsers />}
                    label="Format"
                    value={formation.format}
                  />

                  {formation.formateur && (
                    <InfoCard 
                      icon={<FiUser />}
                      label="Formateur"
                      value={formation.formateur}
                    />
                  )}

                  <button
                    onClick={goToInscriptionPage}
                    disabled={formation.placesDisponibles <= 0}
                    className={`mt-6 w-full py-3 px-4 rounded-lg font-bold text-white transition-all
                      ${formation.placesDisponibles <= 0 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-[#27C6BD] to-[#2196F3] hover:from-[#1fa59c] hover:to-[#1e88e5] hover:shadow-md'}
                      focus:outline-none focus:ring-2 focus:ring-[#27C6BD] focus:ring-opacity-50`}
                  >
                    {formation.placesDisponibles <= 0 
                      ? 'COMPLET' 
                      : "S'inscrire maintenant"}
                  </button>

                  {formation.placesDisponibles <= 0 && (
                    <p className="text-sm text-gray-500 mt-2 text-center">
                      Contactez-nous pour être placé sur liste d'attente
                    </p>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Additional sections */}
        <motion.div variants={itemVariants} className="mt-12 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <h2 className="text-2xl font-bold text-[#27C6BD] mb-6">Questions fréquentes</h2>
            <div className="space-y-4">
              <FAQItem 
                question="Quels sont les modes de paiement acceptés ?"
                answer="Nous acceptons les paiements par carte bancaire, virement et prise en charge OPCO."
              />
              <FAQItem 
                question="Puis-je annuler mon inscription ?"
                answer="Vous pouvez annuler jusqu'à 15 jours avant le début de la formation pour un remboursement complet."
              />
              <FAQItem 
                question="La formation donne-t-elle lieu à une certification ?"
                answer="Oui, une attestation de formation sera délivrée à l'issue de la session."
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function InfoCard({ icon, label, value, highlight = false, warning = false }) {
  return (
    <div className={`mb-4 pb-4 ${!highlight && 'border-b border-gray-200'}`}>
      <div className="flex items-start">
        <div className={`p-2 rounded-full mr-3 mt-1 ${highlight ? 'bg-gradient-to-r from-[#27C6BD] to-[#2196F3] text-white' : 'bg-gray-100 text-gray-600'}`}>
          {icon}
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-500">{label}</h4>
          <p className={`text-lg font-semibold ${highlight ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#27C6BD] to-[#2196F3]' : warning ? 'text-orange-500' : 'text-gray-800'}`}>
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden transition-all">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 text-left font-medium text-gray-800 hover:bg-gray-50 focus:outline-none flex justify-between items-center transition-all"
      >
        <span>{question}</span>
        <svg 
          className={`w-5 h-5 transform transition-transform ${isOpen ? 'rotate-180 text-[#27C6BD]' : 'text-gray-500'}`} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-5 py-4 bg-gray-50 text-gray-700 border-t border-gray-200">
          {answer}
        </div>
      )}
    </div>
  );
}