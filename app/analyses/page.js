import { getArticles } from '../../lib/content';
import ArticleCard from '../../components/ArticleCard';

export const metadata = { title: 'Analyses' };

export default function Page() {
  const list = getArticles('analyse');
  return (
    <div className="wrap page">
      <h1 className="ttl">Analyses</h1>
      <p className="lead">Les analyses d'avant-match : forme, chiffres clés et histoires à suivre, sans pronostic.</p>
      <div className="grid">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
    </div>
  );
}
