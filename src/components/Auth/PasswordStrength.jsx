import React, { useMemo } from 'react';
import { useI18n } from '../../i18n/I18nContext';

function scorePassword(pw) {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Za-z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  if (pw.length >= 12) score += 1;
  return Math.min(score, 4);
}

export default function PasswordStrength({ value }) {
  const { t } = useI18n();
  const score = useMemo(() => scorePassword(value), [value]);

  const label = score <= 1 ? t('pw.weak')
    : score === 2 ? t('pw.ok')
    : score === 3 ? t('pw.good')
    : t('pw.strong');

  const pct = (score / 4) * 100;

  const barClass =
    score <= 1 ? 'bg-red-500/80'
      : score === 2 ? 'bg-yellow-500/80'
      : score === 3 ? 'bg-lime-400/80'
      : 'bg-emerald-400/80';

  const checks = [
    { ok: (value || '').length >= 8, label: t('pw.ruleLen') },
    { ok: /[A-Za-z]/.test(value || ''), label: t('pw.ruleLetter') },
    { ok: /\d/.test(value || ''), label: t('pw.ruleNumber') },
    { ok: /[^A-Za-z0-9]/.test(value || ''), label: t('pw.ruleSymbol') },
  ];

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-1">
        <div className="text-xs text-gray-400">{t('pw.strength')}</div>
        <div className="text-xs text-gray-300">{label}</div>
      </div>
      <div className="h-2 rounded-full bg-black/30 border border-white/10 overflow-hidden">
        <div
          className={`h-full ${barClass} transition-all duration-300 ease-snappy`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1">
        {checks.map((c) => (
          <div key={c.label} className={`text-xs ${c.ok ? 'text-emerald-300' : 'text-gray-500'}`}>
            {c.ok ? '✓ ' : '• '}{c.label}
          </div>
        ))}
      </div>
    </div>
  );
}
