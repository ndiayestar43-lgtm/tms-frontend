'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore, useUIStore } from '@/store';
import { useAuth } from '@/hooks';

const NAV = [
  { href:'/dashboard',icon:'⊞',label:'Tableau de bord' },
  { href:'/dashboard/carte',icon:'🪪',label:'Ma carte' },
  { href:'/dashboard/paiements',icon:'💳',label:'Paiements' },
  { href:'/dashboard/assistant',icon:'🤖',label:'Assistant IA' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, member } = useAuthStore();
  const { sidebarOpen, toggleSidebar, setSidebarOpen } = useUIStore();
  const { logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!isAuthenticated) router.push('/auth/login');
    else if (user?.role === 'admin' || user?.role === 'super_admin') router.push('/admin');
  }, [isAuthenticated, user, router]);

  if (!mounted || !isAuthenticated || !user) return null;

  const initials = user.name.split(' ').map((n:string) => n[0]).slice(0,2).join('');
  const statusDot: Record<string,string> = { active:'#22c55e', pending:'#f59e0b', expired:'#ef4444', suspended:'#94a3b8' };
  const statusLabel: Record<string,string> = { active:'Actif', pending:'En attente', expired:'Expiré', suspended:'Suspendu' };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background:'var(--light-bg)' }}>
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" style={{ background:'rgba(0,0,0,0.55)', backdropFilter:'blur(4px)' }}
          onClick={() => setSidebarOpen(false)} aria-hidden="true"/>
      )}

      {/* ── Sidebar (resend : near-black + hairlines) ── */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-60 flex flex-col transform transition-transform duration-300`}
        style={{ background:'var(--canvas)', borderRight:'1px solid var(--hairline)', transform: sidebarOpen ? 'translateX(0)' : undefined }}
        aria-label="Navigation principale">

        {/* Logo */}
        <div className="flex items-center justify-between px-5 pt-6 pb-5" style={{ borderBottom:'1px solid var(--hairline)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl tms-gradient flex items-center justify-center text-white font-bold text-xs shadow-lg"
              style={{ fontFamily:'var(--font-sora),system-ui,sans-serif' }} aria-hidden="true">TMS</div>
            <div>
              <div style={{ fontFamily:'var(--font-sora),system-ui,sans-serif', color:'var(--ink)', fontSize:'14px', fontWeight:600 }}>TMS Connect</div>
              <div style={{ color:'var(--ink-faint)', fontSize:'10px' }}>membre.tms.sn</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-lg" style={{ color:'var(--ink-faint)' }} aria-label="Fermer le menu">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Profil (cursor : hairline rows) */}
        <div className="px-4 py-4" style={{ borderBottom:'1px solid var(--hairline)' }}>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl" style={{ background:'rgba(255,255,255,0.04)' }}>
            <div className="w-9 h-9 rounded-full tms-gradient flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{initials}</div>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium" style={{ fontFamily:'var(--font-sora),system-ui,sans-serif', color:'var(--ink)' }}>{user.name}</div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: statusDot[member?.status||'pending'] }}/>
                <span style={{ color:'var(--ink-faint)', fontSize:'11px' }}>{statusLabel[member?.status||'pending']}</span>
              </div>
            </div>
          </div>
          {member?.memberNumber && (
            <div className="mt-2 px-3 py-2 rounded-lg" style={{ background:'rgba(255,255,255,0.03)' }}>
              <div style={{ color:'var(--ink-faint)', fontSize:'10px', marginBottom:'2px' }}>Numéro membre</div>
              <div style={{ color:'rgba(255,255,255,0.65)', fontSize:'11px', fontFamily:'monospace', fontWeight:500 }}>{member.memberNumber}</div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <div className="eyebrow px-3 mb-3" style={{ marginBottom:'12px' }}>Espace membre</div>
          {NAV.map(({ href, icon, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} onClick={() => setSidebarOpen(false)}
                className={`sidebar-nav-item ${active ? 'active' : ''}`}
                aria-current={active ? 'page' : undefined}>
                <span className="w-5 text-center" style={{ fontSize:'16px' }} aria-hidden="true">{icon}</span>
                <span className="flex-1" style={{ fontSize:'13px' }}>{label}</span>
                {active && <span style={{ color:'rgba(255,255,255,0.4)', fontSize:'12px' }} aria-hidden="true">›</span>}
              </Link>
            );
          })}
        </nav>

        {/* Déconnexion */}
        <div className="p-3" style={{ borderTop:'1px solid var(--hairline)' }}>
          <button onClick={logout}
            className="sidebar-nav-item w-full"
            style={{ color:'rgba(239,68,68,0.7)' }}
            onMouseEnter={e => { e.currentTarget.style.background='rgba(239,68,68,0.08)'; e.currentTarget.style.color='rgba(239,68,68,0.9)'; }}
            onMouseLeave={e => { e.currentTarget.style.background=''; e.currentTarget.style.color='rgba(239,68,68,0.7)'; }}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
            <span style={{ fontSize:'13px' }}>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* ── Contenu principal ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between px-5 h-14 flex-shrink-0"
          style={{ background:'var(--light-card)', borderBottom:'1px solid var(--light-border)', boxShadow:'0 1px 0 rgba(0,0,0,0.04)' }}>
          <div className="flex items-center gap-3">
            <button onClick={toggleSidebar} className="p-1.5 rounded-lg lg:hidden transition-colors" style={{ color:'var(--light-muted)' }}
              aria-label="Ouvrir le menu">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
            <nav className="hidden sm:flex items-center gap-1.5 text-sm" aria-label="Fil d'Ariane">
              <span style={{ color:'var(--light-muted)' }}>Membre</span>
              <span style={{ color:'#CBD5E1' }}>›</span>
              <span style={{ color:'var(--light-text)', fontWeight:600 }}>{NAV.find(n => n.href===pathname)?.label||'Tableau de bord'}</span>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-xl transition-colors" style={{ color:'var(--light-muted)' }}
              aria-label="Notifications">
              <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background:'#EF4444', border:'1.5px solid white' }} aria-hidden="true"/>
            </button>
            <div className="w-8 h-8 rounded-full tms-gradient flex items-center justify-center text-white text-xs font-bold" aria-hidden="true">{initials}</div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-5 sm:p-6" id="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}
