import { useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Simulation d'une connexion réussie
    navigate("/about");
  };

  return (
    <div>
      <h1>Connexion</h1>

      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="email">Adresse email</label>
          <input type="email" id="email" required />
        </div>

        <div>
          <label htmlFor="password">Mot de passe</label>
          <input type="password" id="password" required />
        </div>

        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}

export default Login;