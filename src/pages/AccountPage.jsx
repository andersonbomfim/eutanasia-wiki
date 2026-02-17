import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { useAuth } from '../auth/AuthContext';

export default function AccountPage() {
const { t } = useI18n();
const { user, updateAccount, logout } = useAuth();
const navigate = useNavigate();

const [name, setName] = useState(user?.name || '');
const [avatar, setAvatar] = useState(null);
const [saving, setSaving] = useState(false);
const [msg, setMsg] = useState(null);
const [err, setErr] = useState(null);

const submit = async (e) => {
  e.preventDefault();
  setErr(null);
  setMsg(null);
  setSaving(true);
  try {
    await updateAccount({ name, avatarFile: avatar });
    setMsg(t('account.saved'));
    setAvatar(null);
  } catch (e2) {
    setErr(e2?.data?.error || e2.message);
  } finally {
    setSaving(false);
  }
};

const doLogout = async () => {
  await logout();
  navigate('/');
};

return (
  <div className="max-w-3xl mx-auto px-4 py-10 page-enter">
    <div className="e-card p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-100 tracking-tight mb-1">{t('account.title')}</h1>
          <p className="text-sm text-gray-400">{t('account.subtitle')}</p>
        </div>
        <button onClick={doLogout} className="px-4 py-2 rounded-xl border border-white/10 bg-black/25 text-gray-200 hover:bg-black/35 transition">
          {t('account.logout')}
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
        <div className="p-4 rounded-2xl border border-white/10 bg-black/25">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-black/40 border border-white/10 flex items-center justify-center">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-300 text-sm font-bold">{(user?.name || 'U').slice(0,1).toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-sm text-gray-100 font-semibold truncate">{user?.name}</div>
              <div className="text-xs text-gray-500 truncate">{user?.email}</div>
            </div>
          </div>

          <div className="mt-4 text-xs text-gray-500">{t('account.age')}: <span className="text-gray-300">{user?.age}</span></div>

          <div className="mt-4">
            <label className="block text-xs text-gray-400 mb-2">{t('account.avatar')}</label>
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e)=>setAvatar(e.target.files?.[0] || null)} />
            <div className="text-xs text-gray-500 mt-1">{t('account.avatarHint')}</div>
          </div>
        </div>

        <div>
          {err && (
            <div className="mb-4 p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-sm text-red-200">
              {t(`errors.${err}`, err)}
            </div>
          )}
          {msg && (
            <div className="mb-4 p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-200">
              {msg}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">{t('account.name')}</label>
              <input className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/25 text-gray-200 focus:outline-none focus:border-white/20"
                value={name} onChange={(e)=>setName(e.target.value)} required minLength={2} />
            </div>

            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={saving}
            >
              {saving ? t('ui.loading') : t('account.save')}
            </button>
          </form>

          <div className="mt-6 p-4 rounded-2xl border border-white/10 bg-black/20">
            <div className="text-sm text-gray-200 font-semibold mb-1">{t('account.noteTitle')}</div>
            <div className="text-sm text-gray-400">{t('account.note')}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

}
