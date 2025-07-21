// src/pages/CandidatureStagePage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiUser, FiMail, FiPhone, FiFileText, FiUpload, FiCheckCircle } from 'react-icons/fi';

export default function CandidatureStagePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  /* ─────────── état du formulaire ─────────── */
  const [stage, setStage] = useState(null);
  const [loadingForm, setLoadingForm] = useState(true);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    dateCandidature: new Date().toISOString().split('T')[0],
    type: '',
  });

  const [cv, setCv] = useState(null);
  const [lettreMotivation, setLettre] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  /* ─────────── récupérer le stage ─────────── */
  useEffect(() => {
    const fetchStage = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/api/stages/${id}`);
        setStage(res.data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les informations du stage.");
      } finally {
        setLoadingForm(false);
      }
    };
    fetchStage();
  }, [id]);

  /* ─────────── handlers ─────────── */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === 'cv') setCv(files[0]);
    if (name === 'lettreMotivation') setLettre(files[0]);
  };

  /* ─────────── submit ─────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([k, v]) => data.append(k, v));
      data.append('cv', cv);
      if (lettreMotivation) data.append('lettreMotivation', lettreMotivation);

      await axios.post(
        `http://127.0.0.1:8000/api/stages/${id}/candidature`,
        data,
        { headers: { 'Content-Type': 'multipart/form-data' } },
      );

      setSuccessMessage('Votre candidature a été envoyée avec succès !');
      setTimeout(() => navigate('/stages'), 3000);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de l'envoi de la candidature. Veuillez vérifier les informations et réessayer.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingForm) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#27C6BD]"></div>
      </div>
    );
  }

  if (!stage) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-xl shadow-md p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Offre de stage introuvable</h2>
          <button 
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-[#27C6BD] text-white hover:bg-[#1fa59c] rounded transition"
          >
            Retour aux offres
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Bouton retour */}
        <motion.button
          onClick={() => navigate(-1)}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center text-white bg-[#27C6BD] hover:bg-[#1fa59c] px-4 py-2 rounded-lg shadow-md transition-all mb-8"
        >
          <FiArrowLeft className="mr-2" /> Retour
        </motion.button>

        {/* Carte principale */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* En-tête */}
          <div className="bg-gradient-to-r from-[#27C6BD] to-[#2196F3] p-6 text-white">
            <h1 className="text-2xl md:text-3xl font-bold mb-2 text-center">Candidature au stage</h1>
            <h2 className="text-xl md:text-2xl font-semibold text-center">{stage.titre}</h2>
          </div>

          {/* Contenu */}
          <div className="p-6 md:p-8">
            {successMessage ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                  <FiCheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{successMessage}</h3>
                <p className="text-gray-600 mb-6">Nous traiterons votre candidature dans les plus brefs délais.</p>
                <button
                  onClick={() => navigate('/stages')}
                  className="inline-flex items-center px-6 py-3 bg-[#27C6BD] text-white rounded-full font-medium hover:bg-[#1fa59c] transition shadow-md"
                >
                  Voir d'autres offres
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Section informations personnelles */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center">
                    <FiUser className="mr-2 text-[#27C6BD]" /> Informations personnelles
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Nom */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                      <div className="relative">
                        <input
                          required
                          name="nom"
                          type="text"
                          value={formData.nom}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#27C6BD] focus:border-[#27C6BD] transition"
                          placeholder="Votre nom"
                        />
                        <FiUser className="absolute left-3 top-3.5 text-gray-400" />
                      </div>
                    </div>

                    {/* Prénom */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
                      <div className="relative">
                        <input
                          required
                          name="prenom"
                          type="text"
                          value={formData.prenom}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#27C6BD] focus:border-[#27C6BD] transition"
                          placeholder="Votre prénom"
                        />
                        <FiUser className="absolute left-3 top-3.5 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                      <div className="relative">
                        <input
                          required
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#27C6BD] focus:border-[#27C6BD] transition"
                          placeholder="email@exemple.com"
                        />
                        <FiMail className="absolute left-3 top-3.5 text-gray-400" />
                      </div>
                    </div>

                    {/* Téléphone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                      <div className="relative">
                        <input
                          name="telephone"
                          type="tel"
                          value={formData.telephone}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#27C6BD] focus:border-[#27C6BD] transition"
                          placeholder="06 12 34 56 78"
                        />
                        <FiPhone className="absolute left-3 top-3.5 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  {/* Type de stage */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type de stage</label>
                    <div className="relative">
                      <input
                        name="type"
                        type="text"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#27C6BD] focus:border-[#27C6BD] transition"
                        placeholder="Ex: Stage PFE, stage d'été..."
                      />
                      <FiFileText className="absolute left-3 top-3.5 text-gray-400" />
                    </div>
                  </div>
                </div>

                {/* Section documents */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center">
                    <FiUpload className="mr-2 text-[#27C6BD]" /> Documents requis
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* CV */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CV (PDF/DOC) *</label>
                      <div className="relative">
                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                          <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
                            <FiUpload className="w-6 h-6 text-gray-400 mb-2" />
                            <p className="text-sm text-gray-500">
                              {cv ? (
                                <span className="font-medium text-[#27C6BD]">{cv.name}</span>
                              ) : (
                                <>
                                  <span className="font-medium">Cliquez pour uploader</span><br />
                                  <span>ou glissez-déposez votre fichier</span>
                                </>
                              )}
                            </p>
                          </div>
                          <input 
                            type="file" 
                            name="cv" 
                            required 
                            accept=".pdf,.doc,.docx" 
                            onChange={handleFileChange} 
                            className="hidden" 
                          />
                        </label>
                      </div>
                    </div>

                    {/* Lettre de motivation */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Lettre de motivation (PDF/DOC)</label>
                      <div className="relative">
                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                          <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
                            <FiUpload className="w-6 h-6 text-gray-400 mb-2" />
                            <p className="text-sm text-gray-500">
                              {lettreMotivation ? (
                                <span className="font-medium text-[#27C6BD]">{lettreMotivation.name}</span>
                              ) : (
                                <>
                                  <span className="font-medium">Cliquez pour uploader</span><br />
                                  <span>ou glissez-déposez votre fichier</span>
                                </>
                              )}
                            </p>
                          </div>
                          <input 
                            type="file" 
                            name="lettreMotivation" 
                            accept=".pdf,.doc,.docx" 
                            onChange={handleFileChange} 
                            className="hidden" 
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Boutons et erreur */}
                <div className="pt-4">
                  {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row justify-end gap-4">
                    <button
                      type="button"
                      onClick={() => navigate(-1)}
                      className="px-6 py-3 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 transition"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      disabled={submitting || !cv}
                      className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#27C6BD] to-[#2196F3] text-white font-medium hover:from-[#1fa59c] hover:to-[#1e88e5] transition shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {submitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Envoi en cours...
                        </>
                      ) : (
                        "Envoyer ma candidature"
                      )}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}