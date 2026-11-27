'use client';
import { useMemo } from 'react';
import Character from './Character';
import { CONFIG, INFO } from '@/lib/config';
import { damageFor, rnd } from '@/lib/game';

/**
 * One side of the arena: character on a platform, idle particles, charge meter and damage preview.
 */
export default function Fighter({ p, mood, tier, hp, active, waiting, charge, chargeLevel, streak, hot, full, reaction, fizzle }) {
  const idle = useMemo(
    () =>
      Array.from({ length: 6 }, (_, k) => ({
        '--x': `${(18 + k * 12 + rnd(-4, 4)).toFixed(1)}%`,
        '--d': `${-(k * 0.33 + rnd(0, 0.3)).toFixed(2)}s`,
        '--dx': `${rnd(-18, 18).toFixed(0)}px`,
      })),
    []
  );

  const classes = ['fighter', p];
  if (active) classes.push('active');
  if (waiting) classes.push('waiting');
  if (reaction) classes.push(reaction.type);
  if (fizzle) classes.push('fizzle');

  const { count, line } = charge;
  const showPuffs = fizzle || reaction?.type === 'burned';

  return (
    <section
      className={classes.join(' ')}
      aria-label={INFO[p].name}
      data-tier={tier}
      data-charge={chargeLevel}
      style={{ '--hp': (0.15 + (hp / CONFIG.maxHp) * 0.85).toFixed(2) }}
    >
      <div className="char-stage">
        <div className="charge-aura" />
        <div className="platform">
          <div className="platform-glow" />
        </div>
        <div className="char-slot">
          <Character who={p} mood={mood} tier={tier} anim />
        </div>
        <div className="idle-fx">
          {idle.map((s, k) => (
            <i key={k} style={s} />
          ))}
        </div>
        {showPuffs && (
          <div className={`puffs${reaction?.type === 'burned' ? ' steam' : ''}`} key={reaction?.id || fizzle}>
            <i />
            <i />
            <i />
          </div>
        )}
      </div>
      <div className="charge">
        <div className="charge-label">
          <span>{INFO[p].skill} charge</span>
          <span>{count}/3</span>
        </div>
        <div className={`segs${hot ? ' hot' : ''}${full ? ' full' : ''}`}>
          {[0, 1, 2].map((k) => (
            <i key={k} className={k < count ? 'on' : ''} />
          ))}
        </div>
        <div className="preview">
          {line ? (
            <>
              {line.kind}: <b>{damageFor(streak, line.kind)}</b> dmg
            </>
          ) : (
            'Place a mark to charge'
          )}
        </div>
      </div>
    </section>
  );
}
