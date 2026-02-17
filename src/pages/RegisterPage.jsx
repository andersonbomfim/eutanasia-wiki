import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { useAuth } from '../auth/AuthContext';
import PasswordStrength from '../components/Auth/PasswordStrength';

export default function RegisterPage() {
const { t } = useI18n();
const { register } = useAuth();
const navigate = useNavigate();
const location = useLocation();
const from = location.state?.from || '/';

const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [age, setAge] = useState('');
const [pw, setPw] = useState('');
const [pw2, setPw2] = useState('');
const [accept18, setAccept18] = useState(false);
const [showPw, setShowPw] = useState(false);
const [loading, setLoading] = useState(false);
const [err, setErr] = useState(null);

const ageNum = useMemo(() => Number(age), [age]);
const ageOk = Number.isFinite(ageNum) && ageNum >= 18;

const submit = async (e) => {
  e.preventDefault();
  setErr(null);
  setLoading(true);
  try {
    await register({
      name,
      email,
      age: ageNum,
      password: pw,
      confirmPassword: pw2,
      accept18
    });
    // após cadastrar, direciona para confirmação de e-mail
    navigate('/verify-email', { state: { from } });
  } catch (e2) {
    setErr(e2?.data?.error || e2.message);
  } finally {
    setLoading(false);
  }
};

return (
  <div className="max-w-lg mx-auto px-4 py-10 page-enter">
    <div className="e-card p-6 md:p-8">
      <h1 className="text-2xl font-black text-gray-100 tracking-tight mb-2">{t('auth.registerTitle')}</h1>
      <p className="text-sm text-gray-400 mb-6">{t('auth.registerSubtitle')}</p>

      {err && (
        <div className="mb-4 p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-sm text-red-200">
          {t(`errors.${err}`, err)}
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-xs text-gray-400 mb-1">{t('auth.name')}</label>
          <input className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/25 text-gray-200 focus:outline-none focus:border-white/20"
            value={name} onChange={(e)=>setName(e.target.value)} required minLength={2} />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-1">{t('auth.email')}</label>
          <input type="email" className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/25 text-gray-200 focus:outline-none focus:border-white/20"
            value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">{t('auth.age')}</label>
            <input type="number" min="0" className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/25 text-gray-200 focus:outline-none focus:border-white/20"
              value={age} onChange={(e)=>setAge(e.target.value)} required />
            {!ageOk && age && (
              <div className="text-xs text-red-300 mt-1">{t('auth.ageGate')}</div>
            )}
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 text-xs text-gray-300 select-none">
              <input type="checkbox" checked={accept18} onChange={(e)=>setAccept18(e.target.checked)} />
              {t('auth.accept18')}
            </label>
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1">{t('auth.password')}</label>
          <div className="relative">
            <input type={showPw ? 'text' : 'password'} className="w-full px-4 py-3 pr-12 rounded-xl border border-white/10 bg-black/25 text-gray-200 focus:outline-none focus:border-white/20"
              value={pw} onChange={(e)=>setPw(e.target.value)} required />
            <button type="button" onClick={()=>setShowPw(v=>!v)}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 rounded-lg text-xs text-gray-300 hover:bg-white/5">
              {showPw ? t('auth.hide') : t('auth.show')}
            </button>
          </div>
          <PasswordStrength value={pw} />
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1">{t('auth.confirmPassword')}</label>
          <input type="password" className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/25 text-gray-200 focus:outline-none focus:border-white/20"
            value={pw2} onChange={(e)=>setPw2(e.target.value)} required />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={loading || !ageOk || !accept18}
        >
          {loading ? t('ui.loading') : t('auth.registerBtn')}
        </button>

        <div className="text-sm text-gray-400 text-center pt-2">
          {t('auth.haveAccount')} <Link className="text-gray-200 hover:underline" to="/login">{t('auth.loginBtn')}</Link>
        </div>
      </form>
    </div>
  </div>
);

}
