import { timeline } from '../data/timeline';
import TimelineEvent from '../components/Timeline/TimelineEvent';
import { useI18n } from '../i18n/I18nContext';

export default function TimelinePage() {
  const { t } = useI18n();
  return (
    <div className="py-16 bg-dark-bg min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-black text-white text-center mb-6">
          {t('pages.timelineTitle')}
        </h1>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto text-lg">
          {t('pages.timelineLead')}
        </p>

        <div className="bg-dark-card border border-dark-border rounded-lg p-8">
          <div className="border-l-2 border-gray-600 pl-8">
            {timeline.map(event => (
              <TimelineEvent key={event.id} event={event} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}