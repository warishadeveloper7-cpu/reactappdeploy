import Greeting from "./Greeting";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🚀 My First React App</h1>
      <p>Welcome! This is a simple React application.</p>

      {/* Using Greeting component */}
      <Greeting name="Ali" />
      <Greeting name="Warisha" />

      <button
        style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer" }}
        onClick={() => alert("You clicked the button!")}
      >
        Click Me
      </button>
    </div>
  );
}

export default App;
