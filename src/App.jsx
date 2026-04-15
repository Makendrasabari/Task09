import { useState } from "react";
import { FormContext } from "./context/FormContext";
import Form from "./components/Form";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [theme, setTheme] = useState("light");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <FormContext.Provider
      value={{ formData, handleChange, theme, toggleTheme }}
    >
      <div className={`app ${theme}`}>
        <Form />
      </div>
    </FormContext.Provider>
  );
}

export default App;