import { Link, NavLink, Outlet } from "react-router";

export default function LayoutPrincipal() {
  return (
    <>
      <nav className="barre-nav" aria-label="Navigation principale">
        <div className="conteneur barre-navigation">
          <Link to="/" className="marque-logo">
            <img className="logo-img" src="/logo-teranga-blog.png" alt="" />
            <span>Teranga Blog</span>
          </Link>
          <div className="liens-navigation">
            <NavLink to="/" end>Accueil</NavLink>
            <NavLink to="/articles">Articles</NavLink>
          </div>
        </div>
      </nav>
      <Outlet />
      <footer className="pied-page">
        <div className="conteneur">Teranga Blog · Des idées numériques, expliquées et sourcées.</div>
      </footer>
    </>
  );
}
