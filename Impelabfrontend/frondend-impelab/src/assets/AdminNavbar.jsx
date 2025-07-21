import { Link } from 'react-router-dom';
import { LayoutDashboard, LogOut } from 'lucide-react';

export default function AdminNavbar({ onLogout }) {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <div className="flex items-center">
        <Link to="/admin" className="flex items-center">
          <img 
            src="/img/logo impelab academy.png" 
            alt="Logo Impelab Academy" 
            className="h-12 w-auto mr-4" // Taille augmentée et marge à droite
          />
          <span className="text-xl font-bold text-gray-800 hidden md:block">Admin Panel</span>
        </Link>
      </div>

      {/* Liens centrés */}
      <div className="flex-1 flex justify-center">
        <div className="hidden md:flex space-x-8">
          <Link to="/admin/formations" className="text-gray-600 hover:text-[#0DA39A] transition-colors font-medium">Formations</Link>
          <Link to="/admin/stages" className="text-gray-600 hover:text-[#0DA39A] transition-colors font-medium">Stages</Link>
          <Link to="/admin/emploi" className="text-gray-600 hover:text-[#0DA39A] transition-colors font-medium">Emplois</Link>
        </div>
      </div>

      <button
        onClick={onLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
      >
        <LogOut className="w-5 h-5" />
        <span className="hidden sm:inline">Déconnexion</span>
      </button>
    </nav>
  );
}