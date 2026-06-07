'use client';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store';
import { useMember } from '@/hooks';
import { Member } from '@/types';

const fmt = (d?:string) => d?new Date(d).toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'}):'—';

export default function CartePage() {
  const { user } = useAuthStore();
  const { fetchCard, downloadCard, initiatePayment, loading } = useMember();
  const [member, setMember] = useState<Member|null>(null);
  const [copied, setCopied] = useState(false);
  const [fetched, setFetched] = useState(false);

  useEffect(()=>{ fetchCard().then(d=>{ if(d?.member) setMember(d.member); setFetched(true); }); },[fetchCard]);

  const appUrl = process.env.NEXT_PUBLIC_APP_URL||'https://membre.tms.sn';
  const verifyUrl = `${appUrl}/verify/${member?.memberNumber}`;
  const isActive = member?.status==='active';
  const initials = user?.name?.split(' ').map((n:string)=>n[0]).slice(0,2).join('')||'SN';

  const copy = async () => {
    await navigator.clipboard.writeText(verifyUrl);
    setCopied(true); setTimeout(()=>setCopied(false),2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
      <div>
        <h1 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>Ma carte membre</h1>
        <p style={{ color:'var(--light-muted)',fontSize:'14px',marginTop:'4px' }}>Téléchargez votre carte ou partagez le QR Code</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Carte + actions */}
        <div className="lg:col-span-3 card p-6">
          {/* Carte TMS */}
          {!fetched ? (
            <div className="skeleton rounded-2xl mb-5" style={{ height:'188px' }}/>
          ) : (
            <div className="rounded-2xl p-7 text-white relative overflow-hidden member-card-gradient mb-5"
              style={{ boxShadow:'0 16px 48px rgba(11,78,162,0.32)' }}>
              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full" style={{ background:'rgba(255,255,255,0.05)' }}/>
              <div className="absolute -bottom-10 left-16 w-28 h-28 rounded-full" style={{ background:'rgba(255,255,255,0.04)' }}/>
              <div className="relative">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div style={{ fontSize:'9px',letterSpacing:'0.15em',fontFamily:'var(--font-sora),system-ui,sans-serif',color:'rgba(255,255,255,0.4)' }}>TOUBA MBACKÉ SANTÉ</div>
                    <div style={{ fontSize:'8px',letterSpacing:'0.1em',color:'rgba(255,255,255,0.22)',marginTop:'2px' }}>CARTE MEMBRE OFFICIELLE</div>
                  </div>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold" style={{ background:'rgba(255,255,255,0.18)',fontFamily:'var(--font-sora),system-ui,sans-serif' }}>TMS</div>
                </div>
                <div className="h-px mb-5" style={{ background:'rgba(255,255,255,0.14)' }}/>
                <div className="flex items-center gap-4">
                  {user?.photo
                    ? <img src={user.photo} alt={user.name} className="w-16 h-16 rounded-full object-cover border-2 border-white/30"/>
                    : <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0" style={{ background:'rgba(255,255,255,0.18)',border:'2px solid rgba(255,255,255,0.28)',fontFamily:'var(--font-sora),system-ui,sans-serif' }}>{initials}</div>
                  }
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xl leading-tight" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',letterSpacing:'-0.01em' }}>{user?.name}</div>
                    <div style={{ color:'rgba(255,255,255,0.5)',fontSize:'11px',fontFamily:'monospace',marginTop:'3px' }}>{member?.memberNumber||'—'}</div>
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"
                      style={{ background:isActive?'rgba(34,197,94,0.25)':'rgba(239,68,68,0.25)',color:isActive?'#86efac':'#fca5a5' }}>
                      {isActive?'✓ ACTIF':'✗ INACTIF'}
                    </div>
                  </div>
                  {/* QR Code */}
                  <div className="w-16 h-16 bg-white rounded-xl p-1.5 flex-shrink-0">
                    {member?.qrCodeUrl
                      ? <img src={member.qrCodeUrl} alt="QR Code" className="w-full h-full"/>
                      : <div className="w-full h-full rounded-lg flex items-center justify-center text-2xl" style={{ background:'#f8fafc' }}>◻</div>
                    }
                  </div>
                </div>
                <div className="h-px mt-5 mb-3" style={{ background:'rgba(255,255,255,0.14)' }}/>
                <div className="flex justify-between" style={{ fontSize:'10px',color:'rgba(255,255,255,0.38)' }}>
                  <span>Émise : {fmt(member?.issueDate)}</span>
                  <span>Expire : {fmt(member?.expiryDate)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Boutons action */}
          {!fetched ? (
            <div className="flex gap-3">{[1,2,3].map(i=><div key={i} className="skeleton h-10 flex-1 rounded-xl"/>)}</div>
          ) : isActive ? (
            <div className="flex gap-3">
              <button onClick={downloadCard} disabled={loading} className="btn-primary flex-1 justify-center py-2.5 text-sm">
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                PDF
              </button>
              {member?.qrCodeUrl && (
                <a href={member.qrCodeUrl} download={`qr_${member.memberNumber}.png`} className="btn-outline flex-1 justify-center py-2.5 text-sm">
                  QR Code
                </a>
              )}
              <button onClick={initiatePayment} disabled={loading} className="btn-outline flex-1 justify-center py-2.5 text-sm">
                <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 005.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 013.51 15"/></svg>
                Renouveler
              </button>
            </div>
          ) : (
            <button onClick={initiatePayment} disabled={loading} className="btn-primary w-full py-3 justify-center">
              Payer 2 000 FCFA pour activer ma carte
            </button>
          )}
        </div>

        {/* Colonne droite */}
        <div className="lg:col-span-2 space-y-5">
          {/* Informations */}
          <div className="card p-5">
            <h2 className="font-bold mb-4 text-sm" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--light-text)' }}>Détails de la carte</h2>
            {!fetched ? (
              <div className="space-y-3">{[1,2,3,4,5].map(i=><div key={i} className="skeleton h-5 rounded-lg"/>)}</div>
            ) : (
              <div>
                {[
                  { label:'Titulaire', val:user?.name },
                  { label:'Email', val:user?.email },
                  { label:'Téléphone', val:user?.phone },
                  { label:'N° membre', val:member?.memberNumber, mono:true },
                  { label:'Émise le', val:fmt(member?.issueDate) },
                  { label:'Expire le', val:fmt(member?.expiryDate) },
                  { label:'Renouvellements', val:String(member?.renewalCount||0) },
                ].map(({ label, val, mono })=>(
                  <div key={label} className="flex justify-between items-center py-2.5" style={{ borderBottom:'1px solid var(--light-border)' }}>
                    <span style={{ fontSize:'12px',color:'var(--light-muted)',fontWeight:500 }}>{label}</span>
                    <span style={{ fontSize:mono?'11px':'13px',fontWeight:600,color:'var(--light-text)',fontFamily:mono?'monospace':undefined,maxWidth:'55%',textAlign:'right',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>
                      {val||'—'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Vérification publique */}
          <div className="card p-5">
            <h2 className="font-bold mb-2 text-sm flex items-center gap-2" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--light-text)' }}>
              <span aria-hidden="true">🛡</span> Vérification publique
            </h2>
            <p style={{ color:'var(--light-muted)',fontSize:'12px',marginBottom:'12px',lineHeight:1.6 }}>
              Partagez ce lien pour prouver l'authenticité de votre adhésion.
            </p>
            <div className="rounded-xl p-3 mb-3" style={{ background:'var(--light-bg)',border:'1px solid var(--light-border)' }}>
              <div style={{ fontSize:'10px',color:'var(--light-muted)',fontWeight:500,marginBottom:'4px' }}>URL de vérification</div>
              <div style={{ fontSize:'11px',fontFamily:'monospace',color:'var(--tms-blue)',wordBreak:'break-all',lineHeight:1.5 }}>{verifyUrl}</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={copy} className="btn-outline text-xs py-2 justify-center gap-1.5">
                {copied
                  ? <><svg width="12" height="12" fill="none" stroke="#22c55e" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg><span style={{ color:'#16a34a' }}>Copié !</span></>
                  : <>📋 Copier</>
                }
              </button>
              <a href={verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs py-2 justify-center">
                🔗 Ouvrir
              </a>
            </div>

            {/* QR Code grande version */}
            {member?.qrCodeUrl && (
              <div className="mt-4 pt-4 text-center" style={{ borderTop:'1px solid var(--light-border)' }}>
                <div style={{ fontSize:'11px',color:'var(--light-muted)',marginBottom:'8px' }}>QR Code de votre carte</div>
                <div className="inline-block rounded-2xl p-3" style={{ background:'white',border:'1px solid var(--light-border)' }}>
                  <img src={member.qrCodeUrl} alt="QR Code carte membre" className="w-28 h-28"/>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
