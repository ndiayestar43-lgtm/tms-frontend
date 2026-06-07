'use client';
import { useState, useRef, useEffect } from 'react';
import { useAIChat } from '@/hooks';

const QUICK = [
  'Comment devenir membre TMS ?',
  'Comment payer ma cotisation ?',
  'Comment télécharger ma carte PDF ?',
  'Comment renouveler mon adhésion ?',
  'Comment vérifier une carte ?',
  'Comment contacter l\'administration ?',
];

export default function AssistantPage() {
  const { messages, loading, sendMessage } = useAIChat();
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(()=>{ endRef.current?.scrollIntoView({ behavior:'smooth' }); },[messages]);

  const send = () => { const t=input.trim(); if(!t||loading) return; setInput(''); sendMessage(t); };
  const onKey = (e: React.KeyboardEvent) => { if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); send(); } };

  return (
    <div className="max-w-2xl mx-auto flex flex-col animate-fade-up" style={{ height:'calc(100vh - 9rem)' }}>
      <div className="mb-5 flex-shrink-0">
        <h1 style={{ fontFamily:'var(--font-sora),system-ui,sans-serif',fontSize:'1.5rem',fontWeight:700,letterSpacing:'-0.02em',color:'var(--light-text)',display:'flex',alignItems:'center',gap:'8px' }}>
          <span aria-hidden="true">🤖</span> Assistant TMS
        </h1>
        <p style={{ color:'var(--light-muted)',fontSize:'14px',marginTop:'4px' }}>Posez vos questions en français — disponible 24h/24</p>
      </div>

      {/* Zone de chat */}
      <div className="flex-1 card flex flex-col overflow-hidden" style={{ minHeight:0 }}>
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4" role="log" aria-label="Conversation avec l'assistant" aria-live="polite">
          {messages.map((msg,i)=>(
            <div key={i} className={`flex gap-3 ${msg.role==='user'?'flex-row-reverse':''}`}>
              {/* Avatar */}
              <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-base ${msg.role==='assistant'?'tms-gradient text-white shadow-md':'text-slate-600'}`}
                style={{ background:msg.role==='user'?'var(--light-bg)':undefined,border:msg.role==='user'?'1px solid var(--light-border)':undefined }}
                aria-hidden="true">
                {msg.role==='assistant'?'🤖':'👤'}
              </div>
              {/* Bulle */}
              <div className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role==='user'?'rounded-tr-sm':'rounded-tl-sm'}`}
                style={{
                  background: msg.role==='user' ? 'var(--tms-blue)' : 'var(--light-bg)',
                  color: msg.role==='user' ? '#fff' : 'var(--light-text)',
                  border: msg.role==='user' ? 'none' : '1px solid var(--light-border)',
                }}>
                {msg.content}
              </div>
            </div>
          ))}

          {/* Indicateur de frappe */}
          {loading && (
            <div className="flex gap-3" aria-label="L'assistant est en train de répondre">
              <div className="w-9 h-9 rounded-full tms-gradient flex items-center justify-center flex-shrink-0 shadow-md" aria-hidden="true">🤖</div>
              <div className="px-4 py-4 rounded-2xl rounded-tl-sm" style={{ background:'var(--light-bg)',border:'1px solid var(--light-border)' }}>
                <div className="flex gap-1.5 items-center" aria-hidden="true">
                  {[0,1,2].map(i=>(
                    <div key={i} className="w-2 h-2 rounded-full animate-bounce"
                      style={{ background:'var(--light-muted)',animationDelay:`${i*0.15}s` }}/>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} aria-hidden="true"/>
        </div>

        {/* Questions rapides */}
        {messages.length<=1 && (
          <div className="px-5 pb-3 flex-shrink-0" style={{ borderTop:'1px solid var(--light-border)',paddingTop:'12px' }}>
            <div style={{ fontSize:'11px',color:'var(--light-muted)',fontWeight:500,marginBottom:'8px',textTransform:'uppercase',letterSpacing:'0.06em' }}>Questions fréquentes</div>
            <div className="flex flex-wrap gap-2">
              {QUICK.map(q=>(
                <button key={q} onClick={()=>sendMessage(q)} disabled={loading}
                  className="text-xs px-3 py-1.5 rounded-full transition-all"
                  style={{ background:'var(--light-bg)',border:'1px solid var(--light-border)',color:'var(--light-muted)',fontFamily:'var(--font-inter),system-ui,sans-serif' }}
                  onMouseEnter={e=>{ e.currentTarget.style.background=`${document.documentElement.style.getPropertyValue('--tms-blue-light')||'#EFF6FF'}`; e.currentTarget.style.color='var(--tms-blue)'; e.currentTarget.style.borderColor='rgba(11,78,162,0.3)'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.background='var(--light-bg)'; e.currentTarget.style.color='var(--light-muted)'; e.currentTarget.style.borderColor='var(--light-border)'; }}>
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Zone de saisie */}
        <div className="p-4 flex-shrink-0" style={{ borderTop:'1px solid var(--light-border)' }}>
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <input
                type="text" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={onKey}
                placeholder="Écrivez votre question en français..." maxLength={500} disabled={loading}
                className="form-input pr-14 py-3"
                aria-label="Message pour l'assistant TMS"
              />
              <span style={{ position:'absolute',right:'12px',bottom:'10px',fontSize:'11px',color:'#CBD5E1',pointerEvents:'none' }}>
                {input.length}/500
              </span>
            </div>
            <button onClick={send} disabled={!input.trim()||loading} className="btn-primary p-3 rounded-xl disabled:opacity-40 flex-shrink-0"
              style={{ padding:'12px' }} aria-label="Envoyer le message">
              {loading
                ? <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeOpacity="0.25"/><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                : <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
              }
            </button>
          </div>
          <p style={{ fontSize:'11px',color:'var(--light-muted)',marginTop:'8px',textAlign:'center' }}>
            Assistant IA · Répond uniquement en français · Propulsé par OpenAI
          </p>
        </div>
      </div>
    </div>
  );
}
