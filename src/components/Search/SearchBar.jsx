import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { families } from '../../data/families';
import { characters } from '../../data/characters';
import { books } from '../../data/books';
import { timeline } from '../../data/timeline';
import auraData from '../../data/aura';
import sisaData from '../../data/sisa';
import { useI18n } from '../../i18n/I18nContext';

function normalize(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function SearchBar({ onNavigate, className = '', fullWidth = false }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const index = useMemo(() => {
    const items = [];
    for (const f of families) {
      items.push({
        kind: 'families',
        title: f.name,
        meta: f.lema || '',
        path: `/families/${f.id}`,
        haystack: normalize(`${f.name} ${f.lema || ''} ${f.id}`),
      });
    }
    for (const c of characters) {
      items.push({
        kind: 'characters',
        title: c.name,
        meta: c.role || '',
        path: `/characters/${c.id}`,
        haystack: normalize(`${c.name} ${c.role || ''} ${c.id}`),
      });
    }
    for (const b of books) {
      items.push({
        kind: 'books',
        title: b.title,
        meta: String(b.year ?? ''),
        path: `/books/${b.id}`,
        haystack: normalize(`${b.title} ${b.year ?? ''} ${b.id}`),
      });
    }
    for (const e of timeline) {
      items.push({
        kind: 'timeline',
        title: e.event,
        meta: String(e.year ?? ''),
        path: `/timeline/${e.id}`,
        haystack: normalize(`${e.event} ${e.year ?? ''} ${e.id}`),
      });
    }

    // Aura (página única)
    items.push({
      kind: 'aura',
      title: auraData.title || 'Aura',
      meta: auraData.subtitle || '',
      path: '/aura',
      haystack: normalize(
        `${auraData.title || 'Aura'} ${auraData.subtitle || ''} aprimorados supremacia intensificação manipulação localização transformação versatilização meguele sisa`
      ),
    });

    // Aura (itens internos clicáveis)
    for (const r of auraData.rules || []) {
      if (!r?.id) continue;
      items.push({
        kind: 'aura',
        title: `Aura: ${r.title}`,
        meta: 'Regra',
        path: `/aura/rule/${r.id}`,
        haystack: normalize(`aura ${r.title} ${r.text || ''} regra`),
      });
    }
    for (const c of auraData.categories || []) {
      if (!c?.id) continue;
      items.push({
        kind: 'aura',
        title: `Aura: ${c.name}`,
        meta: 'Classificação',
        path: `/aura/category/${c.id}`,
        haystack: normalize(`aura ${c.name} ${c.tagline || ''} ${c.description || ''} classificacao`),
      });
    }
    for (const inst of auraData.institutions || []) {
      if (!inst?.id) continue;
      items.push({
        kind: 'aura',
        title: `Aura: ${inst.name}`,
        meta: `Instituição ${inst.year || ''}`.trim(),
        path: `/aura/institution/${inst.id}`,
        haystack: normalize(`aura ${inst.name} ${inst.text || ''} instituicao ${inst.year || ''}`),
      });
    }
    for (const m of auraData.milestones || []) {
      if (!m?.id) continue;
      items.push({
        kind: 'aura',
        title: `Aura: ${m.event}`,
        meta: `Marco ${m.year || ''}`.trim(),
        path: `/aura/milestone/${m.id}`,
        haystack: normalize(`aura ${m.event} ${m.text || ''} marco ${m.year || ''}`),
      });
    }
    for (const g of auraData.glossary || []) {
      if (!g?.id) continue;
      items.push({
        kind: 'aura',
        title: `Aura: ${g.term}`,
        meta: 'Glossário',
        path: `/aura/glossary/${g.id}`,
        haystack: normalize(`aura ${g.term} ${g.text || ''} glossario`),
      });
    }

    // S.I.S.A. (página)
    items.push({
      kind: 'sisa',
      title: sisaData.title || 'S.I.S.A.',
      meta: sisaData.subtitle || '',
      path: '/sisa',
      haystack: normalize(
        `${sisaData.title || 'S.I.S.A.'} ${sisaData.subtitle || ''} estatuto departamentos tribunal investigacao operacoes sigilo aura`
      ),
    });

    // S.I.S.A. (departamentos)
    for (const d of sisaData.departments || []) {
      if (!d?.id) continue;
      items.push({
        kind: 'sisa',
        title: `S.I.S.A.: ${d.name}`,
        meta: 'Departamento',
        path: `/sisa/department/${d.id}`,
        haystack: normalize(`sisa ${d.name} ${d.text || ''} departamento`),
      });
    }

    // Estatuto (seções)
    items.push({
      kind: 'sisa',
      title: 'Estatuto: Texto completo',
      meta: 'Estatuto',
      path: '/sisa/statute/completo',
      haystack: normalize(`estatuto completo sisa sanctus aura sigilo iniciacao conclave zerneck`),
    });
    for (const sec of sisaData.statute?.sections || []) {
      if (!sec?.id) continue;
      items.push({
        kind: 'sisa',
        title: `Estatuto: ${sec.title}`,
        meta: 'Estatuto',
        path: `/sisa/statute/${sec.id}`,
        haystack: normalize(`estatuto ${sec.title} ${sec.text || ''} sisa sanctus`),
      });
    }
    return items;
  }, []);

  const results = useMemo(() => {
    const needle = normalize(q).trim();
    if (!needle) return [];
    const out = index.filter((it) => it.haystack.includes(needle));
    // prioriza matches no começo do título
    out.sort((a, b) => {
      const a0 = normalize(a.title).startsWith(needle) ? -1 : 0;
      const b0 = normalize(b.title).startsWith(needle) ? -1 : 0;
      if (a0 !== b0) return a0 - b0;
      return a.title.localeCompare(b.title);
    });
    return out.slice(0, 10);
  }, [q, index]);

  useEffect(() => {
    const onDown = (e) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  useEffect(() => {
    if (!open) setActive(0);
  }, [open, q]);

  const go = (path) => {
    navigate(path);
    setOpen(false);
    setQ('');
    if (onNavigate) onNavigate();
  };

  const labelFor = (kind) => {
    if (kind === 'families') return t('search.families');
    if (kind === 'characters') return t('search.characters');
    if (kind === 'books') return t('search.books');
    if (kind === 'aura') return t('search.aura', 'Aura');
    if (kind === 'sisa') return t('search.sisa', 'S.I.S.A.');
    return t('search.timeline');
  };

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              return;
            }
            if (!results.length) return;
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((v) => Math.min(v + 1, results.length - 1));
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((v) => Math.max(v - 1, 0));
            }
            if (e.key === 'Enter') {
              e.preventDefault();
              const item = results[active];
              if (item) go(item.path);
            }
          }}
          placeholder={t('ui.searchPlaceholder')}
          className={`${
            fullWidth ? 'w-full' : 'w-[340px] max-w-[60vw]'
          } pl-10 pr-3 py-2 rounded-lg border border-white/10 bg-black/25 text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-white/20`}
        />
      </div>

      {open && q.trim() && (
        <div
          className={`absolute left-0 mt-2 ${
            fullWidth ? 'w-full' : 'w-[420px] max-w-[85vw]'
          } rounded-xl border border-white/10 bg-[#070A0F] shadow-[0_22px_70px_rgba(0,0,0,0.7)] overflow-hidden z-[70]`}
        >
          {results.length === 0 ? (
            <div className="px-4 py-4 text-sm text-gray-400">{t('search.noResults')}</div>
          ) : (
            <div className="max-h-[360px] overflow-auto">
              {results.map((it, idx) => (
                <button
                  key={`${it.kind}:${it.path}`}
                  type="button"
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => go(it.path)}
                  className={`w-full text-left px-4 py-3 transition ${
                    idx === active ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-sm text-gray-100 truncate">{it.title}</div>
                      {it.meta ? (
                        <div className="text-xs text-gray-500 truncate mt-0.5">{it.meta}</div>
                      ) : null}
                    </div>
                    <div className="text-[11px] uppercase tracking-wider text-gray-500 shrink-0">
                      {labelFor(it.kind)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
