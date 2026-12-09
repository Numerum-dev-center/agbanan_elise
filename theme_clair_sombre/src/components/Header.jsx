import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Header() {
    const {theme, toggleTheme} = useContext(ThemeContext);

  return (
    <header>
      <h1>Mon application</h1>
      <p>Thème actuel : {theme}</p>
      <button onClick={toggleTheme}>
        Changer de thème
      </button>
    </header>
  );
}

export default Header;