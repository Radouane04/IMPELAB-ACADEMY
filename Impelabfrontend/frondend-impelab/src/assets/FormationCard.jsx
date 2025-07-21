import { Link } from 'react-router-dom';

export default function FormationCard({ formation }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{formation.intitule}</h2>
        <p className="text-gray-600 mb-4">{formation.objectifs}</p>
        <div className="flex justify-between items-center">
          <span className="text-[#27C6BD] font-medium">{formation.duree}</span>
          <span className="font-bold">{formation.prix} €</span>
        </div>
        <Link
          to={`/formations/${formation.id}`}
          className="mt-4 block w-full bg-[#6CD6D0] hover:bg-[#27C6BD] text-white text-center py-2 rounded transition-colors duration-200"
        >
          Voir détails
        </Link>
      </div>
    </div>
  );
}