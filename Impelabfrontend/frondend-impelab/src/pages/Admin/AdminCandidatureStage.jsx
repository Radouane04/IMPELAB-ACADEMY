import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AdminCandidaturesStages() {
  const navigate = useNavigate();

  /* ─────────── States ─────────── */
  const [candidaturesStages, setCandidaturesStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentCandidatureStage, setCurrentCandidatureStage] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    stage_id: '',
    type: '',
    dateCandidature: new Date().toISOString().split('T')[0],
  });
  const [cvFile, setCvFile] = useState(null);
  const [lettreMotivationFile, setLettreMotivationFile] = useState(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [candidatureToDelete, setCandidatureToDelete] = useState(null);
  const [offresStages, setOffresStages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('all');

  /* ─────────── Fetch initial data ─────────── */
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        if (!token) {
          navigate('/login');
          return;
        }

        const [candRes, stagesRes] = await Promise.all([
          axios.get('http://127.0.0.1:8000/api/admin/candidatures-stages', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get('http://127.0.0.1:8000/api/admin/stages', {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setCandidaturesStages(candRes.data);
        setOffresStages(stagesRes.data);
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401) {
          navigate('/login');
        } else {
          setError('Erreur lors du chargement des données.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  /* ─────────── Helpers ─────────── */
  const filteredCandidatures = candidaturesStages.filter((c) => {
    const matchesSearch =
      searchTerm === '' ||
      c.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.prenom.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStage =
      stageFilter === 'all' || c.stage_id?.toString() === stageFilter;

    return matchesSearch && matchesStage;
  });

  const getStageTitle = (id) =>
    offresStages.find((o) => o.id === id)?.titre || 'Stage inconnu';

  /* ─────────── Form handlers ─────────── */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === 'cv') setCvFile(files[0]);
    if (name === 'lettreMotivation') setLettreMotivationFile(files[0]);
  };

  const resetForm = () => {
    setCvFile(null);
    setLettreMotivationFile(null);
    setCurrentCandidatureStage(null);
    setFormData({
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      stage_id: '',
      type: '',
      dateCandidature: new Date().toISOString().split('T')[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        navigate('/login');
        return;
      }

      // Validation des fichiers
      if (!currentCandidatureStage && (!cvFile || !lettreMotivationFile)) {
        document.getElementById('messageBoxContent').innerText = 'Veuillez fournir un CV et une lettre de motivation.';
        document.getElementById('messageBox').classList.remove('hidden');
        return;
      }

      if (currentCandidatureStage && !cvFile && !currentCandidatureStage.cv) {
        document.getElementById('messageBoxContent').innerText = 'Le CV est obligatoire.';
        document.getElementById('messageBox').classList.remove('hidden');
        return;
      }

      if (currentCandidatureStage && !lettreMotivationFile && !currentCandidatureStage.lettreMotivation) {
        document.getElementById('messageBoxContent').innerText = 'La lettre de motivation est obligatoire.';
        document.getElementById('messageBox').classList.remove('hidden');
        return;
      }

      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => data.append(key, value));
      if (cvFile) data.append('cv', cvFile);
      if (lettreMotivationFile) data.append('lettreMotivation', lettreMotivationFile);

      let response;
      if (currentCandidatureStage) {
        data.append('_method', 'PUT');
        response = await axios.post(
          `http://127.0.0.1:8000/api/admin/candidatures-stages/${currentCandidatureStage.id}`,
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'multipart/form-data',
            },
          }
        );
        setCandidaturesStages((prev) =>
          prev.map((c) =>
            c.id === currentCandidatureStage.id ? response.data.data : c
          )
        );
      } else {
        if (!formData.stage_id) {
          document.getElementById('messageBoxContent').innerText = 'Veuillez sélectionner une offre de stage.';
          document.getElementById('messageBox').classList.remove('hidden');
          return;
        }
        response = await axios.post(
          'http://127.0.0.1:8000/api/admin/candidatures-stages',
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'multipart/form-data',
            },
          }
        );
        setCandidaturesStages((prev) => [...prev, response.data.data]);
      }

      setIsFormVisible(false);
      resetForm();
      document.getElementById('messageBoxContent').innerText = 'Candidature sauvegardée avec succès !';
      document.getElementById('messageBox').classList.remove('hidden');
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        navigate('/login');
      } else {
        document.getElementById('messageBoxContent').innerText = `Erreur lors de la sauvegarde de la candidature: ${err.response?.data?.message || err.message}`;
        document.getElementById('messageBox').classList.remove('hidden');
      }
    }
  };

  const handleEdit = (c) => {
    setCurrentCandidatureStage(c);
    setFormData({
      nom: c.nom || '',
      prenom: c.prenom || '',
      email: c.email || '',
      telephone: c.telephone || '',
      stage_id: c.stage_id || '',
      type: c.type || '',
      dateCandidature: c.dateCandidature
        ? c.dateCandidature.split('T')[0]
        : new Date().toISOString().split('T')[0],
    });
    setCvFile(null);
    setLettreMotivationFile(null);
    setIsFormVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ─────────── Delete handlers ─────────── */
  const handleDeleteClick = (id) => {
    setCandidatureToDelete(id);
    setShowConfirmDialog(true);
  };

  const confirmDelete = async () => {
    setShowConfirmDialog(false);
    if (!candidatureToDelete) return;
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        navigate('/login');
        return;
      }
      await axios.delete(
        `http://127.0.0.1:8000/api/admin/candidatures-stages/${candidatureToDelete}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCandidaturesStages((prev) =>
        prev.filter((c) => c.id !== candidatureToDelete)
      );
      document.getElementById('messageBoxContent').innerText = 'Candidature de stage supprimée avec succès !';
      document.getElementById('messageBox').classList.remove('hidden');
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login');
      } else {
        document.getElementById('messageBoxContent').innerText = `Erreur lors de la suppression de la candidature: ${err.response?.data?.message || err.message}`;
        document.getElementById('messageBox').classList.remove('hidden');
      }
    } finally {
      setCandidatureToDelete(null);
    }
  };

  /* ─────────── Render ─────────── */
  if (loading) return <p className="text-center py-8">Chargement…</p>;
  if (error) return <p className="text-center py-8 text-red-500">{error}</p>;

  return (
    <div className="bg-white p-4 md:p-6 rounded-lg shadow-md font-sans">
      {/* Header + Add button */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-[#27C6BD]">
          Gestion des Candidatures de Stage
        </h2>
        <button
          onClick={() => {
            resetForm();
            setIsFormVisible(true);
          }}
          className="bg-[#27C6BD] text-white px-4 py-2 rounded-md shadow-md hover:bg-[#1fa59c]"
        >
          {isFormVisible ? 'Annuler' : 'Ajouter une Candidature'}
        </button>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-600 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm">
            <h3 className="text-lg font-semibold mb-4">
              Confirmer la suppression
            </h3>
            <p className="mb-6">
              Êtes‑vous sûr de vouloir supprimer cette candidature&nbsp;?
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowConfirmDialog(false)}
                className="px-4 py-2 border rounded-md"
              >
                Annuler
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Message Box */}
      <div id="messageBox" className="fixed inset-0 flex items-center justify-center bg-gray-600 bg-opacity-50 z-50 hidden">
        <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm">
          <h3 className="text-lg font-semibold mb-4">Notification</h3>
          <p id="messageBoxContent" className="mb-6"></p>
          <div className="flex justify-end">
            <button
              onClick={() => document.getElementById('messageBox').classList.add('hidden')}
              className="px-4 py-2 bg-[#27C6BD] text-white rounded-md"
            >
              OK
            </button>
          </div>
        </div>
      </div>

      {/* Form */}
      {isFormVisible && (
        <div className="bg-gray-50 p-4 md:p-6 rounded-lg mb-6 border">
          <h3 className="text-xl font-semibold mb-4">
            {currentCandidatureStage ? 'Modifier' : 'Nouvelle'} Candidature
          </h3>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* Nom */}
            <div>
              <label htmlFor="nom" className="block text-sm font-medium">
                Nom *
              </label>
              <input
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>

            {/* Prénom */}
            <div>
              <label htmlFor="prenom" className="block text-sm font-medium">
                Prénom *
              </label>
              <input
                id="prenom"
                name="prenom"
                value={formData.prenom}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>

            {/* Téléphone */}
            <div>
              <label htmlFor="telephone" className="block text-sm font-medium">
                Téléphone
              </label>
              <input
                id="telephone"
                name="telephone"
                value={formData.telephone}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>

            {/* Type de stage (select) */}
            <div>
              <label htmlFor="type" className="block text-sm font-medium">
                Type de Stage *
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="">Sélectionner un type...</option>
                <option value="PFE">PFE</option>
                <option value="PFA">PFA</option>
                <option value="Pre-embauche">Pre-embauche</option>
                <option value="Alternance">Alternance</option>
              </select>
            </div>

            {/* Offre de Stage */}
            <div>
              <label
                htmlFor="stage_id"
                className="block text-sm font-medium"
              >
                Offre de Stage *
              </label>
              <select
                id="stage_id"
                name="stage_id"
                value={formData.stage_id}
                onChange={handleInputChange}
                required={!currentCandidatureStage}
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="">Sélectionner…</option>
                {offresStages.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.titre}
                  </option>
                ))}
              </select>
            </div>

            {/* CV (obligatoire) */}
            <div>
              <label htmlFor="cv" className="block text-sm font-medium">
                CV *
              </label>
              <input
                type="file"
                id="cv"
                name="cv"
                onChange={handleFileChange}
                required={!currentCandidatureStage}
                className="w-full text-sm"
              />
              {currentCandidatureStage?.cv && (
                <p className="text-xs text-gray-500 mt-1">
                  Fichier actuel: {currentCandidatureStage.cv}
                </p>
              )}
            </div>

            {/* Lettre de motivation (obligatoire) */}
            <div>
              <label
                htmlFor="lettreMotivation"
                className="block text-sm font-medium"
              >
                Lettre de Motivation *
              </label>
              <input
                type="file"
                id="lettreMotivation"
                name="lettreMotivation"
                onChange={handleFileChange}
                required={!currentCandidatureStage}
                className="w-full text-sm"
              />
              {currentCandidatureStage?.lettreMotivation && (
                <p className="text-xs text-gray-500 mt-1">
                  Fichier actuel: {currentCandidatureStage.lettreMotivation}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="md:col-span-full flex justify-end gap-4 pt-4">
              <button
                type="button"
                onClick={() => {
                  setIsFormVisible(false);
                  resetForm();
                }}
                className="px-6 py-2 border rounded-md"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-[#27C6BD] text-white rounded-md"
              >
                {currentCandidatureStage ? 'Mettre à jour' : 'Créer'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search + Filter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="search" className="block text-sm font-medium">
            Rechercher par nom
          </label>
          <input
            id="search"
            placeholder="Nom ou prénom…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>
        <div>
          <label htmlFor="stageFilter" className="block text-sm font-medium">
            Filtrer par stage
          </label>
          <select
            id="stageFilter"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          >
            <option value="all">Tous les stages</option>
            {offresStages.map((o) => (
              <option key={o.id} value={o.id}>
                {o.titre}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {[
                'Nom Complet',
                'Email',
                'Téléphone',
                'Date',
                'Stage',
                'Type',
                'CV',
                'LM',
                'Actions',
              ].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredCandidatures.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center py-4">
                  Aucune candidature trouvée.
                </td>
              </tr>
            ) : (
              filteredCandidatures.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {c.nom} {c.prenom}
                  </td>
                  <td className="px-4 py-3">{c.email}</td>
                  <td className="px-4 py-3">{c.telephone || '-'}</td>
                  <td className="px-4 py-3">
                    {c.dateCandidature
                      ? new Date(c.dateCandidature).toLocaleDateString()
                      : '-'}
                  </td>
                  <td className="px-4 py-3">
                    {c.stage_id ? getStageTitle(c.stage_id) : '-'}
                  </td>
                  <td className="px-4 py-3">{c.type || '-'}</td>
                  <td className="px-4 py-3">
                    {c.cv ? (
                      <a
                        href={`http://127.0.0.1:8000/storage/${c.cv}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#27C6BD] underline"
                      >
                        Voir CV
                      </a>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {c.lettreMotivation ? (
                      <a
                        href={`http://127.0.0.1:8000/storage/${c.lettreMotivation}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#27C6BD] underline"
                      >
                        Voir LM
                      </a>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(c)}
                        className="bg-blue-500 text-white px-3 py-1 rounded-md"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDeleteClick(c.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-md"
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}