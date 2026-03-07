import logo from "../img/logo.png";

import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav>
      <div className="header-logo">
        <Link to="/">
          <img src={logo} alt="Logo Immobilier" href="/" />
        </Link>
        <h1>Bienvenue sur notre site immobilier !</h1>
      </div>
      <ul>
        <li>
          <Link to="/">Nos biens</Link>
        </li>
        <li>
          <Link to="/add">Ajouter un bien</Link>
        </li>
        <li>
          <Link to="/fav">Favoris</Link>
        </li>
      </ul>
    </nav>
  );
}

export { NavBar };
