import { Link } from 'react-router-dom';

export default function FamilyCard({ family }) {
  return (
    <Link to={`/families/${family.id}`} className="block group">
      <div className="e-card">
        <div className="aspect-square bg-[#070A0F] flex items-center justify-center p-8">
          <img
            src={family.coat}
            alt={family.name}
            className="w-full h-full object-contain grayscale-hover"
            loading="lazy"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-100 group-hover:text-white transition">
            {family.name}
          </h3>
          <p className="text-gray-400 text-sm mt-1">{family.country}</p>
          <p className="text-gray-600 text-xs mt-1">Desde {family.since}</p>
        </div>
      </div>
    </Link>
  );
}
