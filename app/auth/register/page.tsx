'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks';

const schema = z.object({
  name:     z.string().min(2,'Au moins 2 caractères').max(100).trim(),
  email:    z.string().email('Email invalide').toLowerCase().trim(),
  phone:    z.string().regex(/^(\+221)?[0-9]{9}$/,'Format : +221 77 XXX XX XX'),
  password: z.string().min(8,'8 caractères minimum').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,'1 maj · 1 min · 1 chiffre'),
  address:  z.string().max(255).trim().optional(),
  terms:    z.boolean().refine(v=>v,'Veuillez accepter les conditions'),
});
type Form = z.infer<typeof schema>;

const strengthConfig = [
  { color:'#EF4444', label:'Faible',  bg:'#FEE2E2' },
  { color:'#F59E0B', label:'Moyen',   bg:'#FEF3C7' },
  { color:'#3B82F6', label:'Bien',    bg:'#DBEAFE' },
  { color:'#22C55E', label:'Fort',    bg:'#DCFCE7' },
];

export default function RegisterPage() {
  const { register: registerUser, isLoading } = useAuth();
  const [showPwd, setShowPwd] = useState(false);
  const [serverError, setServerError] = useState<string|null>(null);
  const { register, handleSubmit, watch, formState:{ errors } } = useForm<Form>({ resolver: zodResolver(schema) });

  const pwd = watch('password','');
  const checks = { len: pwd.length>=8, upper:/[A-Z]/.test(pwd), lower:/[a-z]/.test(pwd), digit:/\d/.test(pwd) };
  const strength = Object.values(checks).filter(Boolean).length - 1;
  const sc = strengthConfig[Math.max(0,strength)];

  const onSubmit = async (data: Form) => {
    setServerError(null);
    const { terms:_, ...payload } = data;
    const r = await registerUser(payload);
    if (!r.success && r.error) setServerError(r.error);
  };

  return (
    <div className="min-h-screen flex" style={{ background:'var(--canvas)' }}>

      {/* ── Panneau gauche (resend + cursor) ── */}
      <div className="hidden lg:flex lg:w-[42%] flex-col relative overflow-hidden noise"
        style={{ background:'var(--canvas-soft)', borderRight:'1px solid var(--hairline)' }}>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none"
          style={{ background:'radial-gradient(circle,rgba(11,78,162,0.22) 0%,transparent 70%)' }}/>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full pointer-events-none"
          style={{ background:'radial-gradient(circle,rgba(22,163,74,0.18) 0%,transparent 70%)' }}/>

        <div className="relative z-10 flex flex-col justify-center flex-1 p-12">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl tms-gradient flex items-center justify-center text-white font-bold shadow-xl" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif' }}>TMS</div>
            <div>
              <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif', color:'var(--ink)', fontSize:'15px', fontWeight:600 }}>TMS Connect</div>
              <div style={{ color:'var(--ink-faint)', fontSize:'11px' }}>membre.tms.sn</div>
            </div>
          </div>

          <h1 className="mb-4" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif', fontSize:'clamp(1.75rem,3vw,2.4rem)', fontWeight:700, letterSpacing:'-0.03em', lineHeight:1.1, color:'var(--ink)' }}>
            Rejoignez la communauté TMS
          </h1>
          <p className="mb-10" style={{ color:'var(--ink-muted)', fontSize:'15px', lineHeight:1.7, maxWidth:'320px' }}>
            Devenez membre officiel de Touba Mbacké Santé et recevez votre carte en quelques minutes.
          </p>

          {/* Carte prix (resend : glass panel) */}
          <div className="glass rounded-2xl p-6 mb-8">
            <div className="eyebrow mb-2">Cotisation annuelle</div>
            <div className="mb-1" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif', fontSize:'2.5rem', fontWeight:700, letterSpacing:'-0.04em', color:'var(--ink)' }}>
              2 000<span style={{ fontSize:'1.1rem', fontWeight:500, marginLeft:'6px', color:'var(--ink-muted)' }}>FCFA</span>
            </div>
            <div style={{ color:'var(--ink-faint)', fontSize:'12px' }}>Valide 12 mois · Renouvelable</div>
            <div className="mt-4 pt-4 grid grid-cols-2 gap-2" style={{ borderTop:'1px solid var(--hairline)' }}>
              {['Wave','Orange Money','Free Money','Visa'].map(m=>(
                <div key={m} className="flex items-center gap-1.5" style={{ color:'var(--ink-muted)', fontSize:'12px' }}>
                  <div className="w-1.5 h-1.5 rounded-full tms-gradient"/> {m}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {['Inscription gratuite','Carte PDF instantanée','QR Code de vérification','Assistant IA 24h/24'].map(f=>(
              <div key={f} className="flex items-center gap-2.5" style={{ color:'var(--ink-muted)', fontSize:'13px' }}>
                <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background:'rgba(22,163,74,0.2)' }}>
                  <span style={{ color:'#4ade80', fontSize:'9px' }}>✓</span>
                </div>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Formulaire ── */}
      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto py-12">
        <div className="w-full max-w-[440px]">

          {/* Logo mobile */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl tms-gradient flex items-center justify-center text-white font-bold text-sm shadow-lg" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif' }}>TMS</div>
            <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif', color:'var(--ink)', fontSize:'14px', fontWeight:600 }}>TMS Connect</div>
          </div>

          <div className="rounded-2xl p-8" style={{ background:'var(--light-card)', border:'1px solid var(--light-border)', boxShadow:'0 8px 40px rgba(0,0,0,0.12)' }}>
            <div className="mb-7">
              <h2 className="mb-1.5" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif', fontSize:'1.65rem', fontWeight:700, letterSpacing:'-0.025em', color:'var(--light-text)' }}>Créer un compte</h2>
              <p style={{ color:'var(--light-muted)', fontSize:'14px' }}>Remplissez le formulaire pour devenir membre</p>
            </div>

            {serverError && (
              <div className="mb-5 p-4 rounded-xl flex items-start gap-3" style={{ background:'#FEF2F2', border:'1px solid #FECACA' }} role="alert">
                <span style={{ color:'#EF4444', flexShrink:0 }}>⚠</span>
                <span style={{ color:'#991B1B', fontSize:'14px' }}>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              {/* Nom */}
              <div>
                <label htmlFor="name" className="form-label">Nom complet <span style={{ color:'#EF4444' }}>*</span></label>
                <input {...register('name')} id="name" type="text" placeholder="Prénom Nom" className={`form-input ${errors.name?'error':''}`} autoComplete="name"/>
                {errors.name && <p className="form-error">{errors.name.message}</p>}
              </div>

              {/* Email + Téléphone */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="email" className="form-label">Email <span style={{ color:'#EF4444' }}>*</span></label>
                  <input {...register('email')} id="email" type="email" placeholder="votre@email.com" className={`form-input ${errors.email?'error':''}`} autoComplete="email"/>
                  {errors.email && <p className="form-error" style={{ fontSize:'11px' }}>{errors.email.message}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="form-label">Téléphone <span style={{ color:'#EF4444' }}>*</span></label>
                  <input {...register('phone')} id="phone" type="tel" placeholder="+221 77…" className={`form-input ${errors.phone?'error':''}`} autoComplete="tel"/>
                  {errors.phone && <p className="form-error" style={{ fontSize:'11px' }}>{errors.phone.message}</p>}
                </div>
              </div>

              {/* Adresse */}
              <div>
                <label htmlFor="address" className="form-label">
                  Adresse <span style={{ color:'var(--light-muted)', fontWeight:400, fontSize:'12px' }}>(optionnel)</span>
                </label>
                <input {...register('address')} id="address" type="text" placeholder="Ville, Quartier, Sénégal" className="form-input" autoComplete="street-address"/>
              </div>

              {/* Mot de passe */}
              <div>
                <label htmlFor="password" className="form-label">Mot de passe <span style={{ color:'#EF4444' }}>*</span></label>
                <div className="relative">
                  <input {...register('password')} id="password" type={showPwd?'text':'password'} placeholder="••••••••" className={`form-input pr-12 ${errors.password?'error':''}`} autoComplete="new-password"/>
                  <button type="button" onClick={()=>setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2" style={{ color:'#94A3B8' }}
                    aria-label={showPwd?'Masquer':'Afficher'}>
                    {showPwd
                      ? <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"/></svg>
                      : <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    }
                  </button>
                </div>

                {/* Indicateurs de force (ui-ux-pro-max) */}
                {pwd.length > 0 && (
                  <div className="mt-2">
                    {/* Barres */}
                    <div className="flex gap-1 mb-2">
                      {[0,1,2,3].map(i=>(
                        <div key={i} className="h-1 flex-1 rounded-full transition-all duration-300"
                          style={{ background: i <= strength ? sc.color : '#E2E8F0', transitionTimingFunction:'var(--ease-out)' }}/>
                      ))}
                    </div>
                    {/* Checks inline */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      {[
                        { ok:checks.len,   label:'8 caractères' },
                        { ok:checks.upper, label:'Majuscule' },
                        { ok:checks.lower, label:'Minuscule' },
                        { ok:checks.digit, label:'Chiffre' },
                      ].map(({ ok, label })=>(
                        <span key={label} className="flex items-center gap-1 transition-colors duration-200" style={{ fontSize:'11px', color: ok?'#15803d':'#94A3B8' }}>
                          <span>{ok?'✓':'○'}</span>{label}
                        </span>
                      ))}
                      {pwd.length > 0 && (
                        <span className="ml-auto text-xs font-semibold" style={{ color: sc.color }}>{sc.label}</span>
                      )}
                    </div>
                  </div>
                )}
                {errors.password && <p className="form-error">{errors.password.message}</p>}
              </div>

              {/* CGU */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input {...register('terms')} type="checkbox" className="mt-0.5 w-4 h-4 rounded flex-shrink-0" style={{ accentColor:'var(--tms-blue)' }} aria-describedby="terms-error"/>
                  <span style={{ fontSize:'12px', color:'var(--light-muted)', lineHeight:1.6 }}>
                    J'accepte les{' '}
                    <a href="#" style={{ color:'var(--tms-blue)', textDecoration:'underline' }}>conditions d'utilisation</a>
                    {' '}et la{' '}
                    <a href="#" style={{ color:'var(--tms-blue)', textDecoration:'underline' }}>politique de confidentialité</a>
                    {' '}de Touba Mbacké Santé.
                  </span>
                </label>
                {errors.terms && <p className="form-error" id="terms-error">{errors.terms.message}</p>}
              </div>

              <button type="submit" disabled={isLoading} className="btn-primary w-full py-3.5 text-[15px] mt-1">
                {isLoading
                  ? <><svg className="animate-spin" width="18" height="18" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeOpacity="0.25"/><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Création...</>
                  : 'Créer mon compte'
                }
              </button>
            </form>

            <div className="mt-6 pt-5 text-center text-sm" style={{ borderTop:'1px solid var(--light-border)', color:'var(--light-muted)' }}>
              Déjà membre ?{' '}
              <Link href="/auth/login" className="font-semibold" style={{ color:'var(--tms-blue)' }}>Se connecter</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
