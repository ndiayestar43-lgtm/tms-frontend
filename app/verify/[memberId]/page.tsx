import Link from 'next/link';

async function verify(memberId: string) {
  try {
    const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const res = await fetch(`${api}/member/verify/${memberId}`,{cache:'no-store'});
    const d = await res.json();
    return d.data||{valid:false};
  } catch { return {valid:false}; }
}

export default async function VerifyPage({ params }: { params: { memberId: string } }) {
  const data = await verify(params.memberId);
  const { valid, member } = data;
  const expired = member?.expiryDate?new Date(member.expiryDate)<new Date():false;
  const ok = valid && !expired;
  const fmt = (d?:string) => d?new Date(d).toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'}):'—';
  const now = new Date().toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'});

  return (
    <div className="min-h-screen flex items-center justify-center p-4 noise" style={{ background:'var(--canvas)' }}>
      {/* Orbs */}
      <div className="fixed top-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none" style={{ background:'radial-gradient(circle,rgba(11,78,162,0.22) 0%,transparent 70%)' }}/>
      <div className="fixed bottom-1/4 right-1/4 w-48 h-48 rounded-full pointer-events-none" style={{ background:'radial-gradient(circle,rgba(22,163,74,0.18) 0%,transparent 70%)' }}/>

      <div className="relative z-10 w-full max-w-sm animate-fade-up">
        {/* En-tête */}
        <div className="text-center mb-7">
          <div className="w-14 h-14 rounded-2xl tms-gradient flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-2xl"
            style={{ fontFamily:'var(--font-sora),system-ui,sans-serif' }} aria-hidden="true">TMS</div>
          <div className="glass-sm rounded-full px-4 py-1.5 inline-flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background:'#22c55e' }} aria-hidden="true"/>
            <span style={{ color:'var(--ink-muted)', fontSize:'11px' }}>Vérification officielle · membre.tms.sn</span>
          </div>
        </div>

        {/* Carte résultat */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
          {/* Bandeau statut */}
          <div className={`px-6 py-5 flex items-center gap-4 ${ok?'bg-green-50':'bg-red-50'}`}
            style={{ borderBottom:`1px solid ${ok?'#BBF7D0':'#FECACA'}` }}
            role="status" aria-live="polite">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 ${ok?'bg-green-100':'bg-red-100'}`}
              aria-hidden="true">{ok?'✅':'❌'}</div>
            <div>
              <div className="font-bold text-lg" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',letterSpacing:'-0.015em',color:ok?'#14532d':'#7f1d1d' }}>
                {ok?'Carte valide':!member?'Carte invalide':'Carte expirée'}
              </div>
              <div style={{ fontSize:'13px',color:ok?'#16a34a':'#dc2626',marginTop:'2px' }}>
                {ok?'Membre actif dans notre registre':!member?'Aucun membre avec cet identifiant':'Adhésion expirée'}
              </div>
            </div>
          </div>

          {member ? (
            <div className="p-6">
              {/* Identité */}
              <div className="flex items-center gap-4 pb-5 mb-5" style={{ borderBottom:'1px solid var(--light-border)' }}>
                <div className="w-16 h-16 rounded-full tms-gradient flex items-center justify-center text-white font-bold text-xl flex-shrink-0" aria-hidden="true">
                  {member.name.split(' ').map((n:string)=>n[0]).slice(0,2).join('')}
                </div>
                <div>
                  <div className="font-bold text-xl" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',letterSpacing:'-0.02em',color:'var(--light-text)' }}>{member.name}</div>
                  <div style={{ color:'var(--light-muted)',fontSize:'13px',marginTop:'2px' }}>Membre Touba Mbacké Santé</div>
                  <div className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${ok?'badge-active':'badge-expired'}`}>
                    {ok?'✓ Adhésion active':'✗ Adhésion non valide'}
                  </div>
                </div>
              </div>

              {/* Détails */}
              <div className="space-y-3">
                {[
                  { icon:'🔢', label:'Numéro de membre', val:member.memberNumber, mono:true },
                  { icon:'📅', label:'Date d\'émission', val:fmt(member.issueDate) },
                  { icon:'⏰', label:'Date d\'expiration', val:fmt(member.expiryDate), warn:expired },
                ].map(({ icon, label, val, mono, warn })=>(
                  <div key={label} className="flex items-center gap-3 p-3 rounded-xl" style={{ background:warn?'#FEF2F2':'var(--light-bg)' }}>
                    <span className="text-xl flex-shrink-0" aria-hidden="true">{icon}</span>
                    <div className="flex-1">
                      <div style={{ fontSize:'11px',color:'var(--light-muted)',fontWeight:500,marginBottom:'2px' }}>{label}</div>
                      <div style={{ fontSize:'14px',fontWeight:600,color:warn?'#DC2626':'var(--light-text)',fontFamily:mono?'monospace':undefined }}>{val}</div>
                    </div>
                    {warn && <span style={{ fontSize:'11px',color:'#DC2626',fontWeight:600,flexShrink:0 }}>Expirée</span>}
                  </div>
                ))}
              </div>

              {/* Verdict final */}
              <div className={`mt-5 py-3 rounded-xl text-center font-bold text-sm ${ok?'badge-active':'badge-expired'}`}
                style={{ width:'100%', justifyContent:'center', borderRadius:'12px', padding:'12px' }}>
                {ok?'✓ Adhésion active et valide':'✗ Adhésion non valide'}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="text-5xl mb-4" aria-hidden="true">🔍</div>
              <div className="font-bold mb-2" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--light-text)' }}>Identifiant introuvable</div>
              <p style={{ color:'var(--light-muted)',fontSize:'14px',lineHeight:1.6 }}>
                Aucun membre avec l'identifiant <code style={{ fontFamily:'monospace',fontSize:'12px' }}>{params.memberId}</code> dans notre registre.
              </p>
            </div>
          )}

          {/* Footer card */}
          <div className="px-6 py-4 text-center" style={{ background:'var(--light-bg)',borderTop:'1px solid var(--light-border)' }}>
            <time style={{ fontSize:'11px',color:'var(--light-muted)' }}>Vérifié le {now}</time>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link href="/" style={{ color:'var(--ink-faint)',fontSize:'12px',transition:'color var(--dur-fast)' }}
            onMouseEnter={e=>(e.currentTarget.style.color='var(--ink-muted)')}
            onMouseLeave={e=>(e.currentTarget.style.color='var(--ink-faint)')}>
            ← Retour à TMS Connect
          </Link>
        </div>
      </div>
    </div>
  );
}

export function generateMetadata({ params }: { params: { memberId: string } }) {
  return {
    title:`Vérification carte ${params.memberId} | TMS Connect`,
    description:'Vérifiez l\'authenticité d\'une carte membre Touba Mbacké Santé.',
  };
}
