// src/pages/admin/AdminInscriptionsFormation.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format, parseISO } from 'date-fns';
import { useNavigate } from 'react-router-dom'; // AJOUT: Import de useNavigate

export default function AdminInscriptionsFormation() {
  const navigate = useNavigate(); // AJOUT: Initialisation de navigate

  /* ─────────── Helpers ─────────── */
  const getToday = () => format(new Date(), 'yyyy-MM-dd');

  /* ─────────── States ─────────── */
  const [inscriptions, setInscriptions] = useState([]);
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentInscription, setCurrentInscription] = useState(null);

  /* Champs formulaire (dateInscription auto) */
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    dateInscription: getToday(),
    statut: '',
    commentaire: '',
    formation_id: ''
  });

  /* Filtres affichage */
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFormation, setSelectedFormation] = useState('');

  /* ─────────── Fetch initial ─────────── */
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    
    // AJOUT: Vérification de l'authentification
    if (!token) {
      navigate('/login'); // Redirection vers login si pas de token
      return;
    }

    const fetchData = async () => {
      try {
        const [insRes, formRes] = await Promise.all([
          axios.get('http://127.0.0.1:8000/api/admin/inscriptions', {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get('http://127.0.0.1:8000/api/admin/formations', {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        setInscriptions(insRes.data);
        setFormations(formRes.data);
      } catch (err) {
        console.error(err);
        
        // AJOUT: Gestion des erreurs d'authentification
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('adminToken');
          navigate('/login');
        } else {
          setError('Erreur lors du chargement des données');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]); // AJOUT: Ajout de navigate dans les dépendances

  /* ─────────── Handlers ─────────── */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      dateInscription: getToday(),
      statut: '',
      commentaire: '',
      formation_id: ''
    });
    setCurrentInscription(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('adminToken');
      
      // AJOUT: Vérification supplémentaire avant soumission
      if (!token) {
        navigate('/login');
        return;
      }

      let response;

      if (currentInscription) {
        // Mise à jour
        response = await axios.put(
          `http://127.0.0.1:8000/api/admin/inscriptions/${currentInscription.id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setInscriptions(inscriptions.map(i =>
          i.id === currentInscription.id ? response.data.inscription : i
        ));
      } else {
        // Création
        response = await axios.post(
          `http://127.0.0.1:8000/api/admin/inscriptions/${formData.formation_id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setInscriptions([...inscriptions, response.data.inscription]);
      }

      setIsFormVisible(false);
      resetForm();
    } catch (err) {
      console.error(err);
      
      // AJOUT: Gestion des erreurs d'authentification
      if (err.response && err.response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/login');
      } else {
        alert("Erreur lors de la sauvegarde de l'inscription");
      }
    }
  };

  const handleEdit = (inscription) => {
    setCurrentInscription(inscription);
    setFormData({
      nom: inscription.nom,
      prenom: inscription.prenom,
      email: inscription.email,
      telephone: inscription.telephone || '',
      dateInscription: inscription.dateInscription
        ? format(parseISO(inscription.dateInscription), 'yyyy-MM-dd')
        : getToday(),
      statut: inscription.statut || '',
      commentaire: inscription.commentaire || '',
      formation_id: inscription.formation_id || ''
    });
    setIsFormVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette inscription ?')) return;
    try {
      const token = localStorage.getItem('adminToken');
      
      // AJOUT: Vérification supplémentaire avant suppression
      if (!token) {
        navigate('/login');
        return;
      }

      await axios.delete(`http://127.0.0.1:8000/api/admin/inscriptions/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInscriptions(inscriptions.filter(i => i.id !== id));
    } catch (err) {
      console.error(err);
      
      // AJOUT: Gestion des erreurs d'authentification
      if (err.response && err.response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/login');
      } else {
        alert("Erreur lors de la suppression de l'inscription");
      }
    }
  };

  /* ─────────── Filtres liste ─────────── */
  const filteredInscriptions = inscriptions.filter(i => {
    const fullName = `${i.prenom} ${i.nom}`.toLowerCase();
    const matchName = fullName.includes(searchQuery.toLowerCase());
    const matchFormation = selectedFormation === '' || i.formation_id == selectedFormation;
    return matchName && matchFormation;
  });

  /* ─────────── Rendu ─────────── */
  if (loading) return <div className="text-center py-8">Chargement en cours…</div>;
  if (error)   return <div className="text-center py-8 text-red-500">{error}</div>;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
      {/* En‑tête */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-[#27C6BD]">Gestion des inscriptions aux formations</h2>
        <button
          onClick={() => { resetForm(); setIsFormVisible(true); }}
          className="bg-[#27C6BD] text-white py-2 px-4 rounded-md hover:bg-[#1fa59c] transition-colors"
        >
          {isFormVisible ? 'Annuler' : 'Ajouter une inscription'}
        </button>
      </div>

      {/* Barre de recherche + filtre */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Rechercher par nom ou prénom"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-1/3 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
        />

        <select
          value={selectedFormation}
          onChange={(e) => setSelectedFormation(e.target.value)}
          className="w-full md:w-1/3 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
        >
          <option value="">Toutes les formations</option>
          {formations.map(f => (
            <option key={f.id} value={f.id}>{f.intitule}</option>
          ))}
        </select>
      </div>

      {/* Formulaire */}
      {isFormVisible && (
        <div className="bg-gray-50 p-4 md:p-6 rounded-lg mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            {currentInscription ? 'Modifier l’inscription' : 'Nouvelle inscription'}
          </h3>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nom */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Nom *</label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>

            {/* Prénom */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Prénom *</label>
              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>

            {/* Téléphone */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Téléphone</label>
              <input
                type="text"
                name="telephone"
                value={formData.telephone}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>

            {/* Statut */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Statut</label>
              <select
                name="statut"
                value={formData.statut}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              >
                <option value="">Sélectionnez un statut</option>
                <option value="en attente">En attente</option>
                <option value="en attente du paiement">En attente du paiement</option>
                <option value="payée">Payée</option>
                <option value="confirmée">Confirmée</option>
                <option value="annulée">Annulée</option>
                <option value="terminée">Terminée</option>
              </select>
            </div>

            {/* Formation */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Formation *</label>
              <select
                name="formation_id"
                value={formData.formation_id}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              >
                <option value="">Sélectionnez une formation</option>
                {formations.map(f => (
                  <option key={f.id} value={f.id}>{f.intitule}</option>
                ))}
              </select>
            </div>

            {/* Commentaire */}
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Commentaire</label>
              <textarea
                name="commentaire"
                value={formData.commentaire}
                onChange={handleInputChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#27C6BD]"
              />
            </div>

            {/* Boutons */}
            <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
              <button
                type="button"
                onClick={() => { setIsFormVisible(false); resetForm(); }}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#27C6BD] text-white rounded-md hover:bg-[#1fa59c]"
              >
                {currentInscription ? 'Mettre à jour' : 'Créer l’inscription'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tableau des inscriptions */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-3 px-4 text-left">Nom</th>
              <th className="py-3 px-4 text-left">Formation</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Date inscription</th>
              <th className="py-3 px-4 text-left">Statut</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInscriptions.map(i => (
              <tr key={i.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">{i.prenom} {i.nom}</td>
                <td className="py-3 px-4">{i.formation?.intitule || 'N/A'}</td>
                <td className="py-3 px-4">{i.email}</td>
                <td className="py-3 px-4">
                  {i.dateInscription
                    ? new Date(i.dateInscription).toLocaleDateString()
                    : '-'}
                </td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    i.statut === 'confirmée' ? 'bg-green-100 text-green-800' :
                    i.statut === 'annulée' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {i.statut || 'Non défini'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-4">
                    <button
                      onClick={() => handleEdit(i)}
                      className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-sm transition-colors shadow-sm"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(i.id)}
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