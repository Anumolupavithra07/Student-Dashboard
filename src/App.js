import React from "react";

// Functional Component using props
function Welcome(props) {
  return <h2>Welcome, {props.name}!</h2>;
}

// Main App component rendering multiple Welcome components
function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Student Dashboard</h1>
      <Welcome name="Deepak" />
      <Welcome name="Pavithra" />
      <Welcome name="Rahul" />
      <Welcome name="Ananya" />
    </div>
  );
}

export default App;