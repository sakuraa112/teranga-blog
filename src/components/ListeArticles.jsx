import ArticleCard from "./ArticleCard.jsx";

export default function ListeArticles({ articles }) {
  if (articles.length === 0) {
    return <p className="etat-vide">Aucun article ne correspond à cette recherche.</p>;
  }

  return (
    <div className="grille-articles">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
