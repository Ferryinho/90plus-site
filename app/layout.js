import Link from 'next/link';
import { Anton, Barlow, Barlow_Condensed } from 'next/font/google';
import { SITE } from '../lib/site';
import './globals.css';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--f-title' });
const barlow = Barlow({ weight: ['500', '600', '700', '800'], subsets: ['latin'], variable: '--f-body' });
const cond = Barlow_Condensed({ weight: ['600', '700'], subsets: ['latin'], variable: '--f-cond' });

export const metadata = {
  title: { default: `${SITE.name} · ${SITE.slogan}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  icons: { icon: '/logo.png' },
};

const NAV = [
  ['/', 'Accueil'],
  ['/direct', 'Direct'],
  ['/classements', 'Classements'],
  ['/recaps', 'Récaps'],
  ['/analyses', 'Analyses'],
  ['/actus', 'Actus'],
];

export default function RootLayout({ children }) {
  const socials = [['tiktok', 'TikTok'], ['instagram', 'Instagram'], ['youtube', 'YouTube']];
  return (
    <html lang="fr" className={`${anton.variable} ${barlow.variable} ${cond.variable}`}>
      <body>
        <header className="site">
          <div className="wrap hrow">
            <Link href="/" className="brand"><img src="/logo.png" alt="" /><span>{SITE.name}</span></Link>
            <nav className="nav">
              {NAV.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="foot">
          <div className="wrap frow">
            <div><b>{SITE.name}</b><p>{SITE.slogan}. Récaps et avant-matchs en vidéo, chaque soir.</p></div>
            <div className="soc">
              {socials.map(([k, l]) => SITE.socials[k]
                ? <a key={k} href={SITE.socials[k]} target="_blank" rel="noopener">{l}</a>
                : <span key={k}>{l}</span>)}
            </div>
            <p className="src">Données des matchs : football-data.org. Aucun contenu lié aux paris sportifs.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
