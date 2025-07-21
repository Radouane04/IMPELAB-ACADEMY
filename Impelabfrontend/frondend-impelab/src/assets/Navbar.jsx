import { Link, useLocation } from "react-router-dom";
import { FaUserShield } from "react-icons/fa"; // ✅ Icône admin (pense à installer react-icons si ce n'est pas déjà fait)

function Navbar() {
  const location = useLocation();
  const primaryColor = "#6CD6D0";
  const hoverColor = "#27C6BD";

  const getLinkClass = (path) => {
    const baseClass = "transition-all duration-300 px-4 py-2 rounded-md mx-1 text-lg no-underline";
    const active = location.pathname === path;
    return `${baseClass} ${
      active 
        ? `text-black bg-[${primaryColor}] font-semibold` 
        : `text-black hover:text-white hover:bg-[${hoverColor}] font-medium`
    }`;
  };

  return (
    <header className="flex flex-wrap items-center justify-between p-4 bg-white shadow-md sticky top-0 z-50 px-6 md:px-10">
      {/* Logo à gauche */}
      <div className="flex-shrink-0 mb-2 md:mb-0">
        <Link to="/" className="hover:opacity-80 transition-opacity duration-200">
          <img 
            src="/img/logo impelab academy.png" 
            alt="logo impelab" 
            className="h-12 md:h-16" 
          />
        </Link>
      </div>

      {/* Liens centrés */}
      <div className="flex-1 flex justify-center mb-2 md:mb-0">
        <nav className="flex flex-wrap justify-center gap-2 md:gap-4">
          <Link to="/" className={getLinkClass("/")}>Accueil</Link>
          <Link to="/formations" className={getLinkClass("/formations")}>Formations</Link>
          <Link to="/stages" className={getLinkClass("/stages")}>Stages</Link>
          <Link to="/emplois" className={getLinkClass("/emplois")}>Offres d'emploi</Link>
        </nav>
      </div>

      {/* Bouton Admin avec icône */}
      <div className="flex-shrink-0">
        <Link 
          to="/admin/login"
          className="flex items-center gap-2 bg-[#27C6BD] text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
        >
          <FaUserShield className="text-xl" />
          Espace Admin
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
