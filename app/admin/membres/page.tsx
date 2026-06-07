'use client';
import { useEffect, useState, useCallback } from 'react';
import { useAdmin } from '@/hooks';
import { Member, User } from '@/types';

interface PM extends Omit<Member,'user'> { user: User; }

const STATUS_BADGE: Record<string,string> = { active:'badge-active',expired:'badge-expired',pending:'badge-pending',suspended:'badge-suspended' };
const STATUS_LABEL: Record<string,string> = { active:'Actif',expired:'Expiré',pending:'En attente',suspended:'Suspendu' };
const STATUS_OPTS = ['','active','expired','pending','suspended'];
const STATUS_NAMES = ['Tous','Actifs','Expirés','En attente','Suspendus'];
const fmt = (d?:string) => d?new Date(d).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric'}):'—';

export default function AdminMembresPage() {
  const { fetchMembers, suspendMember, reactivateMember, deleteMember, loading } = useAdmin();
  const [members, setMembers] = useState<PM[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [confirm, setConfirm] = useState<{type:string;id:string;name:string}|null>(null);

  const load = useCallback(() => {
    fetchMembers({ page, search:search||undefined, status:status||undefined }).then(d => {
      if(d?.data?.members) { setMembers(d.data.members); setTotal(d.pagination?.total||0); setTotalPages(d.pagination?.totalPages||1); }
    });
  }, [fetchMembers, page, search, status]);

  useEffect(() => { load(); }, [load]);

  const handleAction = async (type:string, id:string) => {
    if(type==='suspend') await suspendMember(id);
    else if(type==='reactivate') await reactivateMember(id);
    else if(type==='delete') await deleteMember(id);
    setConfirm(null); load();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>Membres</h1>
          <p style={{ color:'var(--light-muted)',fontSize:'14px',marginTop:'4px' }}>{total} membre(s) au total</p>
        </div>
        <button className="btn-primary text-sm">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
          Ajouter
        </button>
      </div>

      {/* Filtres */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color:'var(--light-muted)' }}>
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input type="search" placeholder="Rechercher par nom, email, téléphone..." value={search}
            onChange={e=>{ setSearch(e.target.value); setPage(1); }}
            className="form-input" style={{ paddingLeft:'40px' }} aria-label="Rechercher un membre"/>
        </div>
        {/* Filtres statut pills */}
        <div className="flex gap-1.5 flex-wrap">
          {STATUS_OPTS.map((s,i)=>(
            <button key={s} onClick={()=>{ setStatus(s); setPage(1); }}
              className="px-3 py-2 rounded-xl text-xs font-semibold transition-all"
              style={{ background: status===s?'var(--tms-blue)':'var(--light-bg)', color: status===s?'#fff':'var(--light-muted)', border:`1px solid ${status===s?'var(--tms-blue)':'var(--light-border)'}` }}>
              {STATUS_NAMES[i]}
            </button>
          ))}
        </div>
        <button className="btn-outline text-sm py-2 flex-shrink-0">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
          Export
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-8 flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-blue-200 border-t-blue-600 animate-spin"/>
            <span style={{ color:'var(--light-muted)',fontSize:'14px' }}>Chargement...</span>
          </div>
        ) : members.length===0 ? (
          <div className="p-16 flex flex-col items-center gap-3">
            <span style={{ fontSize:'48px' }}>🔍</span>
            <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontWeight:600,color:'var(--light-text)' }}>Aucun membre</div>
            <div style={{ color:'var(--light-muted)',fontSize:'14px' }}>Modifiez vos filtres ou ajoutez un membre</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="tms-table" aria-label="Liste des membres">
              <thead>
                <tr>
                  <th scope="col">Membre</th>
                  <th scope="col">N° membre</th>
                  <th scope="col">Téléphone</th>
                  <th scope="col">Inscription</th>
                  <th scope="col">Expiration</th>
                  <th scope="col">Statut</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map(m=>(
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
                    <td style={{ fontSize:'13px',color:'var(--light-muted)' }}>{m.user.phone}</td>
                    <td style={{ fontSize:'12px',color:'var(--light-muted)' }}>{fmt(m.createdAt)}</td>
                    <td style={{ fontSize:'12px',color:'var(--light-muted)' }}>{fmt(m.expiryDate)}</td>
                    <td><span className={STATUS_BADGE[m.status]||'badge-pending'}>{STATUS_LABEL[m.status]||m.status}</span></td>
                    <td>
                      <div className="flex items-center gap-1">
                        {(m.status==='active'||m.status==='expired') ? (
                          <button onClick={()=>setConfirm({type:'suspend',id:m._id,name:m.user.name})}
                            className="p-1.5 rounded-lg transition-colors" title="Suspendre"
                            style={{ color:'var(--light-muted)' }}
                            onMouseEnter={e=>{e.currentTarget.style.background='#FEF3C7';e.currentTarget.style.color='#D97706';}}
                            onMouseLeave={e=>{e.currentTarget.style.background='';e.currentTarget.style.color='var(--light-muted)';}}>
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M10 9v6m4-6v6M5 12a7 7 0 1014 0A7 7 0 005 12z"/></svg>
                          </button>
                        ) : (
                          <button onClick={()=>setConfirm({type:'reactivate',id:m._id,name:m.user.name})}
                            className="p-1.5 rounded-lg transition-colors" title="Réactiver"
                            style={{ color:'var(--light-muted)' }}
                            onMouseEnter={e=>{e.currentTarget.style.background='#DCFCE7';e.currentTarget.style.color='#16A34A';}}
                            onMouseLeave={e=>{e.currentTarget.style.background='';e.currentTarget.style.color='var(--light-muted)';}}>
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                          </button>
                        )}
                        <button onClick={()=>setConfirm({type:'delete',id:m._id,name:m.user.name})}
                          className="p-1.5 rounded-lg transition-colors" title="Supprimer"
                          style={{ color:'var(--light-muted)' }}
                          onMouseEnter={e=>{e.currentTarget.style.background='#FEE2E2';e.currentTarget.style.color='#DC2626';}}
                          onMouseLeave={e=>{e.currentTarget.style.background='';e.currentTarget.style.color='var(--light-muted)';}}>
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polyline points="3,6 5,6 21,6"/><path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages>1 && (
          <div className="px-5 py-3.5 flex items-center justify-between" style={{ borderTop:'1px solid var(--light-border)' }}>
            <span style={{ fontSize:'12px',color:'var(--light-muted)' }}>Page {page} / {totalPages} · {total} membre(s)</span>
            <div className="flex gap-1.5">
              <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="btn-outline text-xs py-1.5 px-3 disabled:opacity-40">← Préc.</button>
              <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="btn-outline text-xs py-1.5 px-3 disabled:opacity-40">Suiv. →</button>
            </div>
          </div>
        )}
      </div>

      {/* Modal confirmation (ui-ux-pro-max : always confirm destructive actions) */}
      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background:'rgba(0,0,0,0.6)',backdropFilter:'blur(6px)' }}
          role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="bg-white rounded-2xl p-7 max-w-sm w-full shadow-2xl animate-scale-in">
            <div className="text-3xl mb-4 text-center">{confirm.type==='delete'?'🗑️':confirm.type==='suspend'?'⏸️':'▶️'}</div>
            <h3 id="confirm-title" className="font-bold text-center mb-2" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--light-text)',fontSize:'17px' }}>
              {confirm.type==='delete'?'Supprimer ce membre':confirm.type==='suspend'?'Suspendre ce membre':'Réactiver ce membre'}
            </h3>
            <p className="text-center text-sm mb-6" style={{ color:'var(--light-muted)',lineHeight:1.6 }}>
              {confirm.type==='delete'
                ? `Toutes les données de ${confirm.name} seront supprimées définitivement.`
                : confirm.type==='suspend'
                ? `Le compte de ${confirm.name} sera suspendu.`
                : `Le compte de ${confirm.name} sera réactivé.`}
            </p>
            <div className="flex gap-3">
              <button onClick={()=>setConfirm(null)} className="btn-outline flex-1">Annuler</button>
              <button onClick={()=>handleAction(confirm.type,confirm.id)}
                className="flex-1 btn-primary"
                style={{ background:confirm.type==='delete'?'#DC2626':confirm.type==='suspend'?'#D97706':'var(--tms-green)', boxShadow:'none' }}>
                {confirm.type==='delete'?'Supprimer':confirm.type==='suspend'?'Suspendre':'Réactiver'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
