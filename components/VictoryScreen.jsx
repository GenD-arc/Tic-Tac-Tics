'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Character from './Character';
import { INFO } from '@/lib/config';
import { rnd } from '@/lib/game';

const SPOTS = [
  ['-6%', '8%'],
  ['86%', '0%'],
  ['-10%', '62%'],
  ['90%', '56%'],
  ['40%', '-14%'],
];

function Sparkle() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="#FFC93C" />
    </svg>
  );
}

export default function VictoryScreen({ winner, loser, round, onNewMatch }) {
  const [show, setShow] = useState(false);
  const btn = useRef(null);

  const fountain = useMemo(
    () =>
      Array.from({ length: 14 }, (_, k) => {
        const a = -Math.PI / 2 + rnd(-1.1, 1.1);
        const r = rnd(70, 130);
        return {
          '--dx': `${(Math.cos(a) * r).toFixed(0)}px`,
          '--dy': `${(Math.sin(a) * r + 40).toFixed(0)}px`,
          '--d': `${(k * 0.11).toFixed(2)}s`,
        };
      }),
    []
  );
  const smoke = useMemo(
    () => Array.from({ length: 3 }, (_, k) => ({ '--dx': `${rnd(-14, 14).toFixed(0)}px`, '--d': `${(k * 0.8).toFixed(1)}s` })),
    []
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setShow(true)));
    const t = setTimeout(() => btn.current?.focus({ preventScroll: true }), 60);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, []);

  const sub = loser === 'ember' ? `Ember’s flame goes out in round ${round}.` : `Frost melts away in round ${round}.`;

  return (
    <div className={`victory${show ? ' show' : ''}`} role="dialog" aria-modal="true" aria-labelledby="victory-title">
      <div className="victory-card">
        <h2 id="victory-title" className={winner}>
          {INFO[winner].name} wins the match!
        </h2>
        <p>{sub}</p>
        <div className="victory-row" style={{ flexDirection: INFO[winner].side === 'right' ? 'row-reverse' : 'row' }}>
          <div className="v-winner">
            <Character who={winner} mood="happy" tier="healthy" anim />
            <div className={`v-fx ${winner}`}>
              {fountain.map((s, k) => (
                <i key={k} style={s} />
              ))}
            </div>
            {SPOTS.map(([l, t], k) => (
              <span key={k} className="sparkle" style={{ left: l, top: t, animationDelay: `${k * 0.2}s` }}>
                <Sparkle />
              </span>
            ))}
          </div>
          <div className="v-loser">
            <div className="char-wrap">
              <Character who={loser} mood="ko" tier="ko" />
              {loser === 'ember' && (
                <div className="smoke-col">
                  {smoke.map((s, k) => (
                    <i key={k} style={s} />
                  ))}
                </div>
              )}
            </div>
            <span className="ko-tag">Knocked out</span>
          </div>
        </div>
        <button ref={btn} className="btn btn-primary" type="button" onClick={onNewMatch}>
          New match
        </button>
      </div>
    </div>
  );
}
