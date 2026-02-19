import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import sisaData from '../data/sisa';

function Card({ title, children, to }) {
  const Inner = (
    <>
      {title && <h3 className="text-xl font-extrabold text-white mb-3">{title}</h3>}
      <div className="text-gray-300 leading-relaxed">{children}</div>
      {to ? (
        <div className="mt-5 text-sm text-gray-400 group-hover:text-gray-200 transition flex items-center gap-2">
          <span>Ver detalhes</span>
          <span aria-hidden className="translate-y-[1px]">→</span>
        </div>
      ) : null}
    </>
  );

  const baseClass =
    'e-card group relative rounded-3xl border border-white/10 bg-black/30 backdrop-blur-sm p-6 overflow-hidden';

  if (to) {
    return (
      <Link
        to={to}
        className={`${baseClass} hover:border-white/20 hover:bg-black/40 transition cursor-pointer block`}
      >
        {Inner}
      </Link>
    );
  }

  return <div className={baseClass}>{Inner}</div>;
}

function SectionTitle({ children, id }) {
  return (
    <h2
      id={id}
      className="text-2xl md:text-3xl font-black text-white mb-5 scroll-mt-24"
    >
      {children}
    </h2>
  );
}

export default function SisaPage() {
  const { t } = useI18n();
  const sisa = useMemo(() => sisaData, []);

  return (
    <div className="py-16 bg-dark-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-black text-white text-center mb-6">
          {t('pages.sisaTitle', sisa.title)}
        </h1>
        <p className="text-center text-gray-400 mb-10 max-w-3xl mx-auto text-lg">
          {t('pages.sisaLead', sisa.subtitle)}
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="mb-10 rounded-3xl border border-white/10 bg-black/25 p-6">
            <p className="text-gray-200 leading-relaxed">{sisa.summary}</p>
          </div>

          {/* Navegação rápida */}
          <div className="mb-10 rounded-3xl border border-white/10 bg-black/20 p-5">
            <div className="text-sm text-gray-400 mb-3">{t('ui.quickNav', 'Atalhos')}</div>
            <div className="flex flex-wrap gap-2">
              <a
                href="#departamentos"
                className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 text-sm transition"
              >
                {t('sisa.departmentsTitle', 'Departamentos')}
              </a>
              <a
                href="#estatuto"
                className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 text-sm transition"
              >
                {t('sisa.statuteTitle', 'Estatuto')}
              </a>
            </div>
          </div>

          {/* Departamentos */}
          <SectionTitle id="departamentos">{t('sisa.departmentsTitle', 'Departamentos')}</SectionTitle>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {sisa.departments.map((d) => (
              <Card
                key={d.id}
                title={d.name}
                to={`/sisa/department/${d.id}`}
              >
                {d.text}
              </Card>
            ))}
          </div>

          {/* Estatuto */}
          <SectionTitle id="estatuto">{t('sisa.statuteTitle', 'Estatuto')}</SectionTitle>

          <div className="mb-6 rounded-3xl border border-white/10 bg-black/25 p-6">
            <div className="text-sm text-gray-400 mb-2">{t('sisa.statuteLabel', 'O ESTATUTO')}</div>
            <p className="text-gray-200 leading-relaxed">{sisa.statute.preamble}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card
              title="Ler o Estatuto completo"
              to="/sisa/statute/completo"
            >
              Texto integral (preambulo, artigos e disposições finais).
            </Card>

            {sisa.statute.sections.map((sec) => (
              <Card
                key={sec.id}
                title={sec.title}
                to={`/sisa/statute/${sec.id}`}
              >
                {String(sec.text || '').slice(0, 140)}{String(sec.text || '').length > 140 ? '…' : ''}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
