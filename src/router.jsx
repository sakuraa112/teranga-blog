import { createBrowserRouter } from "react-router";
import LayoutPrincipal from "./layouts/LayoutPrincipal.jsx";
import Accueil from "./pages/Accueil.jsx";
import Article from "./pages/Article.jsx";
import Articles from "./pages/Articles.jsx";
import Introuvable from "./pages/Introuvable.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutPrincipal />,
    children: [
      { index: true, element: <Accueil /> },
      { path: "articles", element: <Articles /> },
      { path: "articles/:id", element: <Article /> },
      { path: "*", element: <Introuvable /> },
    ],
  },
], { basename: import.meta.env.BASE_URL });
