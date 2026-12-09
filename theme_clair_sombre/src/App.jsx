import { useState } from "react";
import { ThemeContext } from "./context/ThemeContext";
import Header from "./components/Header";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((ancienTheme) =>
      ancienTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Header />
    </ThemeContext.Provider>
  );
}

export default App;