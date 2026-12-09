import { Link } from "react-router";

function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link>
      {" | "}
      <Link to="/">Blog</Link>
    </nav>
  );
}

export default Navbar;