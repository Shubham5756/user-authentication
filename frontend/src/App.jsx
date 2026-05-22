import { useState, useEffect } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);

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
    console.log("Login response:", data);

    // STORE TOKEN AND EMAIL
    if (data.token && data.email) {
      console.log("Storing email:", data.email);
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", data.email);
      setLoggedInUser(data.email);
      setEmail("");
      setPassword("");
    } else {
      console.log("Email not found in response:", data);
    }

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

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    setLoggedInUser(null);
    alert("Logged out successfully");
  };

  // CHECK IF USER IS ALREADY LOGGED IN
  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    if (storedEmail) {
      setLoggedInUser(storedEmail);
    }
  }, []);

  return (
    <div>
      {/* TOP BAR WITH USER INFO */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 20px",
        backgroundColor: "#f0f0f0",
        borderBottom: "1px solid #ddd"
      }}>
        <h1 style={{ margin: 0 }}>JWT Authentication</h1>
        {loggedInUser && (
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <span style={{ fontSize: "16px", fontWeight: "bold" }}> {loggedInUser}</span>
            <button onClick={logout} style={{
              padding: "8px 15px",
              backgroundColor: "#ff6b6b",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}>Logout</button>
          </div>
        )}
      </div>

      <div style={{ padding: "20px" }}>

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
      {loggedInUser && <button onClick={getProfile}>Profile</button>}
      </div>
    </div>
  );
}

export default App;
