import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format, parseISO } from 'date-fns';
import { useNavigate } from 'react-router-dom';

export default function AdminFormation() {
  const navigate = useNavigate();
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentFormation, setCurrentFormation] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    intitule: '',
    objectifs: '',
    contenu: '',
    duree: '',
    prerequis: '',
    format: '',
    publicCible: '',
    prix: '',
    dateDebut: '',
    dateFin: '',
    placesDisponibles: '',
    formateur: '',
    presentation_formateur: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchFormations = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/admin/formations', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setFormations(response.data);
      } catch (error) {
        console.error('Error fetching formations:', error);
        if (error.response && error.response.status === 401) {
          localStorage.removeItem('adminToken');
          navigate('/login');
        } else {
          setError('Erreur lors du chargement des formations');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFormations();
  }, [navigate]);

  const filteredFormations = formations.filter(formation =>
    formation.intitule.toLowerCase().includes(searchTerm.toLowerCase())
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
      intitule: '',
      objectifs: '',
      contenu: '',
      duree: '',
      prerequis: '',
      format: '',
      publicCible: '',
      prix: '',
      dateDebut: '',
      dateFin: '',
      placesDisponibles: '',
      formateur: '',
      presentation_formateur: ''
    });
    setCurrentFormation(null);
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

      if (currentFormation) {
        response = await axios.put(
          `http://127.0.0.1:8000/api/admin/formations/${currentFormation.id}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        setFormations(formations.map(f => 
          f.id === currentFormation.id ? response.data : f
        ));
      } else {
        response = await axios.post(
          'http://127.0.0.1:8000/api/admin/formations',
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        setFormations([...formations, response.data]);
      }

      setIsFormVisible(false);
      resetForm();
    } catch (error) {
      console.error('Error saving formation:', error);
      if (error.response && error.response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/login');
      } else {
        alert('Erreur lors de la sauvegarde de la formation');
      }
    }
  };

  const handleEdit = (formation) => {
    setCurrentFormation(formation);
    setFormData({
      intitule: formation.intitule,
      objectifs: formation.objectifs || '',
      contenu: formation.contenu || '',
      duree: formation.duree || '',
      prerequis: formation.prerequis || '',
      format: formation.format || '',
      publicCible: formation.publicCible || '',
      prix: formation.prix || '',
      dateDebut: formation.dateDebut ? format(parseISO(formation.dateDebut), 'yyyy-MM-dd') : '',
      dateFin: formation.dateFin ? format(parseISO(formation.dateFin), 'yyyy-MM-dd') : '',
      placesDisponibles: formation.placesDisponibles || '',
      formateur: formation.formateur || '',
      presentation_formateur: formation.presentation_formateur || ''
    });
    setIsFormVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette formation ?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      
      if (!token) {
        navigate('/login');
        return;
      }

      await axios.delete(`http://127.0.0.1:8000/api/admin/formations/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setFormations(formations.filter(formation => formation.id !== id));
    } catch (error) {
      console.error('Error deleting formation:', error);
      if (error.response && error.response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/login');
      } else {
        alert('Erreur lors de la suppression de la formation');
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
        <h2 className="text-2xl font-bold text-[#27C6BD] mb-4">Gestion des formations</h2>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Rechercher par intitulé..."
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
            {isFormVisible ? 'Annuler' : 'Ajouter une formation'}
          </button>
        </div>
      </div>
      
      {isFormVisible && (
        <div className="bg-gray-50 p-4 md:p-6 rounded-lg mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            {currentFormation ? 'Modifier la formation' : 'Nouvelle formation'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Intitulé *</label>
              <input
                type="text"
                name="intitule"
                value={formData.intitule}
                onChange={handleInputChange}
                required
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
            
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Objectifs</label>
              <textarea
                name="objectifs"
                value={formData.objectifs}
                onChange={handleInputChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Contenu</label>
              <textarea
                name="contenu"
                value={formData.contenu}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Prérequis</label>
              <input
                type="text"
                name="prerequis"
                value={formData.prerequis}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Format</label>
              <input
                type="text"
                name="format"
                value={formData.format}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Public cible</label>
              <input
                type="text"
                name="publicCible"
                value={formData.publicCible}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Prix (DHS)</label>
              <input
                type="number"
                name="prix"
                value={formData.prix}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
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
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Date de fin</label>
              <input
                type="date"
                name="dateFin"
                value={formData.dateFin}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Places disponibles</label>
              <input
                type="number"
                name="placesDisponibles"
                value={formData.placesDisponibles}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Formateur</label>
              <input
                type="text"
                name="formateur"
                value={formData.formateur}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Présentation du formateur</label>
              <textarea
                name="presentation_formateur"
                value={formData.presentation_formateur}
                onChange={handleInputChange}
                rows={3}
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
                {currentFormation ? 'Mettre à jour' : 'Créer la formation'}
              </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-3 px-4 text-left">Intitulé</th>
              <th className="py-3 px-4 text-left">Durée</th>
              <th className="py-3 px-4 text-left">Prix</th>
              <th className="py-3 px-4 text-left">Dates</th>
              <th className="py-3 px-4 text-left">Places</th>
              <th className="py-3 px-4 text-left">Formateur</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredFormations.map(formation => (
              <tr key={formation.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <div className="font-medium">{formation.intitule}</div>
                  {formation.formateur && (
                    <div className="text-sm text-gray-500 mt-1">
                      <span className="font-semibold">Formateur:</span> {formation.formateur}
                    </div>
                  )}
                </td>
                <td className="py-3 px-4">{formation.duree || '-'}</td>
                <td className="py-3 px-4">{formation.prix ? `${formation.prix} DHS` : '-'}</td>
                <td className="py-3 px-4">
                  {formation.dateDebut ? (
                    <>
                      {new Date(formation.dateDebut).toLocaleDateString()} 
                      {formation.dateFin && ` au ${new Date(formation.dateFin).toLocaleDateString()}`}
                    </>
                  ) : '-'}
                </td>
                <td className="py-3 px-4">{formation.placesDisponibles || '-'}</td>
                <td className="py-3 px-4">{formation.formateur || '-'}</td>
                <td className="py-3 px-4">
                  <div className="flex gap-4">
                    <button
                      onClick={() => handleEdit(formation)}
                      className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-sm transition-colors shadow-sm"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(formation.id)}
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