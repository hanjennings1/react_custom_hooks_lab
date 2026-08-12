import { useLocalStorage } from "../hooks/useLocalStorage";

function Form() {
  // each call gives us [value, setter] backed by localStorage under that key
  const [name, setName] = useLocalStorage("name", "");
  const [serviceNumber, setServiceNumber] = useLocalStorage("serviceNumber", "");

  return (
    <>
      <form style={{ display: "flex", flexDirection: "column" }}>
        <label htmlFor="name">Name:</label>
        {/* controlled input: value comes from state, onChange updates state */}
        <input
          type="text"
          data-testid={"name"}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="service">Service Number:</label>
        <input
          type="text"
          data-testid={"service"}
          value={serviceNumber}
          onChange={(e) => setServiceNumber(e.target.value)}
        />
      </form>
      {/* now references real state instead of the undefined global */}
      <h4>{name ? `Welcome, ${name}!` : "Enter your name"}</h4>
    </>
  );
}

export default Form;