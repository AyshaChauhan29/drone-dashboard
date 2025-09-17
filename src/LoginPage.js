// LoginPage.js
import React, { useState } from "react";

function LoginPage({ onLogin }) {
  const [role, setRole] = useState("Operator");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add simple password/role validation if needed
    onLogin();
  };

  return (
    <div style={{ background: "linear-gradient(green, white)", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
      <h2>Drone Rescue Dashboard Login</h2>
      <form onSubmit={handleSubmit}>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option>Operator</option>
          <option>Supervisor</option>
          <option>Technician</option>
        </select>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ marginTop: "10px" }}
        />
        <button type="submit" style={{ marginTop: "10px", background: "green", color: "white" }}>Login</button>
      </form>
    </div>
  );
}

export default LoginPage;
