import { Link } from "react-router";

function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link>
      {" | "}
      <Link to="/about">À propos</Link>
      {" | "}
      <Link to="/contact">Contact</Link>
      {" | "}
      <Link to="/login">Connexion</Link>
    </nav>
  );
}

export default Navbar;