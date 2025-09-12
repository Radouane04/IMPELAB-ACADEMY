// src/pages/StageDetails.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiArrowLeft,
  FiRefreshCw,
  FiUser,
  FiFileText,
  FiCheckCircle
} from 'react-icons/fi';
import { format, parseISO } from 'date-fns';
import fr from 'date-fns/locale/fr';

export default function StageDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [stage, setStage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStage = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`http://127.0.0.1:8000/api/stages/${id}`);
      setStage(response.data);
    } catch (error) {
      console.error('Error fetching stage:', error);
      setError('Erreur lors du chargement du stage');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStage();
  }, [id]);

  const formatDate = (dateString) => {
    return format(parseISO(dateString), 'PPP', { locale: fr });
  };

  const goBack = () => {
    navigate(-1);
  };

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
          onClick={fetchStage}
          className="mt-4 px-4 py-2 bg-[#27C6BD] text-white hover:bg-[#1fa59c] rounded transition flex items-center mx-auto"
        >
          <FiRefreshCw className="mr-2" />
          Réessayer
        </button>
      </div>
    </div>
  );

  if (!stage) return (
    <div className="container mx-auto px-4 py-12 text-center">
      <div className="bg-white rounded-xl shadow-md p-8 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Stage introuvable</h2>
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
          <div className="bg-gradient-to-r from-[#27C6BD] to-[#2196F3] p-8 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{stage.titre}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base">
              <span className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                <FiMapPin className="mr-1" /> 
                {stage.lieu}
              </span>
              <span className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                <FiClock className="mr-1" /> {stage.duree}
              </span>
              <span className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                <FiCalendar className="mr-1" /> 
                {formatDate(stage.dateDebut)}
              </span>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contenu principal */}
              <div className="lg:col-span-2">
                {/* Description */}
                <motion.div variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                    <FiFileText className="mr-2" /> Description du stage
                  </h2>
                  <div className="prose max-w-none text-gray-700">
                    {stage.description?.split('\n').map((p, i) => (
                      <p key={i} className="mb-4">{p}</p>
                    ))}
                  </div>
                </motion.div>

                {/* Type de stage */}
                <motion.div variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                    <FiUser className="mr-2" /> Type de stage
                  </h2>
                  <p className="text-gray-700">{stage.typeStage || "Non spécifié"}</p>
                </motion.div>

                {/* Missions */}
                <motion.div variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                    <FiFileText className="mr-2" /> Missions
                  </h2>
                  <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    {stage.missions ? (
                      stage.missions.split('\n').map((paragraph, i) => (
                        <p key={i} className="mb-3 last:mb-0 text-gray-700">{paragraph}</p>
                      ))
                    ) : (
                      <p className="text-gray-500">Non spécifiées</p>
                    )}
                  </div>
                </motion.div>

                {/* Profil recherché */}
                <motion.div variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold text-[#27C6BD] mb-4 flex items-center">
                    <FiUser className="mr-2" /> Profil recherché
                  </h2>
                  <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    {stage.profil_recherche ? (
                      stage.profil_recherche.split('\n').map((paragraph, i) => (
                        <p key={i} className="mb-3 last:mb-0 text-gray-700">{paragraph}</p>
                      ))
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
                  <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">Détails pratiques</h3>
                  
                  <InfoCard icon={<FiCalendar />} label="Date de début" value={formatDate(stage.dateDebut)} />
                  <InfoCard icon={<FiCalendar />} label="Date limite de candidature" value={formatDate(stage.dateLimite)} warning={new Date(stage.dateLimite) < new Date()} />
                  <InfoCard icon={<FiClock />} label="Durée" value={stage.duree} />
                  <InfoCard icon={<FiMapPin />} label="Lieu" value={stage.lieu} />

                  <button
                    onClick={() => navigate(`/stages/${stage.id}/candidature`)}
                    className="mt-6 w-full py-3 px-4 rounded-lg font-bold text-white bg-gradient-to-r from-[#27C6BD] to-[#2196F3] hover:from-[#1fa59c] hover:to-[#1e88e5] shadow-md"
                  >
                    Postuler à ce stage
                  </button>

                  {new Date(stage.dateLimite) < new Date() && (
                    <p className="text-sm text-red-500 mt-2 text-center">
                      La date limite de candidature est dépassée
                    </p>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Avantages */}
        <motion.div variants={itemVariants} className="mt-12 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <h2 className="text-2xl font-bold text-[#27C6BD] mb-6">Avantages du stage</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AdvantageItem 
                icon={<FiCheckCircle className="text-[#27C6BD] text-2xl" />}
                title="Expérience pratique"
                description="Mise en application des connaissances théoriques dans un environnement professionnel"
              />
              <AdvantageItem 
                icon={<FiCheckCircle className="text-[#27C6BD] text-2xl" />}
                title="Encadrement professionnel"
                description="Accompagnement par des experts du domaine tout au long du stage"
              />
              <AdvantageItem 
                icon={<FiCheckCircle className="text-[#27C6BD] text-2xl" />}
                title="Opportunité d'emploi"
                description="Possibilité d'être recruté à l'issue du stage dans l'entreprise"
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
          <p className={`text-lg font-semibold ${highlight ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#27C6BD] to-[#2196F3]' : warning ? 'text-red-500' : 'text-gray-800'}`}>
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
      <p className="text-gray-600 ml-9">{description}</p>
    </motion.div>
  );
}
