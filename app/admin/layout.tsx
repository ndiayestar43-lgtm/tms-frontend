'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore, useUIStore } from '@/store';
import { useAuth } from '@/hooks';

const NAV = [
  { href:'/admin',icon:'⊞',label:'Tableau de bord' },
  { href:'/admin/membres',icon:'👥',label:'Membres' },
  { href:'/admin/paiements',icon:'💳',label:'Paiements' },
  { href:'/admin/cartes',icon:'🪪',label:'Cartes' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuthStore();
  const { sidebarOpen, toggleSidebar, setSidebarOpen } = useUIStore();
  const { logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(()=>{ setMounted(true); },[]);
  useEffect(()=>{
    if(!isAuthenticated) router.push('/auth/login');
    else if(user?.role==='member') router.push('/dashboard');
  },[isAuthenticated,user,router]);

  if(!mounted||!isAuthenticated||!user) return null;
  const initials = user.name.split(' ').map((n:string)=>n[0]).slice(0,2).join('');

  return (
    <div className="flex h-screen overflow-hidden" style={{ background:'var(--light-bg)' }}>
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" style={{ background:'rgba(0,0,0,0.55)',backdropFilter:'blur(4px)' }}
          onClick={()=>setSidebarOpen(false)} aria-hidden="true"/>
      )}

      {/* Sidebar admin */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-60 flex flex-col transform transition-transform duration-300`}
        style={{ background:'var(--canvas)', borderRight:'1px solid var(--hairline)', transform:sidebarOpen?'translateX(0)':undefined }}
        aria-label="Navigation administration">

        <div className="flex items-center justify-between px-5 pt-6 pb-5" style={{ borderBottom:'1px solid var(--hairline)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl tms-gradient flex items-center justify-center text-white font-bold text-xs shadow-lg"
              style={{ fontFamily:'var(--font-sora),system-ui,sans-serif' }} aria-hidden="true">TMS</div>
            <div>
              <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--ink)',fontSize:'14px',fontWeight:600 }}>Administration</div>
              <div style={{ color:'var(--ink-faint)',fontSize:'10px' }}>TMS Connect</div>
            </div>
          </div>
          <button onClick={()=>setSidebarOpen(false)} className="lg:hidden p-1 rounded-lg" style={{ color:'var(--ink-faint)' }} aria-label="Fermer">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Badge admin */}
        <div className="px-4 py-4" style={{ borderBottom:'1px solid var(--hairline)' }}>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl" style={{ background:'rgba(255,255,255,0.04)' }}>
            <div className="w-9 h-9 rounded-full tms-gradient flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{initials}</div>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--ink)' }}>{user.name}</div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span style={{ color:'#fbbf24',fontSize:'11px' }}>🛡</span>
                <span style={{ color:'#fbbf24',fontSize:'11px',fontWeight:600 }}>{user.role==='super_admin'?'Super Admin':'Admin'}</span>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <div className="eyebrow px-3 mb-3">Gestion</div>
          {NAV.map(({ href, icon, label })=>{
            const active = pathname===href;
            return (
              <Link key={href} href={href} onClick={()=>setSidebarOpen(false)}
                className={`sidebar-nav-item ${active?'active':''}`}
                aria-current={active?'page':undefined}>
                <span className="w-5 text-center" style={{ fontSize:'16px' }} aria-hidden="true">{icon}</span>
                <span className="flex-1" style={{ fontSize:'13px' }}>{label}</span>
                {active && <span style={{ color:'rgba(255,255,255,0.4)',fontSize:'12px' }} aria-hidden="true">›</span>}
              </Link>
            );
          })}
          <div className="pt-4 mt-2" style={{ borderTop:'1px solid var(--hairline)' }}>
            <Link href="/dashboard" className="sidebar-nav-item" style={{ color:'var(--ink-faint)',fontSize:'12px' }}>
              <span aria-hidden="true">↩</span><span>Espace membre</span>
            </Link>
          </div>
        </nav>

        <div className="p-3" style={{ borderTop:'1px solid var(--hairline)' }}>
          <button onClick={logout} className="sidebar-nav-item w-full" style={{ color:'rgba(239,68,68,0.65)' }}
            onMouseEnter={e=>{ e.currentTarget.style.background='rgba(239,68,68,0.08)'; e.currentTarget.style.color='rgba(239,68,68,0.9)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background=''; e.currentTarget.style.color='rgba(239,68,68,0.65)'; }}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
            <span style={{ fontSize:'13px' }}>Déconnexion</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="flex items-center justify-between px-5 h-14 flex-shrink-0"
          style={{ background:'var(--light-card)',borderBottom:'1px solid var(--light-border)',boxShadow:'0 1px 0 rgba(0,0,0,0.04)' }}>
          <div className="flex items-center gap-3">
            <button onClick={toggleSidebar} className="p-1.5 rounded-lg lg:hidden" style={{ color:'var(--light-muted)' }} aria-label="Menu">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
            <nav className="hidden sm:flex items-center gap-1.5 text-sm" aria-label="Fil d'Ariane">
              <span style={{ color:'#fbbf24',fontSize:'15px' }} aria-hidden="true">🛡</span>
              <span style={{ color:'var(--light-muted)' }}>Admin</span>
              <span style={{ color:'#CBD5E1' }}>›</span>
              <span style={{ color:'var(--light-text)',fontWeight:600 }}>{NAV.find(n=>n.href===pathname)?.label||'Tableau de bord'}</span>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-xl" style={{ color:'var(--light-muted)' }} aria-label="Notifications">
              <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
            </button>
            <div className="w-8 h-8 rounded-full tms-gradient flex items-center justify-center text-white text-xs font-bold" aria-hidden="true">{initials}</div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-5 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
