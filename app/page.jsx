'use client';
import dynamic from 'next/dynamic';

// The game uses random particles and a coin flip, so it renders in the browser only.
const Game = dynamic(() => import('@/components/Game'), {
  ssr: false,
  loading: () => <div className="loading">Loading the arena…</div>,
});

export default function Page() {
  return <Game />;
}
