import "../styles/Login.css";
import axios from "axios";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login/", {
        email,
        password,
      });
      alert("Login Successful");
      console.log(res.data);
    } catch (err) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="container">
      <div className="left">
        <h1>Welcome to Website</h1>
        <p>Login to continue your journey</p>
      </div>

      <div className="right">
        <form onSubmit={handleLogin}>
          <h2>User Login</h2>

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button>Login</button>
        </form>
      </div>
    </div>
  );
}

