'use client';
import { useEffect, useState } from 'react';
import { useAdmin } from '@/hooks';
import { Member, User } from '@/types';
import api from '@/lib/axios';

interface PM extends Omit<Member,'user'> { user: User; }

const fmt = (d?:string) => d?new Date(d).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric'}):'—';

export default function AdminCartesPage() {
  const { fetchMembers, regenerateCard, loading } = useAdmin();
  const [members, setMembers] = useState<PM[]>([]);
  const [regenerating, setRegenerating] = useState<string|null>(null);
  const [toast, setToast] = useState<{type:'ok'|'err';msg:string}|null>(null);
  const [fetched, setFetched] = useState(false);

  useEffect(()=>{
    fetchMembers({ status:'active', limit:50 }).then(d=>{
      if(d?.data?.members) setMembers(d.data.members);
      setFetched(true);
    });
  },[fetchMembers]);

  const showToast = (type:'ok'|'err', msg:string) => { setToast({type,msg}); setTimeout(()=>setToast(null),4000); };

  const handleRegen = async (memberId:string, name:string) => {
    setRegenerating(memberId);
    const r = await regenerateCard(memberId);
    setRegenerating(null);
    r.success ? showToast('ok',`Carte de ${name} régénérée ✓`) : showToast('err',r.error||'Erreur');
  };

  const handleDownload = async (memberId:string, memberNumber:string) => {
    try {
      const r = await api.get(`/card/admin/download/${memberId}`,{ responseType:'blob' });
      const url = window.URL.createObjectURL(new Blob([r.data]));
      const a = document.createElement('a'); a.href=url; a.download=`carte_tms_${memberNumber}.pdf`;
      document.body.appendChild(a); a.click(); a.remove(); window.URL.revokeObjectURL(url);
    } catch { showToast('err','Erreur lors du téléchargement'); }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5 animate-fade-up">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 animate-scale-in px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 max-w-xs"
          style={{ background:toast.type==='ok'?'#DCFCE7':'#FEE2E2', border:`1px solid ${toast.type==='ok'?'#BBF7D0':'#FECACA'}` }}
          role="alert">
          <span style={{ fontSize:'18px' }}>{toast.type==='ok'?'✅':'❌'}</span>
          <span style={{ fontSize:'13px',fontWeight:500,color:toast.type==='ok'?'#14532d':'#7f1d1d' }}>{toast.msg}</span>
        </div>
      )}

      <div>
        <h1 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>Cartes membres</h1>
        <p style={{ color:'var(--light-muted)',fontSize:'14px',marginTop:'4px' }}>Téléchargez ou régénérez les cartes des membres actifs</p>
      </div>

      {/* Stats rapides */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:'Membres actifs', val:String(members.length), icon:'👥' },
          { label:'Cartes générées', val:String(members.filter(m=>m.cardUrl).length), icon:'🪪' },
          { label:'En attente', val:String(members.filter(m=>!m.cardUrl).length), icon:'⏳' },
        ].map(({ label, val, icon })=>(
          <div key={label} className="stat-card flex items-center gap-4">
            <span style={{ fontSize:'28px' }} aria-hidden="true">{icon}</span>
            <div>
              <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>{val}</div>
              <div style={{ fontSize:'12px',color:'var(--light-muted)' }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {!fetched ? (
          <div className="p-6 space-y-3">{[1,2,3].map(i=><div key={i} className="skeleton h-14 rounded-xl"/>)}</div>
        ) : members.length===0 ? (
          <div className="p-16 flex flex-col items-center gap-3">
            <span style={{ fontSize:'48px' }} aria-hidden="true">🪪</span>
            <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontWeight:600,color:'var(--light-text)' }}>Aucun membre actif</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="tms-table" aria-label="Gestion des cartes membres">
              <thead>
                <tr>
                  <th scope="col">Membre</th>
                  <th scope="col">N° carte</th>
                  <th scope="col">Émise le</th>
                  <th scope="col">Expire le</th>
                  <th scope="col">Carte</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map(m=>{
                  const isExpired = m.expiryDate?new Date(m.expiryDate)<new Date():false;
                  const hasCard = !!m.cardUrl;
                  return (
                    <tr key={m._id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full tms-gradient flex items-center justify-center text-white text-xs font-bold flex-shrink-0" aria-hidden="true">
                            {m.user.name.split(' ').map(n=>n[0]).slice(0,2).join('')}
                          </div>
                          <div>
                            <div style={{ fontWeight:600,fontSize:'13px',color:'var(--light-text)' }}>{m.user.name}</div>
                            <div style={{ fontSize:'11px',color:'var(--light-muted)',marginTop:'1px' }}>{m.user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td><span style={{ fontFamily:'monospace',fontSize:'11px',color:'var(--light-muted)' }}>{m.memberNumber}</span></td>
                      <td style={{ fontSize:'12px',color:'var(--light-muted)' }}>{fmt(m.issueDate)}</td>
                      <td>
                        <span style={{ fontSize:'12px',color:isExpired?'#DC2626':'var(--light-muted)',fontWeight:isExpired?600:400 }}>
                          {fmt(m.expiryDate)}
                        </span>
                      </td>
                      <td>
                        {hasCard
                          ? <span className="badge-active"><span style={{ width:'6px',height:'6px',borderRadius:'50%',background:'#22c55e',display:'inline-block' }}/>Générée</span>
                          : <span className="badge-pending"><span style={{ width:'6px',height:'6px',borderRadius:'50%',background:'#f59e0b',display:'inline-block' }}/>Non générée</span>
                        }
                      </td>
                      <td>
                        <div className="flex items-center gap-1.5">
                          {hasCard && (
                            <button onClick={()=>handleDownload(m._id,m.memberNumber)}
                              className="p-1.5 rounded-lg transition-colors" title="Télécharger PDF"
                              style={{ color:'var(--light-muted)' }}
                              onMouseEnter={e=>{ e.currentTarget.style.background='#EFF6FF'; e.currentTarget.style.color='var(--tms-blue)'; }}
                              onMouseLeave={e=>{ e.currentTarget.style.background=''; e.currentTarget.style.color='var(--light-muted)'; }}
                              aria-label={`Télécharger la carte de ${m.user.name}`}>
                              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                            </button>
                          )}
                          <button onClick={()=>handleRegen(m._id,m.user.name)} disabled={regenerating===m._id}
                            className="p-1.5 rounded-lg transition-colors disabled:opacity-40" title="Régénérer"
                            style={{ color:'var(--light-muted)' }}
                            onMouseEnter={e=>{ e.currentTarget.style.background='#F0FDF4'; e.currentTarget.style.color='var(--tms-green)'; }}
                            onMouseLeave={e=>{ e.currentTarget.style.background=''; e.currentTarget.style.color='var(--light-muted)'; }}
                            aria-label={`Régénérer la carte de ${m.user.name}`}>
                            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"
                              className={regenerating===m._id?'animate-spin':''}>
                              <path d="M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 005.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 013.51 15"/>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
