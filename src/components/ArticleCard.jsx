import { Link } from "react-router";

export default function ArticleCard({ article }) {
  const extrait = article.body
    .split("\n\n")
    .find((paragraphe) => !paragraphe.startsWith("Source :"))
    ?.slice(0, 190);

  return (
    <article className="carte-article">
      <h3>{article.title}</h3>
      <p>{extrait}{extrait?.length === 190 ? "…" : ""}</p>
      <Link className="bouton secondaire" to={`/articles/${article.id}`}>
        Lire l’article
      </Link>
    </article>
  );
}
