// src/pages/FormationsList.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function FormationsList() {
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showEmailFallback, setShowEmailFallback] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const fetchFormations = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/formations');
        setFormations(response.data);
      } catch (error) {
        console.error('Error fetching formations:', error);
        setError('Erreur lors du chargement des formations');
      } finally {
        setLoading(false);
      }
    };

    fetchFormations();
  }, []);

  const handleContactClick = () => {
    const subject = "Demande d'information sur une formation";
    const body = "Bonjour,\n\nJe souhaiterais obtenir des informations supplémentaires sur vos formations.\n\nCordialement,";
    
    const mailtoLink = `mailto:contact@impelab.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.open(mailtoLink, '_blank');

    setTimeout(() => {
      window.location.href = mailtoLink;

      setTimeout(() => {
        setShowEmailFallback(true);
      }, 500);
    }, 500);
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('contact@impelab.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const filteredFormations = formations.filter(formation =>
    formation.intitule.toLowerCase().includes(searchTerm.toLowerCase()) ||
    formation.objectifs.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#27C6BD]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center px-4 py-2 bg-red-100 text-red-700 rounded-md">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Nos Formations</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Découvrez des programmes conçus pour booster votre carrière
        </p>
      </div>
      
      <div className="max-w-3xl mx-auto mb-12">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
          <input
            type="text"
            placeholder="Rechercher une formation..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#27C6BD] focus:border-transparent shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      {filteredFormations.length === 0 ? (
        <div className="text-center py-12">
          <div className="inline-block p-6 bg-gray-50 rounded-lg">
            <svg className="w-12 h-12 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune formation trouvée</h3>
            <p className="text-gray-500">Modifiez vos critères de recherche</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFormations.map(formation => (
            <div key={formation.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="h-40 bg-gradient-to-r from-[#27C6BD] to-[#1fa59c] flex items-center justify-center">
                <svg className="w-14 h-14 text-white opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h2 className="text-xl font-bold text-gray-900">{formation.intitule}</h2>
                  <span className="bg-[#27C6BD]/10 text-[#27C6BD] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {formation.format}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3">{formation.objectifs}</p>
                
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center text-gray-700 text-sm">
                    <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    {formation.duree}
                  </span>
                  <span className="text-lg font-semibold text-gray-900">
                    {formation.prix} DHS
                  </span>
                </div>
                
                <div className="flex justify-between items-center border-t pt-4">
                  <Link 
                    to={`/formations/${formation.id}`}
                    className="text-[#27C6BD] hover:text-[#1fa59c] font-medium text-sm"
                  >
                    Plus de détails →
                  </Link>
                  <Link 
                    to={`/inscription-formation/${formation.id}`}
                    className="bg-[#27C6BD] text-white py-2 px-4 rounded-lg hover:bg-[#1fa59c] transition-colors shadow-sm text-sm font-medium"
                  >
                    S'inscrire
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-16 text-center">
        <h3 className="text-xl font-medium text-gray-900 mb-4">Une question sur nos formations ?</h3>
        
        <div className="text-sm text-gray-500 mt-4">
          <p>appelez-nous au <span className="font-medium">05 24 33 63 78</span></p>
        </div>
      </div>
    </div>
  );
}
