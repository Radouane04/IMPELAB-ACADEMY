// src/pages/InscriptionFormation.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiUser, FiMail, FiPhone, FiEdit2, FiCheckCircle } from 'react-icons/fi';

// État initial des champs du formulaire
const initialState = {
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  commentaire: '',
  statut: 'en_attente',
};

export default function InscriptionFormation() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formation, setFormation] = useState(null);
  const [loadingForm, setLoadingForm] = useState(true);
  const [formData, setFormData] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchFormation = async () => {
      try {
        const { data } = await axios.get(
          `http://127.0.0.1:8000/api/formations/${id}`
        );
        setFormation(data);
      } catch (err) {
        console.error('Erreur lors du chargement de la formation :', err);
      } finally {
        setLoadingForm(false);
      }
    };
    fetchFormation();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        ...formData,
        dateInscription: new Date().toISOString().slice(0, 10),
      };

      await axios.post(
        `http://127.0.0.1:8000/api/formations/${id}/inscription`,
        payload
      );

      setSuccessMessage(
        'Votre inscription a bien été envoyée. Vous recevrez un email de confirmation.'
      );
      setFormData(initialState);
    } catch (err) {
      console.error(err);
      setError(
        "Une erreur est survenue lors de l'envoi du formulaire. Veuillez réessayer."
      );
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

  if (!formation) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-xl shadow-md p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Formation introuvable</h2>
          <button 
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-[#27C6BD] text-white hover:bg-[#1fa59c] rounded transition"
          >
            Retour aux formations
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
<br />

        {/* Carte principale */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* En-tête */}
          <div className="bg-gradient-to-r from-[#27C6BD] to-[#2196F3] p-6 text-white">
            <h1 className="text-2xl md:text-3xl font-bold mb-2 text-center">Inscription à la formation</h1>
            <h2 className="text-xl md:text-2xl font-semibold text-center">{formation.intitule}</h2>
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
                <p className="text-gray-600 mb-6">Nous vous contacterons sous peu avec les détails.</p>
                <button
                  onClick={() => navigate('/formations')}
                  className="inline-flex items-center px-6 py-3 bg-[#27C6BD] text-white rounded-full font-medium hover:bg-[#1fa59c] transition shadow-md"
                >
                  Voir d'autres formations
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
                </div>

                {/* Commentaire */}
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <FiEdit2 className="mr-2 text-[#27C6BD]" /> Informations complémentaires
                  </h3>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Commentaire</label>
                  <textarea
                    name="commentaire"
                    rows="4"
                    value={formData.commentaire}
                    onChange={handleChange}
                    className="w-full p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#27C6BD] focus:border-[#27C6BD] transition"
                    placeholder="Avez-vous des questions ou des besoins spécifiques ?"
                  />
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
                      disabled={submitting}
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
                        "Valider mon inscription"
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