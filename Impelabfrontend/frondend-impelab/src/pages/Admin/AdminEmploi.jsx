import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format, parseISO } from 'date-fns';
import { useNavigate } from 'react-router-dom';

export default function AdminEmploi() {
  const navigate = useNavigate();
  const [emplois, setEmplois] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentEmploi, setCurrentEmploi] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    missions: '',
    profil_recherche: '',
    typeContrat: '',
    salaire: '',
    lieu: '',
    dateLimite: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchEmplois = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/admin/emplois', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setEmplois(response.data);
      } catch (error) {
        console.error('Error fetching emplois:', error);
        if (error.response && error.response.status === 401) {
          localStorage.removeItem('adminToken');
          navigate('/login');
        } else {
          setError('Erreur lors du chargement des offres d\'emploi');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchEmplois();
  }, [navigate]);

  const filteredEmplois = emplois.filter(emploi =>
    emploi.titre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      titre: '',
      description: '',
      missions: '',
      profil_recherche: '',
      typeContrat: '',
      salaire: '',
      lieu: '',
      dateLimite: ''
    });
    setCurrentEmploi(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('adminToken');
      
      if (!token) {
        navigate('/login');
        return;
      }

      let response;

      if (currentEmploi) {
        response = await axios.put(
          `http://127.0.0.1:8000/api/admin/emplois/${currentEmploi.id}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        setEmplois(emplois.map(e => 
          e.id === currentEmploi.id ? response.data : e
        ));
      } else {
        response = await axios.post(
          'http://127.0.0.1:8000/api/admin/emplois',
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        setEmplois([...emplois, response.data]);
      }

      setIsFormVisible(false);
      resetForm();
    } catch (error) {
      console.error('Error saving emploi:', error);
      if (error.response && error.response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/login');
      } else {
        alert('Erreur lors de la sauvegarde de l\'offre d\'emploi');
      }
    }
  };

  const handleEdit = (emploi) => {
    setCurrentEmploi(emploi);
    setFormData({
      titre: emploi.titre,
      description: emploi.description,
      missions: emploi.missions || '',
      profil_recherche: emploi.profil_recherche || '',
      typeContrat: emploi.typeContrat || '',
      salaire: emploi.salaire || '',
      lieu: emploi.lieu || '',
      dateLimite: emploi.dateLimite ? format(parseISO(emploi.dateLimite), 'yyyy-MM-dd') : ''
    });
    setIsFormVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette offre d\'emploi ?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      
      if (!token) {
        navigate('/login');
        return;
      }

      await axios.delete(`http://127.0.0.1:8000/api/admin/emplois/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setEmplois(emplois.filter(emploi => emploi.id !== id));
    } catch (error) {
      console.error('Error deleting emploi:', error);
      if (error.response && error.response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/login');
      } else {
        alert('Erreur lors de la suppression de l\'offre d\'emploi');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Chargement en cours...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">{error}</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#27C6BD] mb-4">Gestion des offres d'emploi</h2>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Rechercher par titre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            )}
          </div>
          
          <button
            onClick={() => {
              resetForm();
              setIsFormVisible(true);
            }}
            className="bg-[#27C6BD] text-white py-2 px-4 rounded-md hover:bg-[#1fa59c] transition-colors whitespace-nowrap w-full md:w-auto"
          >
            {isFormVisible ? 'Annuler' : 'Ajouter une offre'}
          </button>
        </div>
      </div>
      
      {isFormVisible && (
        <div className="bg-gray-50 p-4 md:p-6 rounded-lg mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            {currentEmploi ? 'Modifier l\'offre' : 'Nouvelle offre d\'emploi'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Titre *</label>
              <input
                type="text"
                name="titre"
                value={formData.titre}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Missions</label>
              <textarea
                name="missions"
                value={formData.missions}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Profil recherché</label>
              <textarea
                name="profil_recherche"
                value={formData.profil_recherche}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Type de contrat</label>
              <select
                name="typeContrat"
                value={formData.typeContrat}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              >
                <option value="">Sélectionnez un type</option>
                <option value="CDI">CDI</option>
                <option value="CDD">CDD</option>
                <option value="Freelance">Freelance</option>
                <option value="Alternance">Alternance</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Salaire</label>
              <input
                type="number"
                name="salaire"
                value={formData.salaire}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Lieu</label>
              <input
                type="text"
                name="lieu"
                value={formData.lieu}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Date limite</label>
              <input
                type="date"
                name="dateLimite"
                value={formData.dateLimite}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
              <button
                type="button"
                onClick={() => {
                  setIsFormVisible(false);
                  resetForm();
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#27C6BD] text-white rounded-md hover:bg-[#1fa59c]"
              >
                {currentEmploi ? 'Mettre à jour' : 'Créer l\'offre'}
              </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-3 px-4 text-left">Titre</th>
              <th className="py-3 px-4 text-left">Type</th>
              <th className="py-3 px-4 text-left">Lieu</th>
              <th className="py-3 px-4 text-left">Salaire</th>
              <th className="py-3 px-4 text-left">Date limite</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmplois.map(emploi => (
              <tr key={emploi.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <div className="font-medium">{emploi.titre}</div>
                  <div className="text-sm text-gray-500 mt-1 line-clamp-2">{emploi.description}</div>
                  {emploi.missions && (
                    <div className="text-sm text-gray-500 mt-1 line-clamp-2">
                      <span className="font-semibold">Missions:</span> {emploi.missions}
                    </div>
                  )}
                  {emploi.profil_recherche && (
                    <div className="text-sm text-gray-500 mt-1 line-clamp-2">
                      <span className="font-semibold">Profil:</span> {emploi.profil_recherche}
                    </div>
                  )}
                </td>
                <td className="py-3 px-4">{emploi.typeContrat || '-'}</td>
                <td className="py-3 px-4">{emploi.lieu || '-'}</td>
                <td className="py-3 px-4">{emploi.salaire ? `${emploi.salaire} DHS` : '-'}</td>
                <td className="py-3 px-4">
                  {emploi.dateLimite ? new Date(emploi.dateLimite).toLocaleDateString() : '-'}
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-4">
                    <button
                      onClick={() => handleEdit(emploi)}
                      className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-sm transition-colors shadow-sm"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(emploi.id)}
                      className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md text-sm transition-colors shadow-sm"
                    >
                      Supprimer
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}