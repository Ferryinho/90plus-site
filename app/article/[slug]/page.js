import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticles, getArticle, TYPES } from '../../../lib/content';
import { TEAMS } from '../../../lib/teams';
import Crest from '../../../components/Crest';
import ArticleCard from '../../../components/ArticleCard';

export const generateStaticParams = () => getArticles().map((a) => ({ slug: a.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const a = getArticle((await params).slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function Article({ params }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const t = TYPES[a.type];
  const others = getArticles(a.type).filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <div className="wrap page">
      <article className="art">
        <Link className="more" href={t.href}>{t.plural}</Link>
        <h1 className="ttl" style={{ marginTop: 12 }}>{a.title}</h1>
        <p className="lead">{a.when}{a.league ? ` · ${a.league}` : ''}</p>
        {(a.matches || a.affiches) && (
          <div className="scores">
            {(a.matches || a.affiches).map((m, i) => (
              <div className="score" key={i}>
                <span className="t h"><span>{TEAMS[m.h]}</span><Crest k={m.h} size={48} /></span>
                <span className="s">{m.s || 'VS'}</span>
                <span className="t"><Crest k={m.a} size={48} /><span>{TEAMS[m.a]}</span></span>
                {m.w && <small>{m.w}</small>}
              </div>
            ))}
          </div>
        )}
        <div className="body" dangerouslySetInnerHTML={{ __html: a.html }} />
        {a.video && <a className="btn" href={a.video} target="_blank" rel="noopener">Voir la vidéo</a>}
      </article>
      {others.length > 0 && (
        <section className="sec">
          <div className="sechead"><h2>À lire aussi</h2></div>
          <div className="grid">{others.map((x) => <ArticleCard key={x.slug} a={x} />)}</div>
        </section>
      )}
    </div>
  );
}
