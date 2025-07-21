import { Link, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Briefcase, Users, FileText, UserPlus, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import axios from 'axios';

const AdminLayout = () => {
  const [adminName, setAdminName] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        if (!token) {
          navigate('/admin/login');
          return;
        }

        const response = await axios.get('http://127.0.0.1:8000/api/admin/me', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setAdminName(response.data.prenom);
      } catch (error) {
        console.error('Erreur lors de la récupération des données admin:', error);
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      if (token) {
        await axios.post('http://127.0.0.1:8000/api/admin/logout', {}, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
      }
      
      localStorage.removeItem('adminToken');
      navigate('/admin/login');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      localStorage.removeItem('adminToken');
      navigate('/admin/login');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64 bg-white border-r border-gray-200">
          <div className="flex items-center justify-center h-24 px-4 border-b border-gray-200">
            <img 
              src="/img/logo impelab academy.png" 
              alt="Logo Impelab Academy" 
              className="h-16 w-auto"
            />
          </div>
          
          <div className="px-4 py-3 border-b border-gray-200">
            {loading ? (
              <div className="animate-pulse h-6 bg-gray-200 rounded"></div>
            ) : (
              <p className="text-gray-800 font-medium">Bonjour, {adminName}</p>
            )}
          </div>

          <nav className="flex-1 px-4 py-4 overflow-y-auto">
            <Link 
              to="/admin/dashboard" 
              className="flex items-center px-4 py-3 text-[#0DA39A] rounded-lg hover:bg-[#0DA39A] hover:text-white transition-colors mb-2"
            >
              <LayoutDashboard className="w-5 h-5 mr-3" />
              Tableau de bord
            </Link>
            <Link 
              to="/admin/formations" 
              className="flex items-center px-4 py-3 text-[#0DA39A] rounded-lg hover:bg-[#0DA39A] hover:text-white transition-colors mb-2"
            >
              <BookOpen className="w-5 h-5 mr-3" />
              Formations
            </Link>
            <Link 
              to="/admin/stages" 
              className="flex items-center px-4 py-3 text-[#0DA39A] rounded-lg hover:bg-[#0DA39A] hover:text-white transition-colors mb-2"
            >
              <Briefcase className="w-5 h-5 mr-3" />
              Stages
            </Link>
            <Link 
              to="/admin/emploi" 
              className="flex items-center px-4 py-3 text-[#0DA39A] rounded-lg hover:bg-[#0DA39A] hover:text-white transition-colors mb-2"
            >
              <Users className="w-5 h-5 mr-3" />
              Emplois
            </Link>
            <Link 
              to="/admin/inscription-formation" 
              className="flex items-center px-4 py-3 text-[#0DA39A] rounded-lg hover:bg-[#0DA39A] hover:text-white transition-colors mb-2"
            >
              <UserPlus className="w-5 h-5 mr-3" />
              Inscription Formation
            </Link>
            <Link 
              to="/admin/candidature-stage" 
              className="flex items-center px-4 py-3 text-[#0DA39A] rounded-lg hover:bg-[#0DA39A] hover:text-white transition-colors mb-2"
            >
              <FileText className="w-5 h-5 mr-3" />
              Candidature Stage
            </Link>
            <Link 
              to="/admin/candidature-emploi" 
              className="flex items-center px-4 py-3 text-[#0DA39A] rounded-lg hover:bg-[#0DA39A] hover:text-white transition-colors mb-2"
            >
              <FileText className="w-5 h-5 mr-3" />
              Candidature Emploi
            </Link>
            
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-3 text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors mt-4"
            >
              <LogOut className="w-5 h-5 mr-3" />
              Déconnexion
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;