import { getArticles } from '../../lib/content';
import ArticleCard from '../../components/ArticleCard';

export const metadata = { title: 'Actus' };

export default function Page() {
  const list = getArticles('actu');
  return (
    <div className="wrap page">
      <h1 className="ttl">Actus</h1>
      <p className="lead">Les infos du moment : blessures, retours, coachs et records.</p>
      <div className="grid">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
    </div>
  );
}
