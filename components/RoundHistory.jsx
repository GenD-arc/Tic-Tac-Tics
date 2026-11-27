'use client';
import Character from './Character';
import { INFO } from '@/lib/config';

export default function RoundHistory({ history }) {
  return (
    <section className="history" aria-label="Round history">
      <h2>Rounds</h2>
      <ul className="chips">
        {history.map((h, k) => {
          if (h.draw) {
            const label = `Round ${h.round}: draw, both skills fizzled`;
            return (
              <li key={k} className="chip draw" aria-label={label} title={label}>
                Draw
              </li>
            );
          }
          const label = `Round ${h.round}: ${INFO[h.winner].name}’s ${INFO[h.winner].skill}, ${h.dmg} damage (${h.kind})`;
          return (
            <li key={k} className={`chip ${h.winner}`} aria-label={label} title={label}>
              <span className="mini">
                <Character who={h.winner} />
              </span>
              <span>−{h.dmg}</span>
            </li>
          );
        })}
      </ul>
      {history.length === 0 && <p className="chips-empty">Each finished round shows up here.</p>}
    </section>
  );
}
