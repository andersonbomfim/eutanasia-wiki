import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { useAuth } from '../auth/AuthContext';

export default function LoginPage() {
const { t } = useI18n();
const { login } = useAuth();
const navigate = useNavigate();
const location = useLocation();
const from = location.state?.from || '/';

const [email, setEmail] = useState('');
const [pw, setPw] = useState('');
const [loading, setLoading] = useState(false);
const [err, setErr] = useState(null);


const submit = async (e) => {
  e.preventDefault();
  setErr(null);
  setLoading(true);
  try {
    await login({ email, password: pw });
    navigate(from);
  } catch (e2) {
    setErr(e2?.data?.error || e2.message);
  } finally {
    setLoading(false);
  }
};

return (
  <div className="max-w-lg mx-auto px-4 py-10 page-enter">
    <div className="e-card p-6 md:p-8">
      <h1 className="text-2xl font-black text-gray-100 tracking-tight mb-2">{t('auth.loginTitle')}</h1>
      <p className="text-sm text-gray-400 mb-6">{t('auth.loginSubtitle')}</p>

      {err && (
        <div className="mb-4 p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-sm text-red-200">
          {t(`errors.${err}`, err)}
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-xs text-gray-400 mb-1">{t('auth.email')}</label>
          <input type="email" className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/25 text-gray-200 focus:outline-none focus:border-white/20"
            value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-1">{t('auth.password')}</label>
          <input type="password" className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/25 text-gray-200 focus:outline-none focus:border-white/20"
            value={pw} onChange={(e)=>setPw(e.target.value)} required />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? t('ui.loading') : t('auth.loginBtn')}
        </button>

        <div className="flex items-center justify-between text-sm text-gray-400">
          <Link className="hover:underline" to="/forgot-password">{t('auth.forgot')}</Link>
          <Link className="hover:underline" to="/register">{t('auth.noAccount')}</Link>
        </div>
      </form>
    </div>
  </div>
);

}
