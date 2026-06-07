'use client';
import { useEffect, useState } from 'react';
import { useMember } from '@/hooks';
import { Payment, Pagination } from '@/types';

const METHOD: Record<string,string> = { wave:'Wave Sénégal',orange_money:'Orange Money',free_money:'Free Money',expresso:'Expresso',visa:'Visa',mastercard:'Mastercard' };
const STATUS_CFG: Record<string,{label:string;badge:string;dot:string}> = {
  completed:{ label:'Payé', badge:'badge-active', dot:'#22c55e' },
  pending:  { label:'En attente', badge:'badge-pending', dot:'#f59e0b' },
  failed:   { label:'Échoué', badge:'badge-expired', dot:'#ef4444' },
  refunded: { label:'Remboursé', badge:'badge-suspended', dot:'#94a3b8' },
};
const fmt = (d?:string) => d?new Date(d).toLocaleDateString('fr-FR',{day:'2-digit',month:'short',year:'numeric'}):'—';

export default function PaiementsPage() {
  const { fetchPayments, initiatePayment, loading } = useMember();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [pagination, setPagination] = useState<Pagination|null>(null);
  const [page, setPage] = useState(1);
  const [fetched, setFetched] = useState(false);

  useEffect(()=>{
    fetchPayments(page).then(d=>{
      if(d?.data?.payments){ setPayments(d.data.payments); if(d.pagination) setPagination(d.pagination); }
      setFetched(true);
    });
  },[fetchPayments,page]);

  const totalPaid = payments.filter(p=>p.status==='completed').reduce((s,p)=>s+p.amount,0);

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>Mes paiements</h1>
          <p style={{ color:'var(--light-muted)',fontSize:'14px',marginTop:'4px' }}>Historique de vos cotisations</p>
        </div>
        <button onClick={initiatePayment} disabled={loading} className="btn-primary text-sm">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
          Payer 2 000 FCFA
        </button>
      </div>

      {/* Résumé */}
      <div className="grid sm:grid-cols-3 gap-4">
        {!fetched ? (
          [1,2,3].map(i=><div key={i} className="stat-card"><div className="skeleton h-6 rounded mb-2"/><div className="skeleton h-8 w-28 rounded"/></div>)
        ) : [
          { label:'Total payé', val:`${totalPaid.toLocaleString('fr-FR')} FCFA`, sub:`${payments.filter(p=>p.status==='completed').length} transaction(s)` },
          { label:'Cotisation annuelle', val:'2 000 FCFA', sub:'Valide 12 mois' },
          { label:'Total transactions', val:String(pagination?.total||payments.length), sub:'Depuis votre inscription' },
        ].map(({ label, val, sub })=>(
          <div key={label} className="stat-card">
            <div style={{ fontSize:'12px',color:'var(--light-muted)',fontWeight:500,marginBottom:'6px' }}>{label}</div>
            <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.35rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>{val}</div>
            <div style={{ fontSize:'11px',color:'var(--light-muted)',marginTop:'3px' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4" style={{ borderBottom:'1px solid var(--light-border)' }}>
          <h2 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontWeight:700,fontSize:'15px',color:'var(--light-text)' }}>Historique des transactions</h2>
        </div>

        {!fetched ? (
          <div className="p-6 space-y-3">{[1,2,3].map(i=><div key={i} className="skeleton h-14 rounded-xl"/>)}</div>
        ) : payments.length===0 ? (
          <div className="p-16 flex flex-col items-center gap-3">
            <span style={{ fontSize:'48px' }} aria-hidden="true">💳</span>
            <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontWeight:600,color:'var(--light-text)' }}>Aucun paiement</div>
            <p style={{ color:'var(--light-muted)',fontSize:'14px',textAlign:'center',maxWidth:'280px' }}>Effectuez votre première cotisation pour commencer</p>
            <button onClick={initiatePayment} className="btn-primary mt-2 text-sm">Payer maintenant</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="tms-table" aria-label="Historique des paiements">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Référence</th>
                  <th scope="col">Méthode</th>
                  <th scope="col">Montant</th>
                  <th scope="col">Statut</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(p=>{
                  const cfg = STATUS_CFG[p.status]||STATUS_CFG.pending;
                  return (
                    <tr key={p._id}>
                      <td style={{ color:'var(--light-muted)',fontSize:'12px' }}>{fmt(p.paidAt||p.createdAt)}</td>
                      <td>
                        <span style={{ fontFamily:'monospace',fontSize:'11px',color:'var(--light-muted)' }}>
                          {p.paydunyaTransactionId?.slice(0,12)||p._id.slice(-8).toUpperCase()}
                        </span>
                      </td>
                      <td style={{ fontSize:'13px' }}>{METHOD[p.method||'']||p.method||'—'}</td>
                      <td>
                        <span style={{ fontWeight:700,color:'var(--light-text)',fontFamily:'var(--font-sora),system-ui,sans-serif' }}>
                          {p.amount.toLocaleString('fr-FR')} FCFA
                        </span>
                      </td>
                      <td><span className={cfg.badge}><span style={{ width:'6px',height:'6px',borderRadius:'50%',background:cfg.dot,display:'inline-block' }}/>{cfg.label}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages>1 && (
          <div className="px-5 py-3.5 flex items-center justify-between" style={{ borderTop:'1px solid var(--light-border)' }}>
            <span style={{ fontSize:'12px',color:'var(--light-muted)' }}>
              Page {pagination.page} / {pagination.totalPages} · {pagination.total} transaction(s)
            </span>
            <div className="flex gap-1.5">
              <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="btn-outline text-xs py-1.5 px-3 disabled:opacity-40">← Préc.</button>
              <button onClick={()=>setPage(p=>Math.min(pagination.totalPages,p+1))} disabled={page===pagination.totalPages} className="btn-outline text-xs py-1.5 px-3 disabled:opacity-40">Suiv. →</button>
            </div>
          </div>
        )}
      </div>

      {/* Prochaine échéance */}
      <div className="rounded-2xl p-5 flex items-center justify-between gap-4" style={{ background:'linear-gradient(135deg,#EFF6FF,#F0FDF4)',border:'1px solid #BFDBFE' }}>
        <div>
          <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontWeight:700,fontSize:'14px',color:'var(--light-text)',marginBottom:'4px' }}>Prochaine cotisation</div>
          <div style={{ color:'var(--light-muted)',fontSize:'13px' }}>2 000 FCFA · Wave, Orange Money, Free Money, Visa...</div>
        </div>
        <button onClick={initiatePayment} disabled={loading} className="btn-primary text-sm flex-shrink-0">
          Payer maintenant →
        </button>
      </div>
    </div>
  );
}
