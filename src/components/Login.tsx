import { useState } from "react";
import { useAuth } from "../context/authContext";
import { Link, useNavigate } from "react-router";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    if (!userName || !password) {
      setError("Fyll i alla fält.");
      return;
    }
    const success = login(userName, password);
    if (success) {
      navigate("/"); // Endast om login lyckas
    } else {
      setError("Fel användarnamn eller lösenord");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={userName}
            onChange={(e) => setUserName(e.target.value.trim().toLowerCase())}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value.trim())}
            required
          />
        </div>
        <button className="auth-btn" type="submit">
          Logga in
        </button>
      </form>
      <p className="text-error">{error}</p>
      <p>
        Har du inget konto? <Link to="/auth/register">Registrera</Link>
      </p>
    </div>
  );
};
export default Login;
