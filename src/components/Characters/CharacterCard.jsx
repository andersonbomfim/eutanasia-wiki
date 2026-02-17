import { Link } from 'react-router-dom';

export default function CharacterCard({ character }) {
  return (
    <Link to={`/characters/${character.id}`} className="block group">
      <div className="e-card p-6">
        <h3 className="text-lg font-semibold text-gray-100 group-hover:text-white mb-2 transition">
          {character.name}
        </h3>
        <p className="text-gray-400 text-sm">{character.role}</p>
      </div>
    </Link>
  );
}
