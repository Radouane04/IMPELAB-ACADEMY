import React from 'react';
import { Link } from 'react-router-dom';

export default function ConfirmationCandidature() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl text-center">
      <div className="bg-white rounded-lg shadow-md p-8">
        <svg 
          className="w-16 h-16 text-green-500 mx-auto mb-4" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M5 13l4 4L19 7" 
          />
        </svg>
        
        <h1 className="text-2xl font-bold text-[#27C6BD] mb-4">
          Candidature envoyée avec succès !
        </h1>
        
        <p className="text-gray-600 mb-6">
          Nous avons bien reçu votre candidature. Notre équipe va l'examiner et vous contactera dans les plus brefs délais.
        </p>
        
        <Link 
          to="/"
          className="inline-block bg-[#27C6BD] text-white py-2 px-6 rounded-md hover:bg-[#1fa59c]"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}