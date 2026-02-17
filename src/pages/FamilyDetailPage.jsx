import { useParams, Link } from 'react-router-dom';
import { families } from '../data/families';
import { useI18n } from '../i18n/I18nContext';

export default function FamilyDetailPage() {
  const { t } = useI18n();
  const { id } = useParams();
  const family = families.find(f => f.id === id);

  if (!family) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Família não encontrada</h1>
          <Link to="/families" className="text-gray-400 hover:text-white underline">
            {t('ui.backFamilies')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 min-h-screen bg-dark-bg">
      <div className="max-w-5xl mx-auto px-4">
        <Link to="/families" className="inline-block text-gray-400 hover:text-white mb-8 transition">
          ← {t('ui.backFamilies')}
        </Link>

        <div className="bg-dark-card border border-dark-border rounded-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 bg-black p-12 flex items-center justify-center border-r border-dark-border self-start">
              <img
                src={family.coat}
                alt={family.name}
                className="w-full max-w-xs"
              />
            </div>

            <div className="md:w-2/3 p-12">
              <h1 className="text-4xl font-black text-white mb-4">{family.name}</h1>
              <div className="flex gap-6 text-sm text-gray-400 mb-6">
                <div>
                  <span className="font-semibold">País:</span> {family.country}
                </div>
                <div>
                  <span className="font-semibold">Membro desde:</span> {family.since}
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
              {family.description || `Informações detalhadas sobre a família ${family.name}.`}
            </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}