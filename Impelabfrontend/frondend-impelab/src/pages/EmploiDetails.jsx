import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiCalendar, 
  FiMapPin, 
  FiDollarSign, 
  FiArrowLeft, 
  FiRefreshCw, 
  FiUser, 
  FiFileText, 
  FiCheckCircle, 
  FiBriefcase,
  FiList,
  FiAward
} from 'react-icons/fi';
import { format, parseISO } from 'date-fns';
import fr from 'date-fns/locale/fr';

export default function EmploiDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [emploi, setEmploi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEmploi = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`http://127.0.0.1:8000/api/emplois/${id}`);
      setEmploi(response.data);
    } catch (error) {
      console.error('Error fetching emploi:', error);
      setError('Erreur lors du chargement de l\'offre d\'emploi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmploi();
  }, [id]);

  const formatDate = (dateString) => {
    if (!dateString) return 'Non spécifiée';
    return format(parseISO(dateString), 'PPP', { locale: fr });
  };

  const goBack = () => {
    navigate(-1);
  };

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
          onClick={fetchEmploi}
          className="mt-4 px-4 py-2 bg-[#27C6BD] text-white hover:bg-[#1fa59c] rounded transition flex items-center mx-auto"
        >
          <FiRefreshCw className="mr-2" />
          Réessayer
        </button>
      </div>
    </div>
  );

  if (!emploi) return (
    <div className="container mx-auto px-4 py-12 text-center">
      <div className="bg-white rounded-xl shadow-md p-8 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Offre d'emploi introuvable</h2>
        <button 
          onClick={goBack}
          className="px-4 py-2 bg-[#27C6BD] text-white hover:bg-[#1fa59c] rounded transition"
        >
          Retour aux offres
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Bouton retour */}
      <div className="container mx-auto px-4 pt-6">
        <motion.button 
          onClick={goBack}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center text-white bg-[#27C6BD] hover:bg-[#1fa59c] px-4 py-2 rounded-lg shadow-md transition-all"
        >
          <FiArrowLeft className="mr-2" /> Retour aux offres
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
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{emploi.titre}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base">
              <span className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                <FiMapPin className="mr-1" /> 
                {emploi.lieu || 'Non spécifié'}
              </span>
              {emploi.typeContrat && (
                <span className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                  <FiBriefcase className="mr-1" /> {emploi.typeContrat}
                </span>
              )}
              {emploi.salaire && (
                <span className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                  <FiDollarSign className="mr-1" /> {emploi.salaire}
                </span>
              )}
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main content */}
              <div className="lg:col-span-2">
                <motion.div variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                    <FiFileText className="mr-2" /> Description du poste
                  </h2>
                  <div className="prose max-w-none text-gray-700">
                    {emploi.description ? (
                      emploi.description.split('\n').map((paragraph, i) => (
                        <p key={i} className="mb-4 last:mb-0">{paragraph}</p>
                      ))
                    ) : (
                      <p className="text-gray-500">Aucune description disponible</p>
                    )}
                  </div>
                </motion.div>

                {emploi.missions && (
                  <motion.div variants={itemVariants} className="mb-8">
                    <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                      <FiList className="mr-2" /> Missions principales
                    </h2>
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                      <ul className="space-y-3">
                        {emploi.missions.split('\n').map((mission, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-[#27C6BD] mr-2">•</span>
                            <span className="text-gray-700">{mission}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                <motion.div variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                    <FiUser className="mr-2" /> Profil recherché
                  </h2>
                  <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    {emploi.profil_recherche ? (
                      <ul className="space-y-3">
                        {emploi.profil_recherche.split('\n').map((item, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-[#27C6BD] mr-2">•</span>
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-500">Non spécifié</p>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div>
                <motion.div 
                  variants={itemVariants}
                  className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm sticky top-6"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">Détails de l'offre</h3>
                  
                  {emploi.typeContrat && (
                    <InfoCard 
                      icon={<FiBriefcase />}
                      label="Type de contrat"
                      value={emploi.typeContrat}
                    />
                  )}
                  
                  <InfoCard 
                    icon={<FiMapPin />}
                    label="Lieu"
                    value={emploi.lieu || 'Non spécifié'}
                  />
                  
                  {emploi.salaire && (
                    <InfoCard 
                      icon={<FiDollarSign />}
                      label="Salaire"
                      value={emploi.salaire}
                    />
                  )}
                  
                  <InfoCard 
                    icon={<FiCalendar />}
                    label="Date limite"
                    value={formatDate(emploi.dateLimite)}
                    warning={emploi.dateLimite && new Date(emploi.dateLimite) < new Date()}
                  />

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate(`/emplois/${emploi.id}/candidature`)}
                    disabled={emploi.dateLimite && new Date(emploi.dateLimite) < new Date()}
                    className={`mt-6 w-full py-3 px-4 rounded-lg font-bold text-white transition-all
                      ${emploi.dateLimite && new Date(emploi.dateLimite) < new Date() 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-[#27C6BD] to-[#2196F3] hover:from-[#1fa59c] hover:to-[#1e88e5] hover:shadow-md'}
                      focus:outline-none focus:ring-2 focus:ring-[#27C6BD] focus:ring-opacity-50 flex items-center justify-center`}
                  >
                    Postuler à cet emploi
                  </motion.button>

                  {emploi.dateLimite && new Date(emploi.dateLimite) < new Date() && (
                    <p className="text-sm text-red-500 mt-2 text-center">
                      La date limite de candidature est dépassée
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
            <h2 className="text-2xl font-bold text-[#27C6BD] mb-6">Comment postuler</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AdvantageItem 
                icon={<FiAward className="text-[#27C6BD] text-2xl" />}
                title="Processus de recrutement"
                description="1. Envoi de votre CV et lettre de motivation
                2. Entretien téléphonique
                3. Entretien en présentiel
                4. Réponse sous 15 jours"
              />
              <AdvantageItem 
                icon={<FiCheckCircle className="text-[#27C6BD] text-2xl" />}
                title="Documents requis"
                description="• CV à jour
                • Lettre de motivation"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function InfoCard({ icon, label, value, warning = false }) {
  return (
    <div className="mb-4 pb-4 border-b border-gray-200 last:border-0 last:mb-0 last:pb-0">
      <div className="flex items-start">
        <div className="p-2 rounded-full mr-3 mt-1 bg-gray-100 text-gray-600">
          {icon}
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-500">{label}</h4>
          <p className={`text-lg font-semibold ${warning ? 'text-red-500' : 'text-gray-800'}`}>
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

function AdvantageItem({ icon, title, description }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-[#27C6BD] transition-all"
    >
      <div className="flex items-start mb-3">
        <div className="mr-3">{icon}</div>
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="ml-9 text-gray-600 whitespace-pre-line">
        {description}
      </div>
    </motion.div>
  );
}