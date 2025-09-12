import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format, parseISO } from 'date-fns';
import { useNavigate } from 'react-router-dom';

export default function AdminStages() {
  const navigate = useNavigate();
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentStage, setCurrentStage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    dateDebut: '',
    typeStage: '',
    missions: '',
    profil_recherche: '',
    duree: '',
    lieu: '',
    dateLimite: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchStages = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/admin/stages', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setStages(response.data);
      } catch (error) {
        console.error('Error fetching stages:', error);
        if (error.response && error.response.status === 401) {
          navigate('/login');
        } else {
          setError('Erreur lors du chargement des stages');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStages();
  }, [navigate]);

  const filteredStages = stages.filter(stage =>
    stage.titre.toLowerCase().includes(searchTerm.toLowerCase())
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
      dateDebut: '',
      typeStage: '',
      missions: '',
      profil_recherche: '',
      duree: '',
      lieu: '',
      dateLimite: ''
    });
    setCurrentStage(null);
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

      if (currentStage) {
        response = await axios.put(
          `http://127.0.0.1:8000/api/admin/stages/${currentStage.id}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        setStages(stages.map(s => 
          s.id === currentStage.id ? response.data : s
        ));
      } else {
        response = await axios.post(
          'http://127.0.0.1:8000/api/admin/stages',
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        setStages([...stages, response.data]);
      }

      setIsFormVisible(false);
      resetForm();
    } catch (error) {
      console.error('Error saving stage:', error);
      if (error.response && error.response.status === 401) {
        navigate('/login');
      } else {
        alert('Erreur lors de la sauvegarde du stage');
      }
    }
  };

  const handleEdit = (stage) => {
    setCurrentStage(stage);
    setFormData({
      titre: stage.titre,
      description: stage.description,
      dateDebut: stage.dateDebut ? format(parseISO(stage.dateDebut), 'yyyy-MM-dd') : '',
      typeStage: stage.typeStage || '',
      missions: stage.missions || '',
      profil_recherche: stage.profil_recherche || '',
      duree: stage.duree || '',
      lieu: stage.lieu || '',
      dateLimite: stage.dateLimite ? format(parseISO(stage.dateLimite), 'yyyy-MM-dd') : ''
    });
    setIsFormVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce stage ?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        navigate('/login');
        return;
      }

      await axios.delete(`http://127.0.0.1:8000/api/admin/stages/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setStages(stages.filter(stage => stage.id !== id));
    } catch (error) {
      console.error('Error deleting stage:', error);
      if (error.response && error.response.status === 401) {
        navigate('/login');
      } else {
        alert('Erreur lors de la suppression du stage');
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
        <h2 className="text-2xl font-bold text-[#27C6BD] mb-4">Gestion des stages</h2>
        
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
            {isFormVisible ? 'Annuler' : 'Ajouter un stage'}
          </button>
        </div>
      </div>
      
      {isFormVisible && (
        <div className="bg-gray-50 p-4 md:p-6 rounded-lg mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            {currentStage ? 'Modifier le stage' : 'Nouveau stage'}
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
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Type de stage</label>
              <select
                name="typeStage"
                value={formData.typeStage}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              >
                  <option value="">Sélectionnez un type</option>
                  <option value=" Stage PFE">Projet de fin d'études (PFE)</option>
                  <option value=" Stage PFA">Projet de fin d’année (PFA)</option>
                  <option value=" Stage d'observation">Stage d'observation</option>
                  <option value=" Stage de pré-embauche">Stage de pré-embauche</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Date de début</label>
              <input
                type="date"
                name="dateDebut"
                value={formData.dateDebut}
                onChange={handleInputChange}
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
              <label className="block text-sm font-medium text-gray-700">Durée</label>
              <input
                type="text"
                name="duree"
                value={formData.duree}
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
                {currentStage ? 'Mettre à jour' : 'Créer le stage'}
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
              <th className="py-3 px-4 text-left">Date début</th>
              <th className="py-3 px-4 text-left">Durée</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStages.map(stage => (
              <tr key={stage.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <div className="font-medium">{stage.titre}</div>
                  {stage.typeStage && (
                    <div className="text-sm text-gray-500">Type: {stage.typeStage}</div>
                  )}
                </td>
                <td className="py-3 px-4">{stage.typeStage || '-'}</td>
                <td className="py-3 px-4">{stage.lieu || '-'}</td>
                <td className="py-3 px-4">
                  {stage.dateDebut ? new Date(stage.dateDebut).toLocaleDateString() : '-'}
                </td>
                <td className="py-3 px-4">{stage.duree || '-'}</td>
                <td className="py-3 px-4">
                  <div className="flex gap-4">
                    <button
                      onClick={() => handleEdit(stage)}
                      className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-sm transition-colors shadow-sm"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(stage.id)}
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