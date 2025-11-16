import { useState } from "react";
import axios from "axios";

const Login = ({ setLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/login", { email, password })
      .then(res => {
        if (res.data.error) {
          alert(res.data.error);
          return;
        }

        localStorage.setItem("token", res.data.token);
        setLoggedIn(true);
      })
      .catch((error) => {
        const serverMessage = error?.response?.data?.error || error.message || "Login failed";
        alert(serverMessage);
        console.error("Login error details:", error);
      });
  };

  return (
    <form onSubmit={handleLogin} className="auth-form">
      <h2>Login</h2>

      <input type="email" placeholder="Email"
        value={email} onChange={(e) => setEmail(e.target.value)} required />

      <input type="password" placeholder="Password"
        value={password} onChange={(e) => setPassword(e.target.value)} required />

      <button type="submit" className="auth-btn">Login</button>
    </form>
  );
};

export default Login;
