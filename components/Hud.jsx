'use client';
import { useEffect, useRef } from 'react';
import Character from './Character';
import useAnimatedNumber from '@/hooks/useAnimatedNumber';
import { CONFIG, INFO } from '@/lib/config';
import { damageFor } from '@/lib/game';

function HpSide({ p, hp, streak, hitTick, mood, tier }) {
  const ref = useRef(null);
  const shown = useAnimatedNumber(hp, 650);

  // Shake the HUD side every time this player takes a hit
  useEffect(() => {
    if (!hitTick || !ref.current) return;
    const el = ref.current;
    el.classList.remove('hit');
    void el.offsetWidth;
    el.classList.add('hit');
  }, [hitTick]);

  const low = hp > 0 && hp <= CONFIG.lowHp;
  const scale = `scaleX(${hp / CONFIG.maxHp})`;

  return (
    <div ref={ref} className={`hp-side ${p}${low ? ' low' : ''}`}>
      <div className="hp-avatar">
        <Character who={p} mood={mood} tier={tier} />
      </div>
      <div className="hp-main">
        <div className="hp-top">
          <span className="hp-name">{INFO[p].name}</span>
          <span className="hp-num">
            <span>{shown}</span>
            <small> / {CONFIG.maxHp}</small>
          </span>
        </div>
        <div
          className="hp-bar"
          role="meter"
          aria-label={`${INFO[p].name} HP`}
          aria-valuemin={0}
          aria-valuemax={CONFIG.maxHp}
          aria-valuenow={hp}
        >
          <div className="hp-ghost" style={{ transform: scale }} />
          <div className="hp-fill" style={{ transform: scale }} />
        </div>
        <div className="hp-sub">
          {streak > 0 && (
            <span className="streak">
              <b>Streak {streak}</b>
              <span>
                next hit {damageFor(streak, 'Row')}–{damageFor(streak, 'Diagonal')}
              </span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Hud({ hp, streak, hits, moods, tiers, round, roundSeq }) {
  return (
    <header className="hud" aria-label="Health">
      <HpSide p="ember" hp={hp.ember} streak={streak.ember} hitTick={hits.ember} mood={moods.ember} tier={tiers.ember} />
      <div className="round-badge" aria-live="polite">
        <span>Round</span>
        <div className="round-gem bump" key={roundSeq}>
          <strong>{round}</strong>
        </div>
      </div>
      <HpSide p="frost" hp={hp.frost} streak={streak.frost} hitTick={hits.frost} mood={moods.frost} tier={tiers.frost} />
    </header>
  );
}
