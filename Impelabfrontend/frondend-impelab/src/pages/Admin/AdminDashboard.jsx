import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { 
  BookOpen, BriefcaseBusiness, Users, FileText, 
  ClipboardList, FileSearch, User, Bookmark,
  FileCheck, FilePlus, ArrowRight, Activity,
  BarChart2, TrendingUp
} from 'lucide-react';
import { toast } from 'react-toastify';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Gestion sécurisée du contexte
  const context = useOutletContext();
  const adminPrenom = context?.adminPrenom || 'Admin';
  const adminNom = context?.adminNom || '';
  const adminFullName = `${adminPrenom} ${adminNom}`.trim();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      toast.warning('Veuillez vous connecter pour accéder au tableau de bord');
      return;
    }

    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8000/api/admin/dashboard', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setStats(data);
        } else {
          throw new Error('Échec de la récupération des statistiques');
        }
      } catch (error) {
        toast.error(error.message || 'Erreur lors du chargement des statistiques');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [navigate]);

  if (!localStorage.getItem('adminToken')) {
    return null;
  }

  // Données des cartes
  const cards = [
    { title: 'Formations', icon: BookOpen, link: '/admin/formations', stat: 'formations' },
    { title: 'Stages', icon: BriefcaseBusiness, link: '/admin/stages', stat: 'stages' },
    { title: "Offres d'emploi", icon: Users, link: '/admin/emploi', stat: 'emplois' },
    { title: 'Inscriptions Formation', icon: FileText, link: '/admin/inscription-formation', stat: 'inscriptions' },
    { title: 'Candidatures Stage', icon: ClipboardList, link: '/admin/candidature-stage', stat: 'candidaturesStages' },
    { title: "Candidatures Emploi", icon: FileSearch, link: '/admin/candidature-emploi', stat: 'candidaturesEmplois' },
  ];

  // Statistiques rapides
  const quickStats = [
    { title: 'Nouvelles Candidatures', value: '12', icon: FilePlus, change: '+2.5%', trend: 'up' },
    { title: 'Inscriptions en attente', value: '5', icon: FileCheck, change: '-1.2%', trend: 'down' },
    { title: 'Utilisateurs actifs', value: '143', icon: User, change: '+5.8%', trend: 'up' },
    { title: 'Éléments à modérer', value: '8', icon: Bookmark, change: '0%', trend: 'neutral' },
  ];

  // Activités récentes
  const recentActivities = [
    { id: 1, action: 'Nouvelle candidature stage', time: 'Il y a 10 min', icon: ClipboardList },
    { id: 2, action: 'Inscription formation validée', time: 'Il y a 25 min', icon: FileText },
    { id: 3, action: 'Nouvelle offre publiée', time: 'Il y a 1 heure', icon: BriefcaseBusiness },
    { id: 4, action: 'Utilisateur inscrit', time: 'Il y a 2 heures', icon: User },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Bonjour {adminFullName},</h1>
        <p className="text-lg text-gray-600 mt-2">Voici un aperçu de votre plateforme aujourd'hui</p>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.trend === 'up' ? 'bg-green-50 text-green-600' : stat.trend === 'down' ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-600'}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className={`mt-4 flex items-center text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
              {stat.change}
              {stat.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 ml-1" />
              ) : stat.trend === 'down' ? (
                <TrendingUp className="w-4 h-4 ml-1 transform rotate-180" />
              ) : (
                <Activity className="w-4 h-4 ml-1" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Grille principale */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Statistiques globales */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Statistiques globales</h2>
            <button className="text-sm font-medium text-[#0DA39A] hover:text-[#0a7a73] flex items-center">
              Voir détails <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0DA39A]"></div>
            </div>
          ) : stats ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {cards.map((card, index) => (
                <Link
                  key={index}
                  to={card.link}
                  className="group flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="bg-[#0DA39A] bg-opacity-10 p-3 rounded-lg group-hover:bg-opacity-20 transition-colors">
                    <card.icon className="text-[#0DA39A] w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{card.title}</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {stats[card.stat] || 0}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">Impossible de charger les statistiques</p>
          )}
        </div>

        {/* Activités récentes */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Activités récentes</h2>
          <div className="space-y-6">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start">
                <div className="bg-gray-50 p-2 rounded-lg mr-4">
                  <activity.icon className="text-gray-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
            <button className="text-sm font-medium text-[#0DA39A] hover:text-[#0a7a73] flex items-center mt-4">
              Voir toutes les activités <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Graphique (placeholder) */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Activité du mois</h2>
          <div className="flex space-x-2">
            <button className="px-3 py-1 text-sm font-medium bg-[#0DA39A] text-white rounded-lg">Mois</button>
            <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Année</button>
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center">
            <BarChart2 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500">Graphique d'activité</p>
            <p className="text-sm text-gray-400 mt-1">(Données statistiques à venir)</p>
          </div>
        </div>
      </div>

      {/* Accès rapide */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Accès rapide</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <Link
              key={index}
              to={card.link}
              className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all flex items-center space-x-4 group"
            >
              <div className="bg-[#0DA39A] bg-opacity-10 p-3 rounded-lg group-hover:bg-opacity-20 transition-colors">
                <card.icon className="text-[#0DA39A] w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
                <p className="text-sm text-gray-500 mt-1">Gérer les {card.title.toLowerCase()}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400 ml-auto group-hover:text-[#0DA39A] transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}