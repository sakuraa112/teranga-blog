import { useState } from "react";
import BarreRecherche from "../components/BarreRecherche.jsx";
import ListeArticles from "../components/ListeArticles.jsx";
import { articlesDeTest } from "../donnees-test.js";

export default function Articles() {
  const [recherche, setRecherche] = useState("");
  const terme = recherche.trim().toLocaleLowerCase("fr");
  const articlesFiltres = articlesDeTest.filter((article) =>
    `${article.title} ${article.body}`.toLocaleLowerCase("fr").includes(terme),
  );

  return (
    <main className="conteneur page-articles">
      <p className="surtitre">La bibliothèque Teranga</p>
      <h1>Articles</h1>
      <p>Des explications sourcées sur l’IA, le cloud et Python.</p>
      <BarreRecherche valeur={recherche} onChangement={setRecherche} />
      <ListeArticles articles={articlesFiltres} />
    </main>
  );
}
