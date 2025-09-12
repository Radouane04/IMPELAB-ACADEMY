import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Emploi() {
  const [emplois, setEmplois] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchEmplois = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/emplois/');
        setEmplois(response.data);
      } catch (error) {
        console.error('Error fetching emplois:', error);
        setError('Erreur lors du chargement des offres d\'emploi');
      } finally {
        setLoading(false);
      }
    };

    fetchEmplois();
  }, []);

  const filteredEmplois = emplois.filter(emploi =>
    emploi.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emploi.description.toLowerCase().includes(searchTerm.toLowerCase())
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
      <div className="text-center py-16">
        <div className="inline-flex items-center px-4 py-2 bg-red-100 text-red-700 rounded-md">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          {error}
        </div>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 bg-[#27C6BD] text-white px-4 py-2 rounded-md hover:bg-[#1fa59c] transition-colors"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Nos Offres d'Emploi</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Trouvez l'opportunité parfaite pour faire évoluer votre carrière
        </p>
      </div>
      
      {/* Search bar */}
      <div className="max-w-3xl mx-auto mb-12">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
          <input
            type="text"
            placeholder="Rechercher un emploi par titre, description..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#27C6BD] focus:border-transparent shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      {/* Results count */}
      <div className="mb-6">
        <p className="text-gray-600">
          {filteredEmplois.length} {filteredEmplois.length === 1 ? 'offre trouvée' : 'offres trouvées'}
        </p>
      </div>
      
      {/* Jobs grid */}
      {filteredEmplois.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEmplois.map(emploi => (
            <div 
              key={emploi.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="h-40 bg-gradient-to-r from-[#27C6BD] to-[#1fa59c] flex items-center justify-center">
                <svg className="w-14 h-14 text-white opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h2 className="text-xl font-bold text-gray-900">{emploi.titre}</h2>
                  <span className="bg-[#27C6BD]/10 text-[#27C6BD] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {emploi.typeContrat}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3">{emploi.description}</p>
                
                <div className="space-y-2 mb-5">
                  <div className="flex items-center text-gray-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    {emploi.lieu}
                  </div>
                  <div className="flex items-center text-gray-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Salaire : {emploi.salaire} DHS
                  </div>
                  <div className="flex items-center text-gray-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    Date limite : {new Date(emploi.dateLimite).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="flex justify-between items-center border-t pt-4">
                  <Link 
                    to={`/emplois/${emploi.id}`}
                    className="text-[#27C6BD] hover:text-[#1fa59c] font-medium text-sm"
                  >
                    Plus de détails →
                  </Link>
                  <Link 
                    to={`/emplois/${emploi.id}/candidature`}
                    className="bg-[#27C6BD] text-white py-2 px-4 rounded-lg hover:bg-[#1fa59c] transition-colors shadow-sm text-sm font-medium"
                  >
                    Postuler
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="inline-block p-6 bg-gray-50 rounded-lg">
            <svg className="w-12 h-12 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune offre trouvée</h3>
            <p className="text-gray-500">Essayez une autre recherche</p>
          </div>
        </div>
      )}
    </div>
  );
}