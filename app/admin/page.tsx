'use client';
import { useEffect, useState } from 'react';
import { useAdmin } from '@/hooks';
import { AdminStats } from '@/types';

const MONTHS = ['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Aoû','Sep','Oct','Nov','Déc'];
const fmtAmt = (n:number) => n>=1_000_000?`${(n/1_000_000).toFixed(2)} M FCFA`:`${n.toLocaleString('fr-FR')} FCFA`;

export default function AdminDashboard() {
  const { fetchStats, loading } = useAdmin();
  const [stats, setStats] = useState<AdminStats|null>(null);
  useEffect(() => { fetchStats().then(setStats); }, [fetchStats]);

  const maxRev = Math.max(...(stats?.last6Months.map(m=>m.total)||[1]));

  const kpis = [
    { label:'Membres actifs', val:stats?.members.active, icon:'👥', glow:'rgba(11,78,162,0.12)', border:'rgba(11,78,162,0.2)', text:'#1d4ed8', sub:`+${stats?.members.newThisMonth||0} ce mois` },
    { label:'Expirés', val:stats?.members.expired, icon:'⏰', glow:'rgba(239,68,68,0.08)', border:'rgba(239,68,68,0.2)', text:'#dc2626', sub:'À relancer' },
    { label:'Revenus du mois', val:stats?fmtAmt(stats.revenue.monthly):null, icon:'💰', glow:'rgba(22,163,74,0.08)', border:'rgba(22,163,74,0.2)', text:'#16a34a', sub:`${stats?.revenue.monthlyCount||0} paiements` },
    { label:'Revenus annuels', val:stats?fmtAmt(stats.revenue.annual):null, icon:'📈', glow:'rgba(124,58,237,0.08)', border:'rgba(124,58,237,0.2)', text:'#7c3aed', sub:`${stats?.revenue.annualCount||0} transactions` },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-up">

      {/* En-tête (cursor : editorial, tight spacing) */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>
            Tableau de bord
          </h1>
          <p style={{ color:'var(--light-muted)',fontSize:'14px',marginTop:'4px' }}>Vue d'ensemble — Touba Mbacké Santé</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button className="btn-outline text-sm py-2 gap-2">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
            Export Excel
          </button>
        </div>
      </div>

      {/* KPIs (voltagent : dark-bordered cards, glow accent) */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(({ label, val, icon, glow, border, text, sub }) => (
          <div key={label} className="stat-card" style={{ borderColor:border, background:`rgba(255,255,255,1)` }}>
            <div className="flex items-center justify-between mb-3">
              <span className="eyebrow-light">{label}</span>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                style={{ background:glow, border:`1px solid ${border}` }} aria-hidden="true">{icon}</div>
            </div>
            {loading || !val ? (
              <div className="skeleton h-8 w-28 rounded-lg mb-1.5"/>
            ) : (
              <div className="font-bold text-2xl mb-1" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',letterSpacing:'-0.02em',color:'var(--light-text)' }}>{val}</div>
            )}
            <div style={{ fontSize:'12px',color:'var(--light-muted)' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Ligne secondaire */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label:'Total membres', v:stats?.members.total, c:'var(--light-text)' },
          { label:'En attente', v:stats?.members.pending, c:'#D97706' },
          { label:'Suspendus', v:stats?.members.suspended, c:'var(--light-muted)' },
          { label:'Nouveaux ce mois', v:stats?.members.newThisMonth, c:'#16A34A' },
        ].map(({ label, v, c }) => (
          <div key={label} className="rounded-xl px-4 py-3.5 flex items-center justify-between"
            style={{ background:'var(--light-card)',border:'1px solid var(--light-border)' }}>
            <span style={{ fontSize:'12px',color:'var(--light-muted)',fontWeight:500 }}>{label}</span>
            {loading ? <div className="skeleton h-6 w-10 rounded"/> : <span className="font-bold text-xl" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',letterSpacing:'-0.02em',color:c }}>{v??'—'}</span>}
          </div>
        ))}
      </div>

      {/* Graphiques */}
      <div className="grid lg:grid-cols-5 gap-5">
        {/* Revenus */}
        <div className="lg:col-span-3 card p-6">
          <h2 className="font-bold mb-5" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'15px',color:'var(--light-text)' }}>
            Revenus — 6 derniers mois
          </h2>
          {loading ? (
            <div className="space-y-3">{[80,60,95,50,75,40].map((w,i)=><div key={i} className="skeleton rounded-lg" style={{ height:'32px',width:`${w}%` }}/>)}</div>
          ) : stats?.last6Months.length ? (
            <div className="space-y-3">
              {stats.last6Months.slice(-6).map(m => {
                const pct = maxRev>0?(m.total/maxRev)*100:0;
                return (
                  <div key={`${m._id.year}-${m._id.month}`} className="flex items-center gap-3">
                    <div className="text-xs text-right flex-shrink-0" style={{ color:'var(--light-muted)',width:'28px' }}>{MONTHS[m._id.month-1]}</div>
                    <div className="flex-1 rounded-full overflow-hidden" style={{ background:'var(--light-bg)',height:'32px',border:'1px solid var(--light-border)' }}>
                      <div className="h-full rounded-full flex items-center px-3 transition-all duration-700"
                        style={{ width:`${Math.max(pct,8)}%`, background:'linear-gradient(90deg,var(--tms-blue),var(--tms-green))', transitionTimingFunction:'var(--ease-out)' }}>
                        <span style={{ color:'#fff',fontSize:'11px',fontWeight:600,whiteSpace:'nowrap' }}>{m.total.toLocaleString('fr-FR')} F</span>
                      </div>
                    </div>
                    <div style={{ fontSize:'11px',color:'var(--light-muted)',width:'44px',textAlign:'right',flexShrink:0 }}>{m.count} pmt</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12" style={{ color:'var(--light-muted)' }}>
              <span style={{ fontSize:'36px',marginBottom:'12px' }}>📊</span>
              <p style={{ fontSize:'14px' }}>Aucune donnée disponible</p>
            </div>
          )}
        </div>

        {/* Répartition membres */}
        <div className="lg:col-span-2 card p-6">
          <h2 className="font-bold mb-5" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'15px',color:'var(--light-text)' }}>
            Répartition
          </h2>
          {loading ? (
            <div className="space-y-4">{[1,2,3,4].map(i=><div key={i}><div className="skeleton h-4 rounded mb-2"/><div className="skeleton h-2.5 rounded-full"/></div>)}</div>
          ) : stats ? (
            <div className="space-y-4">
              {[
                { label:'Actifs',val:stats.members.active,t:stats.members.total,c:'var(--tms-green)' },
                { label:'Expirés',val:stats.members.expired,t:stats.members.total,c:'#EF4444' },
                { label:'En attente',val:stats.members.pending,t:stats.members.total,c:'#F59E0B' },
                { label:'Suspendus',val:stats.members.suspended,t:stats.members.total,c:'#94A3B8' },
              ].map(({ label,val,t,c }) => {
                const pct = t>0?Math.round((val/t)*100):0;
                return (
                  <div key={label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span style={{ fontSize:'13px',color:'var(--light-text)',fontWeight:500 }}>{label}</span>
                      <span style={{ fontSize:'13px',fontWeight:700,color:'var(--light-text)' }}>
                        {val} <span style={{ color:'var(--light-muted)',fontWeight:400,fontSize:'11px' }}>({pct}%)</span>
                      </span>
                    </div>
                    <div className="rounded-full overflow-hidden" style={{ height:'8px',background:'var(--light-bg)',border:'1px solid var(--light-border)' }}>
                      <div className="h-full rounded-full transition-all duration-700" style={{ width:`${pct}%`,background:c,transitionTimingFunction:'var(--ease-out)' }}/>
                    </div>
                  </div>
                );
              })}
              <div className="pt-4 mt-2 flex items-center justify-between" style={{ borderTop:'1px solid var(--light-border)' }}>
                <span style={{ fontSize:'13px',color:'var(--light-muted)' }}>Total membres</span>
                <span style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)' }}>{stats.members.total}</span>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
