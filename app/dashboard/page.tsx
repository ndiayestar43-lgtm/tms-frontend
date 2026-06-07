'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/store';
import { useMember } from '@/hooks';
import { Member } from '@/types';

const fmt = (d?:string) => d?new Date(d).toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'}):'—';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { fetchProfile, initiatePayment, loading } = useMember();
  const [member, setMember] = useState<Member|null>(null);
  const [fetched, setFetched] = useState(false);

  useEffect(()=>{
    fetchProfile().then(d=>{ if(d?.member) setMember(d.member); setFetched(true); });
  },[fetchProfile]);

  const status = member?.status||'pending';
  const isActive = status==='active';
  const firstName = user?.name?.split(' ')[0]||'Membre';
  const initials = user?.name?.split(' ').map((n:string)=>n[0]).slice(0,2).join('')||'SN';
  const daysLeft = member?.expiryDate ? Math.ceil((new Date(member.expiryDate).getTime()-Date.now())/86400000) : null;
  const h = new Date().getHours();
  const greet = h<12?'Bonjour':h<18?'Bon après-midi':'Bonsoir';

  return (
    <div className="max-w-5xl mx-auto space-y-7 animate-fade-up">

      {/* En-tête */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>
            {greet}, {firstName} 👋
          </h1>
          <p style={{ color:'var(--light-muted)',fontSize:'14px',marginTop:'4px' }}>Bienvenue sur votre espace TMS Connect</p>
        </div>
        {isActive && (
          <div className="badge-active text-sm px-4 py-2 flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"/>
            Adhésion active
          </div>
        )}
      </div>

      {/* Alertes contextuelles (ui-ux-pro-max : contextual banners) */}
      {status==='pending' && (
        <div className="rounded-2xl overflow-hidden" style={{ background:'linear-gradient(135deg,var(--tms-blue) 0%,var(--tms-blue-mid) 100%)' }}>
          <div className="p-6 flex items-start gap-5">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background:'rgba(255,255,255,0.18)' }}>💳</div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-white text-lg mb-1" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',letterSpacing:'-0.01em' }}>Finalisez votre adhésion</div>
              <p className="mb-4 leading-relaxed" style={{ color:'rgba(255,255,255,0.75)',fontSize:'14px' }}>
                Payez votre cotisation annuelle de <strong className="text-white">2 000 FCFA</strong> pour activer votre carte membre.
              </p>
              <button onClick={initiatePayment} disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all"
                style={{ background:'#fff',color:'var(--tms-blue)',fontFamily:'var(--font-sora),system-ui,sans-serif',boxShadow:'0 4px 16px rgba(0,0,0,0.2)' }}>
                Payer maintenant — 2 000 FCFA
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {status==='expired' && (
        <div className="rounded-2xl p-6 flex items-start gap-5" style={{ background:'#FEF2F2',border:'1px solid #FECACA' }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background:'#FEE2E2' }}>⏰</div>
          <div className="flex-1">
            <div className="font-bold text-lg mb-1" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',color:'#991B1B' }}>Adhésion expirée</div>
            <p className="mb-4 text-sm" style={{ color:'#DC2626' }}>Renouvelez votre cotisation pour réactiver votre carte membre.</p>
            <button onClick={initiatePayment} disabled={loading} className="btn-primary py-2.5 text-sm" style={{ background:'#DC2626',boxShadow:'0 4px 14px rgba(220,38,38,0.3)' }}>
              Renouveler — 2 000 FCFA
            </button>
          </div>
        </div>
      )}

      {isActive && daysLeft!==null && daysLeft<=30 && daysLeft>0 && (
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background:'#FFFBEB',border:'1px solid #FDE68A' }}>
          <span style={{ fontSize:'24px' }}>⚠️</span>
          <div className="flex-1">
            <span className="font-semibold" style={{ color:'#92400E',fontFamily:'var(--font-sora),system-ui,sans-serif' }}>Expire dans {daysLeft} jours — </span>
            <span style={{ color:'#B45309',fontSize:'14px' }}>Pensez à renouveler avant le {fmt(member?.expiryDate)}</span>
          </div>
          <button onClick={initiatePayment} className="btn-primary py-2 text-sm flex-shrink-0" style={{ background:'#D97706' }}>Renouveler</button>
        </div>
      )}

      {/* Grille principale */}
      <div className="grid lg:grid-cols-5 gap-6">

        {/* Carte visuelle (lg:col-span-3) */}
        <div className="lg:col-span-3 card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontWeight:700,color:'var(--light-text)',fontSize:'15px' }}>Ma carte membre</h2>
            <Link href="/dashboard/carte" style={{ color:'var(--tms-blue)',fontSize:'13px',fontWeight:500,display:'flex',alignItems:'center',gap:'4px' }}>
              Voir en détail →
            </Link>
          </div>

          {/* Carte TMS */}
          <div className="rounded-2xl p-6 text-white relative overflow-hidden member-card-gradient mb-5"
            style={{ minHeight:'160px', boxShadow:'0 12px 40px rgba(11,78,162,0.3)' }}>
            <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full" style={{ background:'rgba(255,255,255,0.05)' }}/>
            <div className="absolute -bottom-8 left-16 w-24 h-24 rounded-full" style={{ background:'rgba(255,255,255,0.04)' }}/>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div style={{ fontSize:'9px',letterSpacing:'0.14em',fontFamily:'var(--font-sora),system-ui,sans-serif',color:'rgba(255,255,255,0.4)' }}>TOUBA MBACKÉ SANTÉ</div>
                  <div style={{ fontSize:'8px',letterSpacing:'0.1em',color:'rgba(255,255,255,0.22)',marginTop:'2px' }}>CARTE MEMBRE OFFICIELLE</div>
                </div>
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold" style={{ background:'rgba(255,255,255,0.18)',fontFamily:'var(--font-sora),system-ui,sans-serif' }}>TMS</div>
              </div>
              <div className="h-px mb-5" style={{ background:'rgba(255,255,255,0.14)' }}/>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0" style={{ background:'rgba(255,255,255,0.18)',border:'2px solid rgba(255,255,255,0.28)' }}>{initials}</div>
                <div>
                  <div className="font-bold text-lg leading-tight" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',letterSpacing:'-0.01em' }}>{user?.name}</div>
                  <div style={{ color:'rgba(255,255,255,0.5)',fontSize:'11px',fontFamily:'monospace',marginTop:'3px' }}>{member?.memberNumber||'En attente de paiement'}</div>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    style={{ background: isActive?'rgba(34,197,94,0.25)':'rgba(239,68,68,0.25)', color: isActive?'#86efac':'#fca5a5' }}>
                    {isActive?'✓ ACTIF':'✗ INACTIF'}
                  </div>
                </div>
              </div>
              <div className="h-px mt-5 mb-3" style={{ background:'rgba(255,255,255,0.14)' }}/>
              <div className="flex justify-between" style={{ fontSize:'10px',color:'rgba(255,255,255,0.38)' }}>
                <span>Émise : {fmt(member?.issueDate)}</span>
                <span>Expire : {fmt(member?.expiryDate)}</span>
              </div>
            </div>
          </div>

          {/* Actions carte */}
          {!fetched ? (
            <div className="flex gap-3">
              <div className="skeleton h-10 flex-1 rounded-xl"/>
              <div className="skeleton h-10 flex-1 rounded-xl"/>
            </div>
          ) : isActive ? (
            <div className="flex gap-3">
              <Link href="/dashboard/carte" className="btn-primary flex-1 justify-center py-2.5 text-sm">
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                Télécharger PDF
              </Link>
              <Link href="/dashboard/carte" className="btn-outline flex-1 justify-center py-2.5 text-sm">QR Code</Link>
              <button onClick={initiatePayment} className="btn-outline flex-1 justify-center py-2.5 text-sm">
                <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 005.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 013.51 15"/></svg>
                Renouveler
              </button>
            </div>
          ) : (
            <button onClick={initiatePayment} disabled={loading} className="btn-primary w-full py-3 text-sm justify-center">
              Payer 2 000 FCFA pour activer ma carte
            </button>
          )}
        </div>

        {/* Colonne droite */}
        <div className="lg:col-span-2 flex flex-col gap-5">

          {/* Statut / Infos */}
          <div className="card p-5 flex-1">
            <h3 className="mb-4 text-sm font-bold" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--light-text)' }}>Mon adhésion</h3>
            {!fetched ? (
              <div className="space-y-3">
                {[1,2,3,4].map(i=><div key={i} className="skeleton h-6 rounded-lg"/>)}
              </div>
            ) : (
              <div className="space-y-0">
                {[
                  { label:'Numéro', val:member?.memberNumber||'—', mono:true },
                  { label:'Statut', val:isActive?'✓ Actif':status==='pending'?'⏳ En attente':'✗ Expiré', color:isActive?'#15803d':status==='pending'?'#D97706':'#DC2626' },
                  { label:'Émise le', val:fmt(member?.issueDate) },
                  { label:'Expire le', val:fmt(member?.expiryDate) },
                  { label:'Renouvellements', val:String(member?.renewalCount||0) },
                ].map(({ label, val, mono, color })=>(
                  <div key={label} className="flex justify-between items-center py-2.5" style={{ borderBottom:'1px solid var(--light-border)' }}>
                    <span style={{ fontSize:'12px',color:'var(--light-muted)',fontWeight:500 }}>{label}</span>
                    <span style={{ fontSize:'13px',fontWeight:600,color:color||'var(--light-text)',fontFamily:mono?'monospace':undefined,fontSize:mono?'11px':'13px' }}>{val}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Accès rapide */}
          <div className="card p-5">
            <h3 className="mb-3 text-sm font-bold" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--light-text)' }}>Accès rapide</h3>
            <div className="space-y-1.5">
              {[
                { emoji:'🪪', label:'Ma carte', href:'/dashboard/carte', accent:'#EFF6FF' },
                { emoji:'💳', label:'Mes paiements', href:'/dashboard/paiements', accent:'#F0FDF4' },
                { emoji:'🤖', label:'Assistant IA', href:'/dashboard/assistant', accent:'#F5F3FF' },
              ].map(a=>(
                <Link key={a.label} href={a.href} className="flex items-center gap-3 p-3 rounded-xl group transition-colors" style={{ color:'inherit','&:hover':{background:'var(--light-bg)'} }}
                  onMouseEnter={e=>(e.currentTarget.style.background='var(--light-bg)')}
                  onMouseLeave={e=>(e.currentTarget.style.background='transparent')}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0" style={{ background:a.accent }}>{a.emoji}</div>
                  <span style={{ fontSize:'13px',fontWeight:500,color:'var(--light-text)',flex:1 }}>{a.label}</span>
                  <span style={{ color:'#CBD5E1',fontSize:'12px' }}>→</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Info cotisation (cursor : editorial block) */}
          <div className="rounded-2xl p-5" style={{ background:'linear-gradient(135deg,#EFF6FF,#F0FDF4)',border:'1px solid #BFDBFE' }}>
            <div className="eyebrow-light mb-1">Cotisation annuelle</div>
            <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'2rem',fontWeight:700,letterSpacing:'-0.03em',color:'var(--light-text)' }}>
              2 000<span style={{ fontSize:'1rem',fontWeight:500,color:'var(--light-muted)',marginLeft:'6px' }}>FCFA</span>
            </div>
            <div style={{ color:'var(--light-muted)',fontSize:'12px',marginTop:'4px' }}>Wave · Orange Money · Visa · Mastercard</div>
          </div>
        </div>
      </div>
    </div>
  );
}
