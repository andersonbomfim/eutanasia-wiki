import { useParams, Link } from 'react-router-dom';
import { timeline } from '../data/timeline';
import { useI18n } from '../i18n/I18nContext';

export default function TimelineDetailPage() {
  const { t } = useI18n();
  const { id } = useParams();
  const event = timeline.find(e => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Evento não encontrado</h1>
          <Link to="/timeline" className="text-gray-400 hover:text-white underline">
            {t('ui.back')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 min-h-screen bg-dark-bg">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/timeline" className="inline-block text-gray-400 hover:text-white mb-8 transition">
          ← {t('ui.back')}
        </Link>

        <div className="bg-dark-card border border-dark-border rounded-lg p-12">
          <div className="text-6xl font-black text-white mb-6">
            {event.year}
          </div>
          <h1 className="text-3xl font-black text-white mb-6">{event.event}</h1>
          <p className="text-gray-300 leading-relaxed text-lg">
            Informações detalhadas sobre este evento histórico.
          </p>
        </div>
      </div>
    </div>
  );
}