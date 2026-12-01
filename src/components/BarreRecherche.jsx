export default function BarreRecherche({ valeur, onChangement }) {
  return (
    <label className="barre-recherche">
      Rechercher un article
      <input
        className="champ"
        type="search"
        value={valeur}
        onChange={(event) => onChangement(event.target.value)}
        placeholder="Intelligence artificielle, cloud, Python…"
      />
    </label>
  );
}
