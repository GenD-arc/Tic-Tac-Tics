'use client';
import { useEffect, useRef } from 'react';
import Character from './Character';
import { CONFIG } from '@/lib/config';

const Mini = ({ who, mood = 'normal', tier = 'healthy' }) => (
  <span className="mini">
    <Character who={who} mood={mood} tier={tier} />
  </span>
);

const TierCard = ({ name, range, mood, tier }) => (
  <div className="help-tier">
    <div className="pair">
      <Mini who="ember" mood={mood} tier={tier} />
      <Mini who="frost" mood={mood} tier={tier} />
    </div>
    <strong>{name}</strong>
    <span>{range}</span>
  </div>
);

export function Logo() {
  return (
    <>
      Tic-
      <span className="logo-tactics">
        <span className="t-tac">Tac-</span>
        <span className="t-tics">Tics</span>
      </span>
    </>
  );
}

export default function HowToPlay({ open, onClose }) {
  const dlg = useRef(null);
  const body = useRef(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
      if (body.current) body.current.scrollTop = 0;
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  const onBackdrop = (e) => {
    const r = dlg.current.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose();
  };

  const C = CONFIG;
  const pct = Math.round((C.streakMultiplier - 1) * 100);

  return (
    <dialog ref={dlg} className="help" aria-labelledby="help-title" onClose={onClose} onClick={onBackdrop}>
      <div className="help-head">
        <h2 id="help-title">
          How to play <Logo />
        </h2>
        <button className="help-close" type="button" aria-label="Close how to play" onClick={onClose}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 4 L16 16 M16 4 L4 16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="help-body" ref={body}>
        <section>
          <h3>The goal</h3>
          <p>
            In Tic-Tac-Tics, tic-tac-toe is a race to charge your skill. Line up three of your marks in a row, column or
            diagonal and your skill is <b>fully charged</b>. Your character casts it on the other one right away. Knock their
            HP down to 0 to win the match.
          </p>
          <div className="help-duel">
            <div className="help-fighter">
              <Mini who="ember" />
              <div>
                <strong className="hl-ember">Ember</strong>
                <span>Casts Inferno Burst</span>
              </div>
            </div>
            <div className="help-fighter">
              <Mini who="frost" />
              <div>
                <strong className="hl-frost">Frost</strong>
                <span>Casts Glacier Spike</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3>Taking turns</h3>
          <p>
            Each round starts with a <b>coin flip</b> to decide who moves first. Then players take turns placing one mark on
            any empty square.
          </p>
        </section>

        <section>
          <h3>Charging your skill</h3>
          <p>
            The meter under each character shows their best line so far: how many of their marks sit in any single row,
            column or diagonal. Lines the other player has blocked still count toward the meter. The glow behind a character
            grows as their meter fills.
          </p>
          <div className="help-demo">
            <div className="segs ember" style={{ display: 'grid' }}>
              <i className="on" style={{ background: 'var(--ember-hot)', borderColor: 'var(--ember-hot)' }} />
              <i className="on" style={{ background: 'var(--ember-hot)', borderColor: 'var(--ember-hot)' }} />
              <i />
            </div>
            <span className="help-demo-label">2 of 3: one more and it fires. The meter pulses at this point.</span>
          </div>
          <p>
            The line under the meter, like <b>Diagonal: {C.damageDiagonal} dmg</b>, previews how hard that line would hit if
            you complete it.
          </p>
        </section>

        <section>
          <h3>Damage</h3>
          <p>
            Every character starts with <b>{C.maxHp} HP</b>. A row or column hits for <b>{C.damageLine}</b>, a diagonal for{' '}
            <b>{C.damageDiagonal}</b>. Each win in a row adds <b>{pct}%</b> on top of the last hit, rounded to the nearest
            whole number. Bigger hits get bigger spell effects.
          </p>
          <div className="table-scroll">
            <table className="dmg-table">
              <thead>
                <tr>
                  <th scope="col">Streak</th>
                  <th scope="col">Row or column</th>
                  <th scope="col">Diagonal</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3].map((k) => {
                  const m = Math.pow(C.streakMultiplier, k);
                  return (
                    <tr key={k}>
                      <td>{k === 0 ? 'First win' : `${k + 1} wins in a row`}</td>
                      <td>{Math.round(C.damageLine * m)}</td>
                      <td>{Math.round(C.damageDiagonal * m)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 10 }}>
            A streak only resets when the <b>other character wins</b> a round. Draws keep it going. If a hit is bigger than
            the HP left, the full number still shows and the bar stops at 0.
          </p>
        </section>

        <section>
          <h3>How HP shows on the characters</h3>
          <p>
            As HP drops, Ember’s flame shrinks and sputters into smoke, and Frost cracks and starts to melt into a puddle.
            The arena glow and drifting embers or snow on each side fade with that character’s HP.
          </p>
          <div className="help-tiers">
            <TierCard name="Healthy" range={`Above ${C.woundedHp} HP`} mood="normal" tier="healthy" />
            <TierCard name="Wounded" range={`${C.woundedHp} HP or less`} mood="normal" tier="wounded" />
            <TierCard name="Critical" range={`${C.lowHp} HP or less`} mood="hurt" tier="critical" />
            <TierCard name="Knocked out" range="0 HP" mood="ko" tier="ko" />
          </div>
          <p style={{ marginTop: 10 }}>At critical HP the bar turns red and flashes, and that side of the screen pulses red.</p>
        </section>

        <section>
          <h3>Draws</h3>
          <p>
            If the board fills up with no line, both skills fizzle out. Nobody takes damage and both streaks carry over to
            the next round.
          </p>
        </section>

        <section>
          <h3>Reading the screen</h3>
          <ul>
            <li>
              <b>HP bars</b> sit across the top, marked every 10%. When a hit lands, a white trail shows how much was just
              lost.
            </li>
            <li>
              <b>Streak badge</b> under a bar shows the current streak and the range of that player’s next hit.
            </li>
            <li>
              <b>Round history</b> under the board lists every finished round with its damage, or “Draw.”
            </li>
            <li>On the board, a faint preview of the current player shows on the square you hover over or select.</li>
          </ul>
        </section>

        <section>
          <h3>Buttons</h3>
          <ul>
            <li>
              <b>Restart round</b> clears the board mid-round and flips the coin again. HP and streaks stay as they are.
            </li>
            <li>
              <b>Next round</b> appears after a skill lands or fizzles.
            </li>
            <li>
              <b>New match</b> resets both characters to full HP, clears streaks and history, and starts again from round 1.
            </li>
            <li>Buttons are locked while a skill animation is playing.</li>
          </ul>
        </section>

        <section>
          <h3>Keyboard</h3>
          <p>
            Use <span className="kbd">Tab</span> to reach the board, the <span className="kbd">←</span>{' '}
            <span className="kbd">↑</span> <span className="kbd">→</span> <span className="kbd">↓</span> arrow keys to move
            between squares, and <span className="kbd">Enter</span> or <span className="kbd">Space</span> to place a mark.{' '}
            <span className="kbd">Esc</span> closes this guide.
          </p>
        </section>
      </div>
    </dialog>
  );
}
