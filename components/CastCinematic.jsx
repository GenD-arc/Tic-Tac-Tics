'use client';
import { useEffect, useMemo, useState } from 'react';
import Character from './Character';
import useTimers from '@/hooks/useTimers';
import { INFO } from '@/lib/config';
import { rnd } from '@/lib/game';

function EmberSigil() {
  return (
    <svg viewBox="0 0 200 60" aria-hidden="true">
      <ellipse cx="100" cy="30" rx="96" ry="26" fill="rgba(255,106,43,.18)" stroke="#FF8A4C" strokeWidth="3" />
      <ellipse cx="100" cy="30" rx="70" ry="18" fill="none" stroke="#FFC93C" strokeWidth="2" strokeDasharray="10 8" />
      <ellipse cx="100" cy="30" rx="40" ry="10" fill="rgba(255,201,60,.35)" />
    </svg>
  );
}

function FrostSigil() {
  return (
    <svg viewBox="0 0 200 60" aria-hidden="true">
      <ellipse cx="100" cy="30" rx="96" ry="26" fill="rgba(127,214,255,.15)" stroke="#BDEFFF" strokeWidth="3" />
      <g transform="translate(100 30) scale(1 .27)">
        <g className="spin">
          <circle r="74" fill="none" stroke="#7FD6FF" strokeWidth="5" strokeDasharray="14 10" />
          <path d="M0 -66 V66 M-57 -33 L57 33 M-57 33 L57 -33" stroke="#E6F8FF" strokeWidth="6" strokeLinecap="round" />
          <path d="M-12 -52 L0 -40 L12 -52 M-12 52 L0 40 L12 52" stroke="#E6F8FF" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

function burst(cls, count, rMin, rMax, lift, delay = 0) {
  return Array.from({ length: count }, (_, k) => {
    const a = (Math.PI * 2 * k) / count + rnd(0, 0.4);
    const r = rnd(rMin, rMax);
    return (
      <i
        key={`${cls}${k}`}
        className={`p ${cls}`}
        style={{
          '--dx': `${(Math.cos(a) * r).toFixed(0)}px`,
          '--dy': `${(Math.sin(a) * r - lift).toFixed(0)}px`,
          '--s': `${rnd(7, 18).toFixed(0)}px`,
          '--d': `${rnd(0.6, 1.1).toFixed(2)}s`,
          '--delay': `${delay}s`,
        }}
      />
    );
  });
}

function infernoFX(power) {
  const back = (
    <>
      <div className="ring ground" />
      <div className="pillar" />
    </>
  );
  const front = (
    <>
      {Array.from({ length: 6 }, (_, k) => (
        <div key={`t${k}`} className="tongue" style={{ '--x': `${18 + k * 11}%`, '--d': `${(k * 0.06).toFixed(2)}s` }} />
      ))}
      <div className="burst-core" />
      <div className="ring" />
      <div className="ring r2" />
      {burst('fire', Math.round(14 + power * 6), 90, 120 + power * 50, 50, 0.1)}
      <div className="smoke-col">
        {Array.from({ length: 5 }, (_, k) => (
          <i key={k} style={{ '--dx': `${rnd(-40, 40).toFixed(0)}px`, '--d': `${(0.9 + k * 0.14).toFixed(2)}s` }} />
        ))}
      </div>
    </>
  );
  return { back, front };
}

const SPIKES = [
  { x: 26, h: 58, w: 17, d: 0.02, back: true },
  { x: 57, h: 60, w: 17, d: 0.04, back: true },
  { x: 41, h: 78, w: 19, d: 0, back: true },
  { x: 2, h: 24, w: 13, d: 0.14 },
  { x: 84, h: 26, w: 13, d: 0.16 },
  { x: 13, h: 34, w: 15, d: 0.06 },
  { x: 71, h: 36, w: 15, d: 0.1 },
];

function Spike({ s, g }) {
  return (
    <span
      className={`spike${s.back ? ' back' : ''}`}
      style={{ '--x': `${s.x}%`, '--w': `${s.w}%`, '--h': `${Math.min(80, s.h * g).toFixed(0)}%`, '--delay': `${s.d}s` }}
    >
      <svg viewBox="0 0 40 100" preserveAspectRatio="none">
        <polygon points="20,0 40,100 0,100" fill="#BDEFFF" stroke="#1F6E9C" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <polygon points="20,0 27,100 13,100" fill="#FFFFFF" opacity=".7" />
      </svg>
    </span>
  );
}

function glacierFX(power) {
  const g = 0.75 + power * 0.25;
  const back = (
    <>
      <div className="ring ice ground" />
      {SPIKES.filter((s) => s.back).map((s, k) => <Spike key={`b${k}`} s={s} g={g} />)}
    </>
  );
  const front = (
    <>
      <div className="mist" />
      {SPIKES.filter((s) => !s.back).map((s, k) => <Spike key={`f${k}`} s={s} g={g} />)}
      <div className="ice-block" />
      <div className="ring ice" />
      <div className="ring ice r2" />
      {burst('shard', Math.round(12 + power * 6), 80, 110 + power * 50, 30, 0.95)}
    </>
  );
  return { back, front };
}

/**
 * Full-screen skill cinematic: wind-up, release, impact, damage, optional K.O.
 * Calls onDone when it has faded out.
 */
export default function CastCinematic({ cast, speed, onDone }) {
  const { caster, target, dmg, kind, lethal, power, casterTier, targetTier, targetTierAfter, streakNote } = cast;
  const { later } = useTimers(speed);
  const [show, setShow] = useState(false);
  const [step, setStep] = useState({ release: false, impact: false, dmg: false, ko: false });

  const fx = useMemo(() => (caster === 'ember' ? infernoFX(power) : glacierFX(power)), [caster, power]);
  const gather = useMemo(
    () =>
      Array.from({ length: 12 }, (_, k) => (
        <i key={k} className="cv" style={{ '--a': `${k * 30 + rnd(0, 20)}deg`, '--d': `${(k * 0.06).toFixed(2)}s` }} />
      )),
    []
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setShow(true)));
    later(() => setStep((s) => ({ ...s, release: true })), 1250);
    later(() => setStep((s) => ({ ...s, impact: true })), 1320);
    later(() => setStep((s) => ({ ...s, dmg: true })), 1700);
    if (lethal) later(() => setStep((s) => ({ ...s, ko: true })), 2150);
    const end = lethal ? 3700 : 3050;
    later(() => setShow(false), end);
    later(() => onDone(), end + 350);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stageCls = ['cast-stage', `caster-${INFO[caster].side}`, caster];
  if (!step.release) stageCls.push('windup');
  if (step.release) stageCls.push('release');
  if (step.impact) stageCls.push('impact', 'shake');
  if (step.dmg) stageCls.push('phase-dmg');
  if (step.ko) stageCls.push('phase-ko');

  const targetCls = ['cast-actor', 'cast-target', target];
  if (step.impact) targetCls.push(caster === 'ember' ? 'burned' : 'frozen');

  const tMood = step.impact ? (lethal ? 'ko' : 'hurt') : targetTier === 'critical' ? 'hurt' : 'normal';
  const tTier = step.impact ? targetTierAfter : targetTier;

  return (
    <div className={`cast${show ? ' show' : ''}`} aria-hidden="true">
      <div className={stageCls.join(' ')} style={{ '--power': power.toFixed(2) }}>
        <div className="cast-floor" />
        <div className={`flash ${caster}`} />
        <div className="cast-banner">
          <span className="cast-by">{INFO[caster].name} unleashes</span>
          <strong className={`cast-name ${caster}`}>{INFO[caster].skill}</strong>
        </div>
        <div className={`cast-actor cast-caster ${caster}`}>
          <div className="aura" />
          <Character who={caster} mood={casterTier === 'critical' ? 'hurt' : 'normal'} tier={casterTier} anim />
          <div className="gather">
            <div className="wring" />
            {gather}
          </div>
        </div>
        <div className={targetCls.join(' ')}>
          <div className={`sigil ${caster}`}>{caster === 'ember' ? <EmberSigil /> : <FrostSigil />}</div>
          <div className="fx-back">{step.impact && fx.back}</div>
          <Character who={target} mood={tMood} tier={tTier} anim />
          <div className="fx">{step.impact && fx.front}</div>
          <div className={`dmg ${caster}`}>
            <strong>−{dmg}</strong>
            <span>{lethal ? 'Knocked out!' : kind + streakNote}</span>
          </div>
        </div>
        {lethal && <div className="ko-slam">K.O.</div>}
      </div>
    </div>
  );
}
