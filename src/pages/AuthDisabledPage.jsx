import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

export default function AuthDisabledPage() {
  const { t } = useI18n();
  return (
    <div className="max-w-2xl mx-auto px-4 py-10 page-enter">
      <div className="e-card p-6 md:p-8">
        <h1 className="text-2xl font-black text-gray-100 tracking-tight mb-2">
          {t('auth.disabledTitle', 'Em breve')}
        </h1>
        <p className="text-sm text-gray-400 mb-6">
          {t('auth.disabledBody', 'Cadastro e login estão desativados por enquanto.')}
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
        >
          {t('ui.backHome', 'Voltar ao início')}
        </Link>
      </div>
    </div>
  );
}
