import Link from 'next/link';
import { TYPES } from '../lib/content';
import Crest from './Crest';

export default function ArticleCard({ a, big = false }) {
  const keys = (a.matches || a.affiches || []).flatMap((m) => [m.h, m.a]).slice(0, 6);
  return (
    <Link href={`/article/${a.slug}`} className={`card${big ? ' big' : ''}`}>
      <div className="cardtop">
        <span className={`tag t-${a.type}`}>{TYPES[a.type]?.label}</span>
        <span className="when">{a.when}</span>
      </div>
      {keys.length > 0 && <div className="crests">{keys.map((k, i) => <Crest key={i} k={k} size={big ? 52 : 40} />)}</div>}
      <h3>{a.title}</h3>
      {a.excerpt && <p>{a.excerpt}</p>}
    </Link>
  );
}
