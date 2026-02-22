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
          <a href="/">Nos biens</a>
        </li>
        <li>
          <a href="/add">Ajouer un bien</a>
        </li>
        <li>
          <a href="">Favoris</a>
        </li>
      </ul>
    </nav>
  );
}

export { NavBar };
