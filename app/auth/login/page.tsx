'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../../../hooks';

const schema = z.object({
  email: z.string().email('Email invalide').toLowerCase().trim(),
  password: z.string().min(1, 'Mot de passe requis'),
});
type Form = z.infer<typeof schema>;

export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const [showPwd, setShowPwd] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: Form) => {
    setServerError(null);
    const r = await login(data.email, data.password);
    if (!r.success && r.error) setServerError(r.error);
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--canvas)' }}>

      {/* ── Panneau gauche (resend : atmospheric dark panel) ── */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[42%] flex-col relative overflow-hidden noise"
        style={{ background: 'var(--canvas-soft)', borderRight: '1px solid var(--hairline)' }}>

        {/* Orbs de profondeur */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(11,78,162,0.22) 0%,transparent 70%)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(22,163,74,0.16) 0%,transparent 70%)' }} />

        <div className="relative z-10 flex flex-col justify-center flex-1 p-12 xl:p-16">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl tms-gradient flex items-center justify-center text-white font-bold shadow-xl"
              style={{ fontFamily: 'var(--font-display)' }}>TMS</div>
            <div>
              <div className="font-semibold" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)', fontSize: '15px' }}>TMS Connect</div>
              <div style={{ color: 'var(--ink-faint)', fontSize: '11px' }}>membre.tms.sn</div>
            </div>
          </div>

          {/* Titre éditorial (cursor : negative letter-spacing) */}
          <h1 className="mb-4" style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem,3vw,2.5rem)',
            fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1, color: 'var(--ink)'
          }}>
            Bon retour parmi nous
          </h1>
          <p className="mb-12 leading-relaxed" style={{ color: 'var(--ink-muted)', fontSize: '15px', maxWidth: '340px' }}>
            Accédez à votre espace membre, téléchargez votre carte et gérez votre adhésion.
          </p>

          {/* Feature list (voltagent : hairline rows) */}
          <div className="space-y-3">
            {[
              { emoji: '🪪', text: 'Carte membre PDF officielle' },
              { emoji: '📊', text: 'Historique des paiements' },
              { emoji: '🔍', text: 'Vérification QR Code' },
              { emoji: '🤖', text: 'Assistant IA en français' },
              { emoji: '🔄', text: 'Renouvellement en 1 clic' },
            ].map(f => (
              <div key={f.text} className="flex items-center gap-3 py-2.5 border-b"
                style={{ borderColor: 'var(--hairline)' }}>
                <span style={{ fontSize: '18px', width: '24px', textAlign: 'center' }}>{f.emoji}</span>
                <span style={{ color: 'var(--ink-body)', fontSize: '14px' }}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer panneau */}
        <div className="relative z-10 p-8 xl:p-12 border-t" style={{ borderColor: 'var(--hairline)' }}>
          <p style={{ color: 'var(--ink-faint)', fontSize: '11px' }}>
            © 2026 Touba Mbacké Santé · Au cœur du service communautaire
          </p>
        </div>
      </div>

      {/* ── Panneau droit (formulaire) ── */}
      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
        <div className="w-full max-w-[420px]">

          {/* Logo mobile */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl tms-gradient flex items-center justify-center text-white font-bold text-sm shadow-lg"
              style={{ fontFamily: 'var(--font-display)' }}>TMS</div>
            <div>
              <div className="font-semibold" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)', fontSize: '14px' }}>TMS Connect</div>
              <div style={{ color: 'var(--ink-faint)', fontSize: '11px' }}>Touba Mbacké Santé</div>
            </div>
          </div>

          {/* Card formulaire (cursor : minimal shadow, strong border) */}
          <div className="rounded-2xl p-8 xl:p-10" style={{
            background: 'var(--light-card)',
            border: '1px solid var(--light-border)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.12)'
          }}>
            <div className="mb-8">
              <h2 className="mb-1.5" style={{
                fontFamily: 'var(--font-display)', fontSize: '1.75rem',
                fontWeight: 700, letterSpacing: '-0.025em', color: 'var(--light-text)'
              }}>Connexion</h2>
              <p style={{ color: 'var(--light-muted)', fontSize: '14px' }}>
                Accédez à votre espace membre
              </p>
            </div>

            {serverError && (
              <div className="mb-6 p-4 rounded-xl flex items-start gap-3"
                style={{ background: '#FEF2F2', border: '1px solid #FECACA' }}
                role="alert">
                <span style={{ color: '#EF4444', flexShrink: 0 }}>⚠</span>
                <span style={{ color: '#991B1B', fontSize: '14px' }}>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div>
                <label htmlFor="email" className="form-label">Adresse email</label>
                <input
                  {...register('email')} id="email" type="email"
                  placeholder="votre@email.com"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  autoComplete="email" aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <p className="form-error" id="email-error">{errors.email.message}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="password" className="form-label mb-0">Mot de passe</label>
                  <button type="button" className="text-xs font-medium transition-colors"
                    style={{ color: 'var(--tms-blue)' }}
                    onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
                    onMouseLeave={e => (e.currentTarget.style.textDecoration = 'none')}>
                    Oublié ?
                  </button>
                </div>
                <div className="relative">
                  <input
                    {...register('password')} id="password"
                    type={showPwd ? 'text' : 'password'}
                    placeholder="••••••••"
                    className={`form-input pr-12 ${errors.password ? 'error' : ''}`}
                    autoComplete="current-password"
                    aria-describedby={errors.password ? 'pwd-error' : undefined}
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: '#94A3B8' }}
                    aria-label={showPwd ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}>
                    {showPwd
                      ? <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" /></svg>
                      : <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                    }
                  </button>
                </div>
                {errors.password && <p className="form-error" id="pwd-error">{errors.password.message}</p>}
              </div>

              <button type="submit" disabled={isLoading} className="btn-primary w-full py-3.5 text-[15px] mt-1">
                {isLoading
                  ? <><svg className="animate-spin" width="18" height="18" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeOpacity="0.25" /><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Connexion...</>
                  : 'Se connecter'
                }
              </button>
            </form>

            <div className="mt-6 pt-6 text-center text-sm" style={{ borderTop: '1px solid var(--light-border)', color: 'var(--light-muted)' }}>
              Pas encore membre ?{' '}
              <Link href="/auth/register" className="font-semibold transition-colors" style={{ color: 'var(--tms-blue)' }}>
                Créer un compte
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
