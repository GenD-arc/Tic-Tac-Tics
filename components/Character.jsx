'use client';
import { memo } from 'react';

const EmberArt = memo(function EmberArt() {
  return (
    <svg className="char-svg" viewBox="0 0 100 100" aria-hidden="true">
      <g className="e-size">
        <g className="e-flick-back">
          <path
            className="e-back"
            d="M52 2 C64 22 86 34 83 62 C80 84 64 94 50 94 C36 94 19 84 17 62 C16 44 30 38 34 20 C40 31 45 34 47 37 C46 26 48 14 52 2 Z"
            fill="#E2401A"
            opacity=".6"
          />
        </g>
        <g className="e-flick">
          <path
            d="M50 8 C60 26 80 36 78 62 C76 82 63 92 50 92 C37 92 24 82 22 62 C21 46 33 40 37 24 C42 34 46 37 48 40 C47 30 47 19 50 8 Z"
            fill="#FF6A2B"
            stroke="#7A2308"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <g className="e-core">
            <path d="M50 44 C60 54 66 62 64 72 C62 82 56 87 50 87 C43 87 36 82 36 72 C36 63 45 58 50 44 Z" fill="#FFC93C" />
          </g>
          <g className="face f-normal" stroke="#3A1204" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <g className="eyes">
              <circle cx="43" cy="68" r="3.5" fill="#3A1204" stroke="none" />
              <circle cx="57" cy="68" r="3.5" fill="#3A1204" stroke="none" />
            </g>
            <path d="M38 61 L46 64 M62 61 L54 64" />
            <path d="M45 76 Q50 80 55 76" />
          </g>
          <g className="face f-hurt" stroke="#3A1204" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M40 65 L45 68 L40 71 M60 65 L55 68 L60 71" />
            <path d="M44 79 Q47 76 50 79 Q53 82 56 79" />
          </g>
          <g className="face f-ko" stroke="#3A1204" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M40 65 L46 71 M46 65 L40 71 M54 65 L60 71 M60 65 L54 71" />
            <ellipse cx="50" cy="79" rx="3" ry="3.5" fill="#3A1204" stroke="none" />
          </g>
          <g className="face f-happy" stroke="#3A1204" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M39 69 Q43 63 47 69 M53 69 Q57 63 61 69" />
            <path d="M43 75 Q50 86 57 75 Z" fill="#3A1204" />
          </g>
          <path className="sweat" d="M71 42 Q75 49 71 51 Q67 49 71 42 Z" fill="#BFE9FF" stroke="#1F6E9C" strokeWidth="1.5" />
        </g>
      </g>
    </svg>
  );
});

const FrostArt = memo(function FrostArt() {
  return (
    <svg className="char-svg" viewBox="0 0 100 100" aria-hidden="true">
      <ellipse className="puddle" cx="52" cy="90" rx="34" ry="5" fill="#9EDCF7" opacity=".75" />
      <g className="f-size">
        <g className="f-bob">
          <rect x="18" y="24" width="64" height="60" rx="14" fill="#A8E6FF" stroke="#1F6E9C" strokeWidth="3" />
          <rect x="27" y="32" width="8" height="20" rx="4" fill="#FFFFFF" opacity=".85" />
          <circle cx="31" cy="58" r="2.5" fill="#FFFFFF" opacity=".85" />
          <path d="M70 83 Q69 92 74 92 Q79 92 77 83 Z" fill="#A8E6FF" stroke="#1F6E9C" strokeWidth="2" strokeLinejoin="round" />
          <path className="crack1" d="M72 26 L65 36 L71 41 L63 50" stroke="#1F6E9C" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path className="crack2" d="M22 70 L30 66 L28 76 L36 80" stroke="#1F6E9C" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <g className="face f-normal">
            <g className="eyes">
              <circle cx="44" cy="54" r="4.5" fill="#12304A" />
              <circle cx="62" cy="54" r="4.5" fill="#12304A" />
              <circle cx="45.5" cy="52.5" r="1.5" fill="#FFFFFF" />
              <circle cx="63.5" cy="52.5" r="1.5" fill="#FFFFFF" />
            </g>
            <ellipse cx="38" cy="64" rx="4" ry="2.5" fill="#FF9EB8" opacity=".75" />
            <ellipse cx="68" cy="64" rx="4" ry="2.5" fill="#FF9EB8" opacity=".75" />
            <path d="M47 66 Q53 71 59 66" stroke="#12304A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
          <g className="face f-hurt" stroke="#12304A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M40 51 L46 54 L40 57 M66 51 L60 54 L66 57" />
            <path d="M46 68 Q49.5 65 53 68 Q56.5 71 60 68" />
          </g>
          <g className="face f-ko" stroke="#12304A" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M40 50 L48 58 M48 50 L40 58 M58 50 L66 58 M66 50 L58 58" />
            <ellipse cx="53" cy="67" rx="3" ry="3.5" fill="#12304A" stroke="none" />
          </g>
          <g className="face f-happy" stroke="#12304A" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M40 56 Q44 49 48 56 M58 56 Q62 49 66 56" />
            <path d="M46 63 Q53 75 60 63 Z" fill="#12304A" />
            <ellipse cx="37" cy="62" rx="4" ry="2.5" fill="#FF9EB8" stroke="none" opacity=".75" />
            <ellipse cx="69" cy="62" rx="4" ry="2.5" fill="#FF9EB8" stroke="none" opacity=".75" />
          </g>
        </g>
      </g>
      <circle className="drop" cx="74" cy="94" r="2.4" fill="#9EDCF7" />
      <path className="twinkle" d="M86 8 L86 20 M80 14 L92 14" stroke="#DFF6FF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
});

/**
 * who: 'ember' | 'frost'
 * mood: 'normal' | 'hurt' | 'ko' | 'happy'
 * tier: 'healthy' | 'wounded' | 'critical' | 'ko'
 * anim: turn on idle animations
 */
export default function Character({ who, mood = 'normal', tier = 'healthy', anim = false, className = '' }) {
  return (
    <div
      className={`char${anim ? ' anim' : ''}${className ? ' ' + className : ''}`}
      data-who={who}
      data-mood={mood}
      data-tier={tier}
    >
      {who === 'ember' ? <EmberArt /> : <FrostArt />}
    </div>
  );
}
