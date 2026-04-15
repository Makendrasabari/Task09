import { useContext } from "react";
import { FormContext } from "../context/FormContext";

function Fields() {
  const { formData, handleChange } = useContext(FormContext);

  return (
    <div className="fields">
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={formData.password}
        onChange={handleChange}
      />
    </div>
  );
}

export default Fields;