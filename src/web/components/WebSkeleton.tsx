import React from 'react';
import {useBusiness} from '../../context/BusinessContext';
import {withAlpha} from '../../theme/brandStyles';

type Layout = 'menu' | 'profile' | 'quote' | 'slots' | 'tracking';

export function WebSkeleton({layout}: {layout: Layout}) {
  const {theme} = useBusiness();
  const inline = layout === 'slots' || layout === 'tracking' || layout === 'menu';
  const block = (height: number, width = '100%') => (
    <div style={{width, height, borderRadius: Math.min(18, height / 2), background: withAlpha(theme.text, .11)}} />
  );
  return (
    <div role="status" aria-label="Cargando contenido" style={{background: theme.background,
      padding: inline ? '12px 0' : '32px 5%', overflow: 'hidden', flex: inline ? undefined : 1}}>
      <div className="dc-pulse" style={{display:'grid', gap:16, maxWidth:1080, margin:'0 auto'}}>
        {layout !== 'slots' && block(22, '44%')}
        {layout === 'profile' && block(92,'92px')}
        {layout === 'menu' && block(240)}
        {layout === 'quote' && block(10)}
        {layout === 'slots' || layout === 'menu' ? (
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%, 130px),1fr))', gap:12}}>
            {[1,2,3,4].map(id => <div key={id}>{block(layout === 'slots' ? 48 : 165)}</div>)}
          </div>
        ) : <>{block(14,'65%')}{block(86)}{block(50)}</>}
      </div>
    </div>
  );
}

export function WebMotion() {
  return <style>{`
    @keyframes dc-enter { from { opacity:0; translate:0 6px } to { opacity:1; translate:0 0 } }
    @keyframes dc-pulse { from {opacity:.48} to {opacity:1} }
    .dc-web {font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif}
    .dc-web summary {cursor:pointer; padding:14px 0; font-weight:700}
    .dc-web :focus-visible {outline:2px solid currentColor; outline-offset:2px}
    @media (prefers-reduced-motion: no-preference) {
      .dc-enter, .dc-web details[open] > :not(summary), .dc-web [role=dialog] {animation:dc-enter .22s ease-out}
      .dc-pulse {animation:dc-pulse .85s ease-in-out infinite alternate}
      .dc-web :is([role=button], button, a) {transition:filter .15s, scale .15s, background-color .18s}
      .dc-web :is([role=button], button, a):active {scale:.98}
    }
    @media (hover:hover) { .dc-web :is([role=button], button, a):hover {filter:brightness(1.12)} }
  `}</style>;
}
