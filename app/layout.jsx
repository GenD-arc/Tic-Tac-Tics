import '@fontsource/rubik/500.css';
import '@fontsource/rubik/700.css';
import '@fontsource/rubik/800.css';
import '@fontsource/rubik/800-italic.css';
import '@fontsource/black-ops-one/400.css';
import './globals.css';

export const metadata = {
  title: 'Tic-Tac-Tics: Ember vs Frost',
  description:
    'Tic-tac-toe with a twist. Line up three to charge your skill, then blast your rival with Inferno Burst or Glacier Spike.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#E6ECF3' },
    { media: '(prefers-color-scheme: dark)', color: '#0C1118' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
