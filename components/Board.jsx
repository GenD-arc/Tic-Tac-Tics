'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Character from './Character';
import { INFO } from '@/lib/config';
import { rnd } from '@/lib/game';

const BEAM_COLOR = { ember: '#FF8A4C', frost: '#7FD6FF' };

export default function Board({ board, turn, phase, win, settled, reduced, onPlay }) {
  const boardRef = useRef(null);
  const cellRefs = useRef([]);
  const [beam, setBeam] = useState(null);
  const [fx, setFx] = useState({}); // index -> { id, p, parts }
  const beamDrawn = useRef(false);

  const locked = phase !== 'play';
  const winCells = win ? win.line.cells : [];

  // Work out the beam across the winning line from the real cell positions
  const measure = useCallback(() => {
    if (!win || !boardRef.current) return setBeam(null);
    const br = boardRef.current.getBoundingClientRect();
    const pt = (i) => {
      const r = cellRefs.current[i].getBoundingClientRect();
      return [r.left - br.left + r.width / 2, r.top - br.top + r.height / 2];
    };
    const [x1, y1] = pt(win.line.cells[0]);
    const [x2, y2] = pt(win.line.cells[2]);
    const len = Math.hypot(x2 - x1, y2 - y1);
    const ux = (x2 - x1) / len;
    const uy = (y2 - y1) / len;
    const ext = br.width * 0.07;
    setBeam({
      w: br.width,
      h: br.height,
      x1: x1 - ux * ext,
      y1: y1 - uy * ext,
      x2: x2 + ux * ext,
      y2: y2 + uy * ext,
      color: BEAM_COLOR[win.p],
    });
  }, [win]);

  useLayoutEffect(() => {
    beamDrawn.current = false;
    measure();
  }, [measure]);

  useEffect(() => {
    if (!win) return;
    const onResize = () => {
      beamDrawn.current = true;
      measure();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [win, measure]);

  // Clear placement effects when the board is cleared
  useEffect(() => {
    if (board.every((v) => !v)) setFx({});
  }, [board]);

  const handleClick = (i) => {
    if (locked || board[i]) return;
    if (!reduced) {
      const id = Date.now() + i;
      const parts = Array.from({ length: 8 }, (_, k) => {
        const a = (Math.PI * 2 * k) / 8 + rnd(0, 0.3);
        const r = rnd(28, 46);
        return { '--dx': `${(Math.cos(a) * r).toFixed(0)}px`, '--dy': `${(Math.sin(a) * r).toFixed(0)}px` };
      });
      setFx((f) => ({ ...f, [i]: { id, p: turn, parts } }));
      setTimeout(() => setFx((f) => (f[i]?.id === id ? { ...f, [i]: undefined } : f)), 700);
    }
    onPlay(i);
  };

  const onKeyDown = (e, i) => {
    const map = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 };
    if (!(e.key in map)) return;
    e.preventDefault();
    let n = i + map[e.key];
    if (e.key === 'ArrowRight' && i % 3 === 2) n = i - 2;
    if (e.key === 'ArrowLeft' && i % 3 === 0) n = i + 2;
    cellRefs.current[(n + 9) % 9]?.focus();
  };

  const beamStyle = beamDrawn.current ? { animation: 'none', strokeDashoffset: 0 } : undefined;

  return (
    <div className="board-wrap">
      <div
        ref={boardRef}
        className={`board${locked ? ' locked' : ''}${settled ? ' settled' : ''}`}
        role="grid"
        aria-label="Battle board"
      >
        <svg className="beam" aria-hidden="true" viewBox={beam ? `0 0 ${beam.w} ${beam.h}` : undefined}>
          {beam && (
            <>
              <line className="glow" x1={beam.x1} y1={beam.y1} x2={beam.x2} y2={beam.y2} pathLength="1" stroke={beam.color} style={beamStyle} />
              <line className="core" x1={beam.x1} y1={beam.y1} x2={beam.x2} y2={beam.y2} pathLength="1" stroke={beam.color} style={beamStyle} />
            </>
          )}
        </svg>
        {board.map((v, i) => {
          const isWin = winCells.includes(i);
          const cls = ['cell'];
          if (v) cls.push('filled', 'own-' + v);
          if (isWin) cls.push('win', win.p);
          const f = fx[i];
          return (
            <button
              key={i}
              ref={(el) => (cellRefs.current[i] = el)}
              type="button"
              className={cls.join(' ')}
              aria-label={`Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}, ${v ? INFO[v].name : 'empty'}`}
              onClick={() => handleClick(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className="ghost">{!locked && !v && <Character who={turn} />}</span>
              <span className="slot">
                {v && (
                  <div className="mark">
                    <Character who={v} mood={isWin ? 'happy' : 'normal'} />
                  </div>
                )}
              </span>
              {f && (
                <div className={`place-fx ${f.p}`} key={f.id}>
                  <div className="pring" />
                  {f.parts.map((s, k) => (
                    <i key={k} style={s} />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
