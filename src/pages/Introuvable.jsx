import { Link } from "react-router";

export default function Introuvable() {
  return (
    <main className="conteneur etat-vide page-introuvable">
      <p className="surtitre">Erreur 404</p>
      <h1>Cette page n’existe pas.</h1>
      <Link className="bouton" to="/">Revenir à l’accueil</Link>
    </main>
  );
}
