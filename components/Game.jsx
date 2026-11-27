'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Ambient from './Ambient';
import Hud from './Hud';
import Fighter from './Fighter';
import Board from './Board';
import CastCinematic from './CastCinematic';
import VictoryScreen from './VictoryScreen';
import RoundHistory from './RoundHistory';
import HowToPlay, { Logo } from './HowToPlay';
import useTimers from '@/hooks/useTimers';
import useReducedMotion from '@/hooks/useReducedMotion';
import { CONFIG, INFO, PLAYERS } from '@/lib/config';
import { chargeOf, coinFlip, damageFor, findWin, other, tierOf } from '@/lib/game';

const FULL_HP = { ember: CONFIG.maxHp, frost: CONFIG.maxHp };
const NO_STREAK = { ember: 0, frost: 0 };
const EMPTY = () => Array(9).fill(null);

export default function Game() {
  const reduced = useReducedMotion();
  const speed = reduced ? 0.35 : 1;
  const { later, clear } = useTimers(speed);

  const [hp, setHp] = useState(FULL_HP);
  const [streak, setStreak] = useState(NO_STREAK);
  const [round, setRound] = useState(1);
  const [roundSeq, setRoundSeq] = useState(0);
  const [board, setBoard] = useState(EMPTY);
  const [turn, setTurn] = useState('ember');
  const [phase, setPhase] = useState('play'); // play | casting | roundover | matchover
  const [status, setStatus] = useState({ main: '', sub: '', who: null, reveal: false, id: 0 });
  const [win, setWin] = useState(null); // { line, p }
  const [settled, setSettled] = useState(false);
  const [fullCharge, setFullCharge] = useState(null);
  const [history, setHistory] = useState([]);
  const [cast, setCast] = useState(null);
  const [victory, setVictory] = useState(null);
  const [reactions, setReactions] = useState({ ember: null, frost: null });
  const [fizzle, setFizzle] = useState(null);
  const [hits, setHits] = useState({ ember: 0, frost: 0 });
  const [helpOpen, setHelpOpen] = useState(false);

  const helpBtn = useRef(null);
  const nextBtn = useRef(null);
  const statusId = useRef(0);

  const say = useCallback((main, sub, who, reveal = false) => {
    statusId.current += 1;
    setStatus({ main, sub, who, reveal, id: statusId.current });
  }, []);

  /* ---------- Round flow ---------- */
  const startRound = useCallback(
    (r) => {
      const first = coinFlip();
      setBoard(EMPTY());
      setTurn(first);
      setPhase('play');
      setWin(null);
      setSettled(false);
      setFullCharge(null);
      setRound(r);
      setRoundSeq((s) => s + 1);
      say(`${INFO[first].name} moves first`, `Coin flip for round ${r}`, first, true);
    },
    [say]
  );

  useEffect(() => {
    startRound(1);
  }, [startRound]);

  const play = (i) => {
    if (phase !== 'play' || board[i]) return;
    const p = turn;
    const nb = board.slice();
    nb[i] = p;
    setBoard(nb);

    const line = findWin(nb, p);
    if (line) return onCharged(p, line);
    if (nb.every(Boolean)) return onDraw();

    const n = other(p);
    setTurn(n);
    say(`${INFO[n].name}’s move`, `Line up three to charge ${INFO[n].skill}`, n);
  };

  const onCharged = (p, line) => {
    const target = other(p);
    const dmg = damageFor(streak[p], line.kind); // streak before this win
    const hpAfter = Math.max(0, hp[target] - dmg);
    setPhase('casting');
    setWin({ line, p });
    setFullCharge(p);
    say(`${INFO[p].name} is fully charged!`, `${INFO[p].skill} incoming`, p);
    const data = {
      caster: p,
      target,
      dmg,
      kind: line.kind,
      hpBefore: hp[target],
      hpAfter,
      lethal: hpAfter === 0,
      power: Math.min(2.6, dmg / CONFIG.damageLine),
      casterTier: tierOf(hp[p]),
      targetTier: tierOf(hp[target]),
      targetTierAfter: tierOf(hpAfter),
      streakAfter: streak[p] + 1,
      streakNote: streak[p] ? `, ${streak[p] + 1}-win streak` : '',
      round,
    };
    later(() => setCast(data), 950);
  };

  const onDraw = () => {
    setPhase('roundover');
    setHistory((h) => [...h, { draw: true, round }]);
    const id = Date.now();
    setFizzle(id);
    later(() => setFizzle(null), 1200);
    say('Both skills fizzle out', 'No damage this round. Streaks carry over.', null);
  };

  const applyHit = (c) => {
    setCast(null);
    setHp((h) => ({ ...h, [c.target]: c.hpAfter }));
    setStreak((s) => ({ ...s, [c.caster]: c.streakAfter, [c.target]: 0 }));
    setHistory((h) => [...h, { winner: c.caster, dmg: c.dmg, kind: c.kind, round: c.round }]);
    setSettled(true);
    setFullCharge(null);
    setHits((h) => ({ ...h, [c.target]: h[c.target] + 1 }));

    const type = c.caster === 'ember' ? 'burned' : 'chilled';
    setReactions((r) => ({ ...r, [c.target]: { type, id: Date.now() } }));
    later(() => setReactions((r) => ({ ...r, [c.target]: null })), 2000);

    if (c.lethal) {
      setPhase('matchover');
      say(`${INFO[c.target].name} is knocked out!`, `${INFO[c.caster].skill} lands for ${c.dmg}`, c.caster);
      later(() => setVictory({ winner: c.caster, loser: c.target, round: c.round }), 1400);
    } else {
      setPhase('roundover');
      say(
        `${INFO[c.caster].skill} hits ${INFO[c.target].name} for ${c.dmg}`,
        c.streakAfter > 1 ? `${INFO[c.caster].name} is on a ${c.streakAfter}-win streak` : `${INFO[c.target].name} has ${c.hpAfter} HP left`,
        c.caster
      );
    }
  };

  const nextRound = () => phase === 'roundover' && startRound(round + 1);
  const restartRound = () => phase === 'play' && startRound(round);
  const newMatch = () => {
    clear();
    setHp(FULL_HP);
    setStreak(NO_STREAK);
    setHistory([]);
    setCast(null);
    setVictory(null);
    setReactions({ ember: null, frost: null });
    setFizzle(null);
    startRound(1);
  };

  // Move keyboard focus to "Next round" when it appears
  useEffect(() => {
    if (phase !== 'roundover') return;
    const t = setTimeout(() => nextBtn.current?.focus({ preventScroll: true }), 60);
    return () => clearTimeout(t);
  }, [phase]);

  /* ---------- Derived view state ---------- */
  const tiers = { ember: tierOf(hp.ember), frost: tierOf(hp.frost) };
  const moodOf = (p) => {
    if (tiers[p] === 'ko') return 'ko';
    if (phase === 'matchover') return 'happy';
    if (tiers[p] === 'critical') return 'hurt';
    return 'normal';
  };
  const moods = { ember: moodOf('ember'), frost: moodOf('frost') };
  const playing = phase === 'play';

  const fighterProps = (p) => {
    const charge = chargeOf(board, p);
    let level = playing ? charge.count : 0;
    if (phase === 'casting' && fullCharge === p) level = 3;
    return {
      p,
      hp: hp[p],
      mood: moods[p],
      tier: tiers[p],
      active: playing && turn === p,
      waiting: playing && turn !== p,
      charge,
      chargeLevel: level,
      streak: streak[p],
      hot: playing && charge.count === 2,
      full: phase === 'casting' && fullCharge === p,
      reaction: reactions[p],
      fizzle,
    };
  };

  const closeHelp = () => {
    setHelpOpen(false);
    helpBtn.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <Ambient hp={hp} tiers={tiers} />

      <div className="arena">
        <div className="topbar">
          <h1 className="title">
            <span className="logo" aria-label="Tic-Tac-Tics">
              <span aria-hidden="true">
                <Logo />
              </span>
            </span>
            <span className="tagline">
              <b>Ember</b> vs <i>Frost</i>
            </span>
          </h1>
          <button
            ref={helpBtn}
            className="help-btn"
            type="button"
            aria-label="How to play"
            aria-haspopup="dialog"
            onClick={() => setHelpOpen(true)}
          >
            ?
          </button>
        </div>

        <Hud hp={hp} streak={streak} hits={hits} moods={moods} tiers={tiers} round={round} roundSeq={roundSeq} />

        <main className="stage">
          <Fighter {...fighterProps('ember')} />

          <div className="status" aria-live="polite">
            <div key={status.id} className={status.reveal ? 'reveal' : ''}>
              <p className={`status-main${status.who ? ' ' + status.who : ''}`}>{status.main}</p>
              <p className="status-sub">{status.sub}</p>
            </div>
          </div>

          <Fighter {...fighterProps('frost')} />

          <Board board={board} turn={turn} phase={phase} win={win} settled={settled} reduced={reduced} onPlay={play} />

          <div className="controls">
            {phase === 'roundover' && (
              <button ref={nextBtn} className="btn btn-primary btn-next" type="button" onClick={nextRound}>
                Next round
              </button>
            )}
            {(phase === 'play' || phase === 'casting') && (
              <button className="btn" type="button" onClick={restartRound} disabled={phase !== 'play'}>
                Restart round
              </button>
            )}
            <button className="btn" type="button" onClick={newMatch} disabled={phase === 'casting'}>
              New match
            </button>
          </div>

          <RoundHistory history={history} />
        </main>
      </div>

      {cast && <CastCinematic key={`${cast.round}-${cast.caster}`} cast={cast} speed={speed} onDone={() => applyHit(cast)} />}
      {victory && <VictoryScreen {...victory} onNewMatch={newMatch} />}
      <HowToPlay open={helpOpen} onClose={closeHelp} />
    </>
  );
}
