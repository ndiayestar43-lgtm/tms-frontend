import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen dark-canvas overflow-x-hidden" style={{background:'var(--canvas)'}}>

      {/* ── Navbar flottante (resend style : glass pill) ── */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4">
        <div className="max-w-6xl mx-auto">
          <nav className="glass rounded-2xl px-5 py-3 flex items-center justify-between" role="navigation" aria-label="Navigation principale">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl tms-gradient flex items-center justify-center text-white font-bold text-xs shadow-lg" style={{fontFamily:'var(--font-sora),system-ui,sans-serif'}}>TMS</div>
              <div>
                <div className="text-white font-semibold text-sm leading-none" style={{fontFamily:'var(--font-sora),system-ui,sans-serif'}}>TMS Connect</div>
                <div style={{color:'var(--ink-faint)',fontSize:'10px'}}>Touba Mbacké Santé</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/auth/login" className="px-4 py-2 text-sm font-medium rounded-lg transition-colors" style={{color:'var(--ink-muted)','&:hover':{color:'var(--ink)'}}}>
                Connexion
              </Link>
              <Link href="/auth/register" className="btn-primary py-2 px-5 text-sm">
                S'inscrire
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* ── Hero (cursor-design : editorial spacing + resend : atmospheric depth) ── */}
      <section className="relative min-h-screen mesh-bg flex items-center px-4 sm:px-6 pt-28 pb-20 noise overflow-hidden" aria-label="Présentation TMS Connect">
        {/* Orbs glow (resend : 6-9% opacity) */}
        <div className="absolute top-1/4 left-[10%] w-[500px] h-[500px] rounded-full pointer-events-none" style={{background:'radial-gradient(circle,rgba(11,78,162,0.22) 0%,transparent 70%)',filter:'blur(1px)'}}/>
        <div className="absolute bottom-1/4 right-[10%] w-[400px] h-[400px] rounded-full pointer-events-none" style={{background:'radial-gradient(circle,rgba(22,163,74,0.18) 0%,transparent 70%)',filter:'blur(1px)'}}/>
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" style={{background:'radial-gradient(circle,rgba(26,107,196,0.10) 0%,transparent 70%)'}}/>

        <div className="relative max-w-6xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

            {/* Colonne texte */}
            <div>
              {/* Eyebrow (voltagent : uppercase tracked) */}
              <div className="animate-fade-up inline-flex items-center gap-2 glass-sm rounded-full px-4 py-2 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" style={{animationDuration:'2s'}}/>
                <span className="eyebrow" style={{color:'var(--ink-muted)',fontSize:'10px'}}>Plateforme officielle · Touba Mbacké Santé</span>
              </div>

              {/* Titre (cursor-design : negative letter-spacing + editorial weight) */}
              <h1 className="animate-fade-up stagger-1 text-display-xl mb-6" style={{color:'var(--ink)'}}>
                Votre adhésion
                <span className="block tms-gradient-text">TMS en ligne</span>
              </h1>

              <p className="animate-fade-up stagger-2 text-lg leading-relaxed mb-10" style={{color:'var(--ink-body)',maxWidth:'480px'}}>
                Inscrivez-vous, payez votre cotisation de{' '}
                <strong style={{color:'var(--ink)'}}>2 000 FCFA</strong>{' '}
                et recevez instantanément votre carte membre officielle avec QR Code.
              </p>

              <div className="animate-fade-up stagger-3 flex flex-wrap gap-3 mb-14">
                <Link href="/auth/register" className="btn-white">
                  Devenir membre
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
                <Link href="/auth/login" className="btn-glass">
                  J'ai déjà un compte
                </Link>
              </div>

              {/* Micro-stats (ui-ux-pro-max : données concrètes = confiance) */}
              <div className="animate-fade-up stagger-4 grid grid-cols-3 gap-6 pt-8 border-t" style={{borderColor:'var(--hairline)'}}>
                {[
                  {val:'2 000',unit:'FCFA/an',label:'Cotisation'},
                  {val:'< 1 min',unit:'',label:'Activation'},
                  {val:'100%',unit:'',label:'Sécurisé'},
                ].map(s => (
                  <div key={s.label}>
                    <div className="font-bold text-xl mb-0.5" style={{fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--ink)'}}>
                      {s.val} <span style={{color:'var(--ink-faint)',fontSize:'13px',fontWeight:400}}>{s.unit}</span>
                    </div>
                    <div className="text-xs" style={{color:'var(--ink-muted)'}}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carte membre flottante (ui-ux-pro-max : signature mémorable) */}
            <div className="hidden lg:flex flex-col items-center gap-5 animate-float" aria-hidden="true">
              {/* Carte principale */}
              <div className="w-[340px] rounded-3xl p-7 text-white relative overflow-hidden member-card-gradient glow-blue shadow-2xl">
                <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/[0.06]"/>
                <div className="absolute -bottom-8 left-12 w-24 h-24 rounded-full bg-white/[0.04]"/>
                <div className="relative">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <div style={{color:'rgba(255,255,255,0.4)',fontSize:'9px',letterSpacing:'0.15em',fontFamily:'var(--font-sora),system-ui,sans-serif'}}>TOUBA MBACKÉ SANTÉ</div>
                      <div style={{color:'rgba(255,255,255,0.22)',fontSize:'8px',letterSpacing:'0.1em',marginTop:'2px'}}>CARTE MEMBRE OFFICIELLE</div>
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-white/[0.18] flex items-center justify-center text-xs font-bold" style={{fontFamily:'var(--font-sora),system-ui,sans-serif'}}>TMS</div>
                  </div>
                  <div className="h-px bg-white/[0.14] mb-5"/>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-full bg-white/[0.18] border-2 border-white/[0.3] flex items-center justify-center text-xl font-bold flex-shrink-0">SN</div>
                    <div>
                      <div className="font-semibold text-base leading-tight" style={{fontFamily:'var(--font-sora),system-ui,sans-serif'}}>Serigne Ndiaye</div>
                      <div style={{color:'rgba(255,255,255,0.5)',fontSize:'11px',fontFamily:'monospace',marginTop:'3px'}}>TMS-2026-000001</div>
                      <div className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style={{background:'rgba(34,197,94,0.25)',color:'#86efac'}}>✓ ACTIF</div>
                    </div>
                    {/* QR Code SVG inline */}
                    <div className="ml-auto w-14 h-14 bg-white rounded-xl p-1.5 flex-shrink-0">
                      <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                        <rect x="2" y="2" width="10" height="10" rx="1.5" fill="#0B4EA2"/>
                        <rect x="4" y="4" width="6" height="6" fill="white"/>
                        <rect x="28" y="2" width="10" height="10" rx="1.5" fill="#0B4EA2"/>
                        <rect x="30" y="4" width="6" height="6" fill="white"/>
                        <rect x="2" y="28" width="10" height="10" rx="1.5" fill="#0B4EA2"/>
                        <rect x="4" y="30" width="6" height="6" fill="white"/>
                        <rect x="14" y="2" width="3" height="3" fill="#0B4EA2"/>
                        <rect x="20" y="2" width="3" height="3" fill="#0B4EA2"/>
                        <rect x="17" y="5" width="3" height="3" fill="#0B4EA2"/>
                        <rect x="14" y="8" width="6" height="3" fill="#0B4EA2"/>
                        <rect x="2" y="14" width="3" height="3" fill="#0B4EA2"/>
                        <rect x="6" y="17" width="6" height="3" fill="#0B4EA2"/>
                        <rect x="14" y="14" width="3" height="6" fill="#0B4EA2"/>
                        <rect x="20" y="14" width="6" height="3" fill="#0B4EA2"/>
                        <rect x="14" y="23" width="3" height="6" fill="#0B4EA2"/>
                        <rect x="20" y="20" width="3" height="9" fill="#0B4EA2"/>
                        <rect x="26" y="14" width="3" height="3" fill="#0B4EA2"/>
                        <rect x="26" y="20" width="3" height="3" fill="#0B4EA2"/>
                        <rect x="30" y="14" width="8" height="3" fill="#0B4EA2"/>
                        <rect x="32" y="20" width="3" height="9" fill="#0B4EA2"/>
                        <rect x="2" y="20" width="3" height="6" fill="#0B4EA2"/>
                        <rect x="8" y="23" width="3" height="6" fill="#0B4EA2"/>
                        <rect x="26" y="26" width="6" height="3" fill="#0B4EA2"/>
                      </svg>
                    </div>
                  </div>
                  <div className="h-px bg-white/[0.14] mb-3"/>
                  <div className="flex justify-between" style={{fontSize:'10px',color:'rgba(255,255,255,0.38)'}}>
                    <span>Émise : 01/06/2026</span>
                    <span>Expire : 01/06/2027</span>
                  </div>
                </div>
              </div>

              {/* Badges paiement (voltagent : eyebrow style) */}
              <div className="flex gap-2 flex-wrap justify-center">
                {['Wave','Orange Money','Free Money','Visa'].map(m=>(
                  <div key={m} className="glass-sm rounded-xl px-3 py-1.5" style={{color:'var(--ink-muted)',fontSize:'11px',fontWeight:500}}>{m}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up stagger-5" aria-hidden="true">
          <div style={{color:'var(--ink-faint)',fontSize:'10px',letterSpacing:'0.1em'}}>DÉCOUVRIR</div>
          <div className="w-px h-8" style={{background:'linear-gradient(to bottom,rgba(255,255,255,0.2),transparent)'}}/>
        </div>
      </section>

      {/* ── Étapes (cursor : generous editorial spacing — 80px sections) ── */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 bg-white" aria-label="Comment ça marche">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <div className="eyebrow-light mb-4">Simple & rapide</div>
            <h2 className="text-display-lg mb-4" style={{color:'var(--light-text)'}}>3 étapes pour devenir membre</h2>
            <p className="text-lg" style={{color:'var(--light-muted)',maxWidth:'480px',margin:'0 auto'}}>Tout le processus prend moins de 5 minutes</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 md:gap-6 relative">
            {/* Ligne de connexion desktop */}
            <div className="hidden md:block absolute top-[52px] left-[22%] right-[22%] h-px" style={{background:'linear-gradient(to right,#BFDBFE,#BBF7D0)'}} aria-hidden="true"/>

            {[
              {num:'01',emoji:'📝',title:'Créez votre compte',desc:'Nom, email, téléphone. Cela prend 2 minutes.',grad:'from-blue-500 to-blue-600'},
              {num:'02',emoji:'💳',title:'Payez 2 000 FCFA',desc:'Wave, Orange Money, Free Money, Visa ou Mastercard.',grad:'from-indigo-500 to-blue-500'},
              {num:'03',emoji:'🪪',title:'Recevez votre carte',desc:'PDF + QR Code par email en quelques secondes.',grad:'from-green-500 to-green-600'},
            ].map((s,i)=>(
              <div key={i} className="flex flex-col items-center text-center group">
                <div className={`w-[100px] h-[100px] rounded-3xl bg-gradient-to-br ${s.grad} flex flex-col items-center justify-center text-white mb-6 shadow-xl group-hover:-translate-y-2 transition-transform duration-300`} style={{transitionTimingFunction:'var(--ease-spring)'}}>
                  <span className="text-3xl mb-1">{s.emoji}</span>
                  <span style={{fontSize:'10px',opacity:0.7,fontFamily:'monospace'}}>{s.num}</span>
                </div>
                <h3 className="text-lg font-bold mb-2" style={{fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--light-text)'}}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{color:'var(--light-muted)'}}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features (resend : dark cards with hairlines) ── */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 relative noise overflow-hidden" style={{background:'var(--canvas-soft)'}} aria-label="Fonctionnalités">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none" style={{background:'radial-gradient(ellipse,rgba(11,78,162,0.12) 0%,transparent 70%)'}}/>

        <div className="relative max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="eyebrow mb-4">Tout inclus</div>
            <h2 className="text-display-lg mb-4" style={{color:'var(--ink)'}}>Une plateforme complète</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {emoji:'🪪',title:'Carte officielle PDF',desc:'Format professionnel avec photo, QR Code et numéro unique. Impression possible.',tag:'PDF'},
              {emoji:'💸',title:'Paiements mobiles',desc:'Wave, Orange Money, Free Money, Expresso, Visa et Mastercard.',tag:'Sécurisé'},
              {emoji:'📧',title:'Email automatique',desc:'Carte PDF envoyée par email en quelques secondes après paiement.',tag:'Instantané'},
              {emoji:'🔍',title:'Vérification QR',desc:'Chaque carte a un lien public pour vérifier son authenticité en temps réel.',tag:'Fiable'},
              {emoji:'🤖',title:'Assistant IA',desc:'Chatbot qui répond à toutes vos questions en français, disponible 24h/24.',tag:'FR'},
              {emoji:'🔒',title:'Sécurité maximale',desc:'JWT, HTTPS, chiffrement, protection contre les fraudes et injections.',tag:'Certifié'},
            ].map(f=>(
              <div key={f.title} className="dark-card p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{f.emoji}</span>
                  <span className="glass-sm rounded-full px-2.5 py-1 text-xs font-semibold" style={{color:'var(--ink-muted)'}}>{f.tag}</span>
                </div>
                <h3 className="font-bold text-base mb-2" style={{fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--ink)'}}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{color:'var(--ink-muted)'}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Moyens de paiement (voltagent : dark grid) ── */}
      <section className="py-20 px-4 sm:px-6 border-t border-b" style={{borderColor:'var(--hairline)',background:'var(--canvas)'}} aria-label="Moyens de paiement">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="eyebrow mb-3">Accepté partout au Sénégal</div>
            <h2 className="font-bold text-xl" style={{fontFamily:'var(--font-sora),system-ui,sans-serif',color:'var(--ink)'}}>Tous les moyens de paiement</h2>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              {name:'Wave Sénégal',color:'#0099FF',bg:'rgba(0,153,255,0.1)'},
              {name:'Orange Money',color:'#FF6600',bg:'rgba(255,102,0,0.1)'},
              {name:'Free Money',color:'#00B140',bg:'rgba(0,177,64,0.1)'},
              {name:'Expresso',color:'#E40046',bg:'rgba(228,0,70,0.1)'},
              {name:'Visa',color:'#1A1F71',bg:'rgba(26,31,113,0.15)'},
              {name:'Mastercard',color:'#EB001B',bg:'rgba(235,0,27,0.1)'},
            ].map(p=>(
              <div key={p.name} className="flex items-center gap-2.5 px-5 py-3 rounded-xl border" style={{background:p.bg,borderColor:`${p.color}30`}}>
                <div className="w-2 h-2 rounded-full" style={{background:p.color}}/>
                <span className="text-sm font-medium" style={{color:'var(--ink)'}}>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Final (resend : atmospheric + editorial) ── */}
      <section className="py-28 sm:py-36 px-4 sm:px-6 relative noise overflow-hidden mesh-bg" aria-label="Rejoindre TMS">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full pointer-events-none" style={{background:'radial-gradient(circle,rgba(11,78,162,0.25) 0%,transparent 70%)'}}/>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full pointer-events-none" style={{background:'radial-gradient(circle,rgba(22,163,74,0.20) 0%,transparent 70%)'}}/>
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl tms-gradient flex items-center justify-center text-white font-bold text-xl mx-auto mb-8 shadow-2xl glow-blue" style={{fontFamily:'var(--font-sora),system-ui,sans-serif'}} aria-hidden="true">TMS</div>
          <h2 className="text-display-lg mb-5" style={{color:'var(--ink)'}}>Rejoignez Touba Mbacké Santé</h2>
          <p className="text-lg mb-10" style={{color:'var(--ink-body)',maxWidth:'440px',margin:'0 auto 40px'}}>2 000 FCFA par an · Carte PDF officielle · Au cœur du service communautaire</p>
          <Link href="/auth/register" className="btn-white" style={{fontSize:'16px',padding:'15px 36px'}}>
            Créer mon compte gratuitement
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6" style={{color:'var(--ink-faint)',fontSize:'12px'}}>
            <span>✓ Inscription gratuite</span>
            <span>✓ Paiement sécurisé</span>
            <span>✓ Carte instantanée</span>
            <span>✓ Support IA 24h/24</span>
          </div>
        </div>
      </section>

      {/* ── Footer (cursor : 5-column editorial) ── */}
      <footer className="py-10 px-4 sm:px-6" style={{background:'#040508',borderTop:`1px solid var(--hairline)`}}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl tms-gradient flex items-center justify-center text-white font-bold text-xs" style={{fontFamily:'var(--font-sora),system-ui,sans-serif'}} aria-hidden="true">TMS</div>
            <div>
              <div className="font-semibold text-sm" style={{fontFamily:'var(--font-sora),system-ui,sans-serif',color:'rgba(255,255,255,0.6)'}}>Touba Mbacké Santé</div>
              <div style={{fontSize:'11px',color:'rgba(255,255,255,0.25)'}}>Au cœur du service communautaire</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-6" style={{color:'rgba(255,255,255,0.3)',fontSize:'12px'}}>
            <Link href="/verify/TMS-2026-000001" className="hover:text-white/60 transition-colors">Vérifier une carte</Link>
            <Link href="/auth/login" className="hover:text-white/60 transition-colors">Connexion</Link>
            <Link href="/auth/register" className="hover:text-white/60 transition-colors">S'inscrire</Link>
            <a href="mailto:ndiayestar43@gmail.com" className="hover:text-white/60 transition-colors">Contact</a>
            <span>© 2026 TMS Connect</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
