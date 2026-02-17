import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useI18n } from '../i18n/I18nContext';

export default function VerifyEmailPage() {
  const { t } = useI18n();
  const { user, verifyEmail, requestEmailCode, refresh } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    // garante user atualizado (emailVerified pode ter mudado)
    refresh?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (user?.emailVerified) navigate(from);
  }, [user?.emailVerified]);

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    setMsg(null);
    setLoading(true);
    try {
      const res = await verifyEmail(code);
      if (res?.ok) {
        setMsg('E-mail confirmado.');
        // navegação acontece via effect quando user.emailVerified atualizar
      }
    } catch (e2) {
      setErr(e2?.data?.error || e2.message);
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    setErr(null);
    setMsg(null);
    setLoading(true);
    try {
      await requestEmailCode();
      setMsg('Código enviado para o seu e-mail.');
    } catch (e2) {
      setErr(e2?.data?.error || e2.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-10 page-enter">
      <div className="e-card p-6 md:p-8">
        <h1 className="text-2xl font-black text-gray-100 tracking-tight mb-2">Confirmar e-mail</h1>
        <p className="text-sm text-gray-400 mb-6">
          Enviamos um código de 6 dígitos para <span className="text-gray-200">{user?.email || 'seu e-mail'}</span>.
        </p>

        {msg && (
          <div className="mb-4 p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-200">
            {msg}
          </div>
        )}

        {err && (
          <div className="mb-4 p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-sm text-red-200">
            {t(`errors.${err}`, err)}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Código</label>
            <input
              inputMode="numeric"
              pattern="\\d{6}"
              maxLength={6}
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/25 text-gray-200 focus:outline-none focus:border-white/20 tracking-[0.3em] text-center"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={loading || code.length !== 6}
          >
            {loading ? t('ui.loading') : 'Confirmar'}
          </button>

          <button
            type="button"
            onClick={resend}
            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 transition disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={loading}
          >
            Reenviar código
          </button>

          <div className="text-xs text-gray-500 text-center pt-2">
            Se não chegou, olha a caixa de spam. Se ainda assim nada, reenviar resolve na maioria das vezes.
          </div>
        </form>
      </div>
    </div>
  );
}
