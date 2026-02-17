import { families } from '../data/families';
import FamilyCard from '../components/Families/FamilyCard';
import { useI18n } from '../i18n/I18nContext';

export default function FamiliesPage() {
  const { t } = useI18n();
  return (
    <div className="py-16 bg-dark-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-black text-white text-center mb-6">
          {t('pages.familiesTitle')}
        </h1>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto text-lg">
          {t('pages.familiesLead')}
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {families.map(family => (
            <FamilyCard key={family.id} family={family} />
          ))}
        </div>
      </div>
    </div>
  );
}