import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import sisaData from '../data/sisa';

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg">
      <div className="text-center px-4">
        <h1 className="text-3xl font-bold text-white mb-4">Item da S.I.S.A. não encontrado</h1>
        <Link to="/sisa" className="text-gray-400 hover:text-white underline">
          Voltar para S.I.S.A.
        </Link>
      </div>
    </div>
  );
}

export default function SisaDetailPage() {
  const { kind, id } = useParams();

  const sisa = useMemo(() => sisaData, []);

  const k = String(kind || '').toLowerCase();

  const resolved = useMemo(() => {
    if (!id) return null;
    if (k === 'department') return sisa.departments.find((x) => x.id === id) || null;
    if (k === 'statute') {
      if (id === 'completo') {
        return {
          id: 'completo',
          title: sisa.statute.title,
          text:
            `${sisa.statute.preamble}\n\n` +
            sisa.statute.sections
              .map((sec) => `${sec.title}\n\n${sec.text}`)
              .join('\n\n'),
          _type: 'statute-full',
        };
      }
      return sisa.statute.sections.find((x) => x.id === id) || null;
    }
    return null;
  }, [id, k, sisa]);

  if (!resolved) return <NotFound />;

  let title = sisa.title;
  let subtitle = '';
  let body = '';
  let badge = null;

  if (k === 'department') {
    title = resolved.name;
    subtitle = 'Departamento';
    body = resolved.text;
    badge = 'S.I.S.A.';
  }

  if (k === 'statute') {
    title = resolved.title || resolved.name || sisa.statute.title;
    subtitle = 'Estatuto';
    body = resolved.text || '';
    badge = 'S.I.S.A.';
  }

  return (
    <div className="py-16 min-h-screen bg-dark-bg">
      <div className="max-w-5xl mx-auto px-4">
        <Link to="/sisa" className="inline-block text-gray-400 hover:text-white mb-8 transition">
          ← Voltar para S.I.S.A.
        </Link>

        <div className="bg-black/30 border border-white/10 rounded-3xl overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="min-w-0">
                <h1 className="text-4xl md:text-5xl font-black text-white mb-3 break-words">{title}</h1>
                <div className="flex items-center gap-3 flex-wrap">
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
                  to="/sisa"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-gray-200 transition"
                >
                  Ver índice
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            <div className="mt-8 text-gray-300 leading-relaxed whitespace-pre-line">{body}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
