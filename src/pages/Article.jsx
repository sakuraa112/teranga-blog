import { Link, useParams } from "react-router";
import { articlesDeTest } from "../donnees-test.js";

export default function Article() {
  const { id } = useParams();
  const article = articlesDeTest.find((item) => item.id === Number(id));

  if (!article) {
    return (
      <main className="conteneur">
        <h1>Article introuvable</h1>
        <Link to="/articles">Retour aux articles</Link>
      </main>
    );
  }

  const blocs = article.body.split("\n\n");
  const blocSource = blocs.find((bloc) => bloc.startsWith("Source :")) ?? "";
  const lignesSource = blocSource.split("\n");
  const lienSource = lignesSource.find((ligne) => ligne.startsWith("Lien : "))?.slice(6);
  const dateRedaction = lignesSource.find((ligne) => ligne.startsWith("Date de rédaction : "))?.slice(20);
  const paragraphs = blocs.filter((bloc) => !bloc.startsWith("Source :"));

  return (
    <main className="conteneur page-article">
      <Link to="/articles" className="lien-retour">← Tous les articles</Link>
      <article>
        <header className="article-entete">
          <p className="surtitre">Dossier · Culture numérique</p>
          <h1>{article.title}</h1>
          {dateRedaction && <time dateTime="2026-12-01">{dateRedaction}</time>}
        </header>
        <div className="article-corps">
          {paragraphs.map((paragraphe, index) => <p key={index}>{paragraphe}</p>)}
        </div>
        <footer className="article-source">
          <h2>Source et date</h2>
          <p>{lignesSource.find((ligne) => ligne.startsWith("Source : "))?.slice(9)}</p>
          <p>{lignesSource.find((ligne) => ligne.startsWith("Date de la source : "))?.slice(20)}</p>
          {lienSource && (
            <a href={lienSource} target="_blank" rel="noreferrer">
              Consulter la source originale
            </a>
          )}
        </footer>
      </article>
    </main>
  );
}
