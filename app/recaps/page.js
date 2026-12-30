import { getArticles } from '../../lib/content';
import ArticleCard from '../../components/ArticleCard';

export const metadata = { title: 'Récaps' };

export default function Page() {
  const list = getArticles('recap');
  return (
    <div className="wrap page">
      <h1 className="ttl">Récaps</h1>
      <p className="lead">Tous mes récaps de match : scores, buteurs, moments forts et analyse d'après-match.</p>
      <div className="grid">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
    </div>
  );
}
