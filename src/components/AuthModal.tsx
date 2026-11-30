import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';

export const AuthModal: React.FC = () => {
  const { language, isAuthOpen, closeAuth, signIn } = useApp();
  const tr = translations[language].auth;

  const [mode, setMode] = useState<'signup' | 'signin'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isAuthOpen) {
      setDone(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuth();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAuthOpen, closeAuth]);

  if (!isAuthOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const derivedName =
      mode === 'signup' && name.trim()
        ? name.trim()
        : email.split('@')[0] || 'Gost';
    signIn({ name: derivedName, email: email.trim() });
    setDone(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'signup' ? tr.titleSignUp : tr.titleSignIn}
      onClick={closeAuth}
    >
      <div
        className="card-luxury relative w-full max-w-md rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAuth}
          aria-label={translations[language].common.close}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#bdbdbd] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {done ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="mb-2 font-serif text-2xl font-bold text-white">
              {tr.welcomeTitle}
            </h2>
            <p className="mb-6 text-sm text-[#a3a3a3]">{tr.welcomeBody}</p>
            <button
              type="button"
              onClick={closeAuth}
              className="btn-crimson rounded-full px-8 py-3 text-sm font-semibold text-white"
            >
              {tr.continueBtn}
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-8">
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                {mode === 'signup' ? tr.titleSignUp : tr.titleSignIn}
              </h2>
              <p className="mt-1.5 text-sm text-[#9e9e9e]">{tr.subtitle}</p>
            </div>

            <div className="mb-5 grid grid-cols-2 rounded-full border border-white/10 bg-[#151515] p-1">
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`rounded-full py-2 text-xs font-semibold transition-all ${
                  mode === 'signup'
                    ? 'bg-[#e51923] text-white'
                    : 'text-[#a3a3a3] hover:text-white'
                }`}
              >
                {tr.tabSignUp}
              </button>
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`rounded-full py-2 text-xs font-semibold transition-all ${
                  mode === 'signin'
                    ? 'bg-[#e51923] text-white'
                    : 'text-[#a3a3a3] hover:text-white'
                }`}
              >
                {tr.tabSignIn}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#bdbdbd]">
                    {tr.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={tr.namePlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#bdbdbd]">
                  {tr.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tr.emailPlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#bdbdbd]">
                  {tr.passwordLabel}
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={tr.passwordPlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                />
              </div>

              <button
                type="submit"
                className="btn-crimson mt-2 w-full rounded-full py-3.5 text-sm font-semibold text-white"
              >
                {mode === 'signup' ? tr.submitSignUp : tr.submitSignIn}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
