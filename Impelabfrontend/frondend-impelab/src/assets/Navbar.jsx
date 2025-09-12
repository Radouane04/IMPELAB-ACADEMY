import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUserShield } from "react-icons/fa";
import { Menu, X } from "lucide-react"; // ✅ pour le menu hamburger

function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const primaryColor = "#6CD6D0";
  const hoverColor = "#27C6BD";

  const getLinkClass = (path) => {
    const baseClass =
      "transition-all duration-300 px-4 py-2 rounded-md text-lg no-underline block";
    const active = location.pathname === path;
    return `${baseClass} ${
      active
        ? `text-black bg-[${primaryColor}] font-semibold`
        : `text-black hover:text-white hover:bg-[${hoverColor}] font-medium`
    }`;
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 px-6 md:px-10">
      <div className="flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link
            to="/"
            className="hover:opacity-80 transition-opacity duration-200"
          >
            <img
              src="/img/logo impelab academy.png"
              alt="logo impelab"
              className="h-12 md:h-16"
            />
          </Link>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex flex-1 justify-center gap-4">
          <Link to="/" className={getLinkClass("/")}>
            Accueil
          </Link>
          <Link to="/formations" className={getLinkClass("/formations")}>
            Formations
          </Link>
          <Link to="/stages" className={getLinkClass("/stages")}>
            Stages
          </Link>
          <Link to="/emplois" className={getLinkClass("/emplois")}>
            Offres d'emploi
          </Link>
        </nav>

        {/* Admin bouton (desktop) */}
        <div className="hidden md:flex flex-shrink-0">
          <Link
            to="/admin/login"
            className="flex items-center gap-2 bg-[#27C6BD] text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
          >
            <FaUserShield className="text-xl" />
            Espace Admin
          </Link>
        </div>

        {/* Hamburger bouton (mobile) */}
        <button
          className="md:hidden text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg rounded-lg py-4 space-y-2">
          <Link
            to="/"
            className={getLinkClass("/")}
            onClick={() => setIsOpen(false)}
          >
            Accueil
          </Link>
          <Link
            to="/formations"
            className={getLinkClass("/formations")}
            onClick={() => setIsOpen(false)}
          >
            Formations
          </Link>
          <Link
            to="/stages"
            className={getLinkClass("/stages")}
            onClick={() => setIsOpen(false)}
          >
            Stages
          </Link>
          <Link
            to="/emplois"
            className={getLinkClass("/emplois")}
            onClick={() => setIsOpen(false)}
          >
            Offres d'emploi
          </Link>

          {/* Admin bouton (mobile) */}
          <Link
            to="/admin/login"
            className="flex items-center justify-center gap-2 bg-[#27C6BD] text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
            onClick={() => setIsOpen(false)}
          >
            <FaUserShield className="text-xl" />
            Espace Admin
          </Link>
        </div>
      )}
    </header>
  );
}

export default Navbar;
