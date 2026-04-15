
import { useContext } from "react";
import { FormContext } from "../context/FormContext";

function Button() {
  const { toggleTheme, theme } = useContext(FormContext);

  return (
    <div className="buttons">
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <button type="submit">Submit</button>
    </div>
  );
}

export default Button;