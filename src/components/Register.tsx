import { useState } from "react";
import { useAuth } from "../context/authContext";
import { Link, useNavigate } from "react-router";

const Register = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [isModerator, setIsModerator] = useState(false);
  const { register } = useAuth();
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    if (!userName || !password) {
      setError("Fyll i alla fält.");
      return;
    }
    const success = register({ userName, password, isModerator });
    if (success) {
      navigate("/");
    } else {
      setError("Användarnamn finns redan");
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
        <div className="moderator-container">
          <input
            type="checkbox"
            id="moderator"
            checked={isModerator}
            onChange={(e) => setIsModerator(e.target.checked)}
          />
          <label>Jag vill vara moderator</label>
        </div>

        <button className="auth-btn" type="submit">
          Registrera
        </button>
      </form>
      <p className="text-error">{error}</p>
      <p>
        Har du redan ett konto? <Link to="/auth">Logga in</Link>
      </p>
    </div>
  );
};
export default Register;
