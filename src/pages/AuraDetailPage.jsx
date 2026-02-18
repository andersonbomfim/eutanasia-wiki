import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import auraData from '../data/aura';

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg">
      <div className="text-center px-4">
        <h1 className="text-3xl font-bold text-white mb-4">Item de Aura não encontrado</h1>
        <Link to="/aura" className="text-gray-400 hover:text-white underline">
          Voltar para Aura
        </Link>
      </div>
    </div>
  );
}

export default function AuraDetailPage() {
  const { kind, id } = useParams();

  const aura = useMemo(() => auraData, []);

  const item = useMemo(() => {
    const k = String(kind || '').toLowerCase();
    if (!id) return null;

    if (k === 'category') return aura.categories.find((x) => x.id === id) || null;
    if (k === 'glossary') return aura.glossary.find((x) => x.id === id || x.term === id) || null;
    if (k === 'milestone') return aura.milestones.find((x) => x.id === id) || null;
    if (k === 'institution') return aura.institutions.find((x) => x.id === id || x.name === id) || null;
    if (k === 'rule') return aura.rules.find((x) => x.id === id || x.title === id) || null;
    return null;
  }, [aura, kind, id]);

  if (!item) return <NotFound />;

  const k = String(kind || '').toLowerCase();

  // Normaliza conteúdo por tipo
  let title = 'Aura';
  let subtitle = '';
  let body = '';
  let metaLeft = '';
  let badge = null;

  if (k === 'category') {
    title = item.name;
    subtitle = item.tagline;
    body = item.description;
    badge = item.rare ? 'rara' : null;
  } else if (k === 'glossary') {
    title = item.term;
    body = item.text;
    subtitle = 'Glossário';
  } else if (k === 'milestone') {
    title = item.event;
    subtitle = 'Marco';
    metaLeft = String(item.year ?? '');
    body = item.text;
  } else if (k === 'institution') {
    title = item.name;
    subtitle = 'Instituição';
    metaLeft = String(item.year ?? '');
    body = item.text;
  } else if (k === 'rule') {
    title = item.title;
    subtitle = 'Regra';
    body = item.text;
  }

  return (
    <div className="py-16 min-h-screen bg-dark-bg">
      <div className="max-w-5xl mx-auto px-4">
        <Link to="/aura" className="inline-block text-gray-400 hover:text-white mb-8 transition">
          ← Voltar para Aura
        </Link>

        <div className="bg-black/30 border border-white/10 rounded-3xl overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="min-w-0">
                <h1 className="text-4xl md:text-5xl font-black text-white mb-3 break-words">{title}</h1>
                <div className="flex items-center gap-3 flex-wrap">
                  {metaLeft ? (
                    <span className="text-sm font-bold px-3 py-1 rounded-full bg-white/10 text-gray-200">
                      {metaLeft}
                    </span>
                  ) : null}
                  {subtitle ? <span className="text-gray-400">{subtitle}</span> : null}
                  {badge ? (
                    <span className="text-xs font-bold px-2 py-1 rounded-full bg-white/10 text-gray-200">
                      {badge}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="shrink-0">
                <Link
                  to="/aura"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-gray-200 transition"
                >
                  Ver índice
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            <div className="mt-8 text-gray-300 leading-relaxed whitespace-pre-line">
              {body}
            </div>

            {k === 'category' ? (
              <div className="mt-10 rounded-2xl border border-white/10 bg-black/25 p-5">
                <div className="text-sm text-gray-400 mb-2">Dica</div>
                <div className="text-gray-300">
                  Quer ligar isso nos personagens? Adiciona um campo <span className="text-gray-200 font-semibold">auraType</span> nos personagens e pronto.
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
