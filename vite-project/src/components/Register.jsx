import { useState } from "react";
import axios from "axios";

const Register = ({ setShowRegister }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/register", { username, email, password })
      .then(res => {
        if (res.data?.error) {
          alert(res.data.error);
          return;
        }
        alert("Registered Successfully ");
        setShowRegister(false);
      })
      .catch((error) => {
        const serverMessage = error?.response?.data?.error || error.message || "Registration failed";
        alert(serverMessage);
        console.error("Registration error details:", error);
      });
  };

  return (
    <form onSubmit={handleRegister} className="auth-form">
      <h2>Register</h2>

      <input type="text" placeholder="Username" required
        value={username} onChange={(e) => setUsername(e.target.value)} />

      <input type="email" placeholder="Email" required
        value={email} onChange={(e) => setEmail(e.target.value)} />

      <input type="password" placeholder="Password" required
        value={password} onChange={(e) => setPassword(e.target.value)} />

      <button type="submit" className="auth-btn">Register</button>
    </form>
  );
};

export default Register;
