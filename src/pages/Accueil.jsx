import { Link } from "react-router";
import ListeArticles from "../components/ListeArticles.jsx";
import { articlesDeTest } from "../donnees-test.js";

export default function Accueil() {
  return (
    <main className="conteneur page-accueil">
      <section className="accueil-intro">
        <p className="surtitre">Culture numérique · Sénégal et ailleurs</p>
        <h1>Comprendre les technologies qui façonnent notre quotidien.</h1>
        <p>
          Des repères accessibles sur l’intelligence artificielle, le cloud et
          Python, appuyés sur des sources fiables.
        </p>
        <Link className="bouton" to="/articles">Explorer les articles</Link>
      </section>
      <section aria-labelledby="articles-recents">
        <div className="titre-section">
          <div>
            <p className="surtitre">À lire</p>
            <h2 id="articles-recents">Les articles récents</h2>
          </div>
          <Link to="/articles">Tous les articles</Link>
        </div>
        <ListeArticles articles={articlesDeTest} />
      </section>
    </main>
  );
}
