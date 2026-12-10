import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function NavBar() {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav>
      {isAuthenticated && (
        <>
          <Link to="/dashboard">Tableau de bord</Link>
          <Link to="/reports">Signalements</Link>

          <button onClick={handleLogout}>
            Déconnexion
          </button>
        </>
      )}
    </nav>
  );
}

export default NavBar;