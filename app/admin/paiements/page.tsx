'use client';
import { useEffect, useState } from 'react';
import { useAdmin } from '@/hooks';
import { Payment } from '@/types';

const METHOD: Record<string,string> = { wave:'Wave',orange_money:'Orange Money',free_money:'Free Money',expresso:'Expresso',visa:'Visa',mastercard:'Mastercard' };
const STATUS_CFG: Record<string,{label:string;badge:string;dot:string}> = {
  completed:{ label:'Validé',    badge:'badge-active',    dot:'#22c55e' },
  pending:  { label:'En attente',badge:'badge-pending',   dot:'#f59e0b' },
  failed:   { label:'Échoué',    badge:'badge-expired',   dot:'#ef4444' },
  refunded: { label:'Remboursé', badge:'badge-suspended', dot:'#94a3b8' },
};
const fmt = (d?:string) => d?new Date(d).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric'}):'—';
const FILTERS = ['','completed','pending','failed'];
const FILTER_LABELS = ['Tous','Validés','En attente','Échoués'];

export default function AdminPaiementsPage() {
  const { fetchPayments, loading } = useAdmin();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState('');
  const [fetched, setFetched] = useState(false);

  useEffect(()=>{
    fetchPayments({ page, status:status||undefined }).then(d=>{
      if(d?.data?.payments){ setPayments(d.data.payments); setTotal(d.pagination?.total||0); setTotalPages(d.pagination?.totalPages||1); }
      setFetched(true);
    });
  },[fetchPayments,page,status]);

  const totalRev = payments.filter(p=>p.status==='completed').reduce((s,p)=>s+p.amount,0);

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>Paiements</h1>
          <p style={{ color:'var(--light-muted)',fontSize:'14px',marginTop:'4px' }}>{total} transaction(s) au total</p>
        </div>
        <button className="btn-outline text-sm py-2">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
          Exporter
        </button>
      </div>

      {/* KPIs */}
      <div className="grid sm:grid-cols-3 gap-4">
        {!fetched ? [1,2,3].map(i=><div key={i} className="stat-card"><div className="skeleton h-5 w-24 rounded mb-3"/><div className="skeleton h-8 w-36 rounded"/></div>) : [
          { label:'Total transactions', val:String(total), sub:'Depuis le début' },
          { label:'CA (page courante)', val:`${totalRev.toLocaleString('fr-FR')} FCFA`, sub:`${payments.filter(p=>p.status==='completed').length} validé(s)` },
          { label:'Cotisation unitaire', val:'2 000 FCFA', sub:'Par membre · 1 an' },
        ].map(({ label, val, sub })=>(
          <div key={label} className="stat-card">
            <div style={{ fontSize:'12px',color:'var(--light-muted)',fontWeight:500,marginBottom:'6px' }}>{label}</div>
            <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.35rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>{val}</div>
            <div style={{ fontSize:'11px',color:'var(--light-muted)',marginTop:'3px' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="card p-4 flex items-center gap-2 flex-wrap">
        <span style={{ fontSize:'12px',color:'var(--light-muted)',fontWeight:500,marginRight:'4px' }}>Filtrer :</span>
        {FILTERS.map((s,i)=>(
          <button key={s} onClick={()=>{ setStatus(s); setPage(1); }}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
            style={{ background:status===s?'var(--tms-blue)':'var(--light-bg)', color:status===s?'#fff':'var(--light-muted)', border:`1px solid ${status===s?'var(--tms-blue)':'var(--light-border)'}` }}>
            {FILTER_LABELS[i]}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {!fetched ? (
          <div className="p-6 space-y-3">{[1,2,3,4].map(i=><div key={i} className="skeleton h-14 rounded-xl"/>)}</div>
        ) : payments.length===0 ? (
          <div className="p-16 flex flex-col items-center gap-3">
            <span style={{ fontSize:'48px' }} aria-hidden="true">💳</span>
            <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontWeight:600,color:'var(--light-text)' }}>Aucune transaction</div>
            <p style={{ color:'var(--light-muted)',fontSize:'14px' }}>Modifiez vos filtres ou attendez les premiers paiements</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="tms-table" aria-label="Liste des paiements">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Membre</th>
                  <th scope="col">N° membre</th>
                  <th scope="col">Référence</th>
                  <th scope="col">Méthode</th>
                  <th scope="col">Montant</th>
                  <th scope="col">Statut</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(p=>{
                  const cfg = STATUS_CFG[p.status]||STATUS_CFG.pending;
                  const u = typeof p.user==='object'?p.user:null;
                  const m = typeof p.member==='object'?p.member:null;
                  return (
                    <tr key={p._id}>
                      <td style={{ fontSize:'12px',color:'var(--light-muted)' }}>{fmt(p.paidAt||p.createdAt)}</td>
                      <td>
                        <div style={{ fontWeight:600,fontSize:'13px',color:'var(--light-text)' }}>{u?.name||'—'}</div>
                        <div style={{ fontSize:'11px',color:'var(--light-muted)',marginTop:'1px' }}>{u?.email}</div>
                      </td>
                      <td><span style={{ fontFamily:'monospace',fontSize:'11px',color:'var(--light-muted)' }}>{(m as {memberNumber?:string})?.memberNumber||'—'}</span></td>
                      <td><span style={{ fontFamily:'monospace',fontSize:'11px',color:'var(--light-muted)' }}>{p.paydunyaTransactionId?.slice(0,12)||p._id.slice(-8).toUpperCase()}</span></td>
                      <td style={{ fontSize:'13px' }}>{METHOD[p.method||'']||'—'}</td>
                      <td><span style={{ fontWeight:700,fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--light-text)' }}>{p.amount.toLocaleString('fr-FR')} FCFA</span></td>
                      <td>
                        <span className={cfg.badge}>
                          <span style={{ width:'6px',height:'6px',borderRadius:'50%',background:cfg.dot,display:'inline-block' }}/>
                          {cfg.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {totalPages>1 && (
          <div className="px-5 py-3.5 flex items-center justify-between" style={{ borderTop:'1px solid var(--light-border)' }}>
            <span style={{ fontSize:'12px',color:'var(--light-muted)' }}>Page {page} / {totalPages}</span>
            <div className="flex gap-1.5">
              <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="btn-outline text-xs py-1.5 px-3 disabled:opacity-40">← Préc.</button>
              <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="btn-outline text-xs py-1.5 px-3 disabled:opacity-40">Suiv. →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
