'use client';
import { useMemo } from 'react';
import { CONFIG } from '@/lib/config';
import { rnd } from '@/lib/game';

function useMotes() {
  return useMemo(
    () =>
      Array.from({ length: 12 }, () => ({
        '--x': `${rnd(2, 96).toFixed(1)}%`,
        '--s': `${rnd(3, 7).toFixed(1)}px`,
        '--t': `${rnd(9, 16).toFixed(1)}s`,
        '--d': `${-rnd(0, 16).toFixed(1)}s`,
        '--dx': `${rnd(-60, 60).toFixed(0)}px`,
      })),
    []
  );
}

/** Background glow, drifting embers and snow, and the red danger edge. All react to HP. */
export default function Ambient({ hp, tiers }) {
  const emberMotes = useMotes();
  const frostMotes = useMotes();
  const r = (p) => hp[p] / CONFIG.maxHp;
  return (
    <div className="ambient" aria-hidden="true">
      <div className="amb-glow amb-l" style={{ opacity: 0.2 + r('ember') * 0.8 }} />
      <div className="amb-glow amb-r" style={{ opacity: 0.2 + r('frost') * 0.8 }} />
      <div className={`danger danger-l${tiers.ember === 'critical' ? ' on' : ''}`} />
      <div className={`danger danger-r${tiers.frost === 'critical' ? ' on' : ''}`} />
      <div className="motes motes-l" style={{ opacity: 0.15 + r('ember') * 0.85 }}>
        {emberMotes.map((s, k) => <i key={k} style={s} />)}
      </div>
      <div className="motes motes-r" style={{ opacity: 0.15 + r('frost') * 0.85 }}>
        {frostMotes.map((s, k) => <i key={k} style={s} />)}
      </div>
    </div>
  );
}
