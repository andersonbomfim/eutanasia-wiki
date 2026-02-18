import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import auraData from '../data/aura';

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

export default function AuraPage() {
  const { t } = useI18n();
  const aura = useMemo(() => auraData, []);

  return (
    <div className="py-16 bg-dark-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-black text-white text-center mb-6">
          {t('pages.auraTitle', aura.title)}
        </h1>
        <p className="text-center text-gray-400 mb-10 max-w-3xl mx-auto text-lg">
          {t('pages.auraLead', aura.subtitle)}
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="mb-10 rounded-3xl border border-white/10 bg-black/25 p-6">
            <p className="text-gray-200 leading-relaxed">{aura.summary}</p>
          </div>

          {/* Navegação rápida */}
          <div className="mb-10 rounded-3xl border border-white/10 bg-black/20 p-5">
            <div className="text-sm text-gray-400 mb-3">{t('ui.quickNav', 'Atalhos')}</div>
            <div className="flex flex-wrap gap-2">
              <a href="#regras" className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 text-sm transition">
                {t('aura.rulesTitle', 'Regras')}
              </a>
              <a href="#classificacoes" className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 text-sm transition">
                {t('aura.categoriesTitle', 'Classificações')}
              </a>
              <a href="#instituicoes" className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 text-sm transition">
                {t('aura.institutionsTitle', 'Instituições')}
              </a>
              <a href="#marcos" className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 text-sm transition">
                {t('aura.milestonesTitle', 'Marcos')}
              </a>
              <a href="#glossario" className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 text-sm transition">
                {t('aura.glossaryTitle', 'Glossário')}
              </a>
            </div>
          </div>

          {/* Regras */}
          <SectionTitle id="regras">{t('aura.rulesTitle', 'Regras')}</SectionTitle>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {aura.rules.map((r) => (
              <Card key={r.id || r.title} title={r.title} to={`/aura/rule/${r.id || ''}`}>
                {r.text}
              </Card>
            ))}
          </div>

          {/* Classificações */}
          <SectionTitle id="classificacoes">{t('aura.categoriesTitle', 'Classificações')}</SectionTitle>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {aura.categories.map((c) => (
              <Link
                key={c.id}
                to={`/aura/category/${c.id}`}
                className="e-card group rounded-3xl border border-white/10 bg-black/30 backdrop-blur-sm p-6 hover:border-white/20 hover:bg-black/40 transition block"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">
                      {c.name}{' '}
                      {c.rare ? (
                        <span className="ml-2 text-xs font-bold px-2 py-1 rounded-full bg-white/10 text-gray-200 align-middle">
                          {t('aura.rare', 'rara')}
                        </span>
                      ) : null}
                    </h3>
                    <p className="text-gray-400 mt-1">{c.tagline}</p>
                  </div>
                  <div className="text-gray-500 group-hover:text-gray-300 transition">→</div>
                </div>
                <p className="text-gray-300 mt-4 leading-relaxed">{c.description}</p>
                <div className="mt-5 text-sm text-gray-400 group-hover:text-gray-200 transition">Ver detalhes</div>
              </Link>
            ))}
          </div>

          {/* Instituições */}
          <SectionTitle id="instituicoes">{t('aura.institutionsTitle', 'Instituições')}</SectionTitle>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {aura.institutions.map((inst) => (
              <Card
                key={inst.id || inst.name}
                title={`${inst.name} (${inst.year})`}
                to={`/aura/institution/${inst.id || ''}`}
              >
                {inst.text}
              </Card>
            ))}
          </div>

          {/* Marcos */}
          <SectionTitle id="marcos">{t('aura.milestonesTitle', 'Marcos')}</SectionTitle>
          <div className="space-y-4 mb-12">
            {aura.milestones.map((m) => (
              <Link
                key={m.id || `${m.year}-${m.event}`}
                to={`/aura/milestone/${m.id || ''}`}
                className="e-card group rounded-3xl border border-white/10 bg-black/25 p-6 hover:border-white/20 hover:bg-black/35 transition block"
              >
                <div className="flex items-baseline justify-between gap-6 flex-wrap">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <div className="text-white font-black text-lg">{m.year}</div>
                    <div className="text-gray-100 font-bold">{m.event}</div>
                  </div>
                  <div className="text-gray-500 group-hover:text-gray-300 transition">→</div>
                </div>
                <p className="text-gray-300 mt-2 leading-relaxed">{m.text}</p>
                <div className="mt-4 text-sm text-gray-400 group-hover:text-gray-200 transition">Ver detalhes</div>
              </Link>
            ))}
          </div>

          {/* Glossário */}
          <SectionTitle id="glossario">{t('aura.glossaryTitle', 'Glossário')}</SectionTitle>
          <div className="grid md:grid-cols-2 gap-6">
            {aura.glossary.map((g) => (
              <Card key={g.id || g.term} title={g.term} to={`/aura/glossary/${g.id || ''}`}>
                {g.text}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
