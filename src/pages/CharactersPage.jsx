import { characters } from '../data/characters';
import CharacterCard from '../components/Characters/CharacterCard';
import { useI18n } from '../i18n/I18nContext';

export default function CharactersPage() {
  const { t } = useI18n();
  return (
    <div className="py-16 bg-dark-bg min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-black text-white text-center mb-6">
          {t('pages.charactersTitle')}
        </h1>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto text-lg">
          {t('pages.charactersLead')}
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {characters.map(character => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </div>
    </div>
  );
}