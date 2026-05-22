import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // REGISTER
  const registerUser = async () => {
    const response = await fetch("http://localhost:5000/register", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();
    console.log(data);
    alert(data.message);
  };

  // LOGIN
  const loginUser = async () => {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();
    console.log(data);

    // STORE TOKEN
    localStorage.setItem("token", data.token);

    alert(data.message);
  };

  // PROTECTED API
  const getProfile = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:5000/profile", {
      method: "GET",

      headers: {
        authorization: token,
      },
    });

    const data = await response.json();

    console.log(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>JWT Authentication</h1>

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={registerUser}>Register</button>
      { "  " }
      <button onClick={loginUser}>Login</button>
      { "  " }
      <button onClick={getProfile}>Profile</button>
    </div>
  );
}

export default App;
