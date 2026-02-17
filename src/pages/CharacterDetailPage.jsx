import { useParams, Link } from 'react-router-dom';
import { characters } from '../data/characters';
import { useI18n } from '../i18n/I18nContext';

export default function CharacterDetailPage() {
  const { t } = useI18n();
  const { id } = useParams();
  const character = characters.find(c => c.id === id);

  if (!character) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Personagem não encontrado</h1>
          <Link to="/characters" className="text-gray-400 hover:text-white underline">
            {t('ui.back')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 min-h-screen bg-dark-bg">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/characters" className="inline-block text-gray-400 hover:text-white mb-8 transition">
          ← {t('ui.back')}
        </Link>

        <div className="bg-dark-card border border-dark-border rounded-lg p-12">
          <h1 className="text-4xl font-black text-white mb-4">{character.name}</h1>
          <p className="text-xl text-gray-400">{character.role}</p>
        </div>
      </div>
    </div>
  );
}