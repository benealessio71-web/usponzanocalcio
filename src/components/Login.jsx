import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Carica dinamicamente il file CSS per la pagina di login
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/styles/Login.css"; // Percorso del tuo file CSS
    document.head.appendChild(link);

    return () => {
      // Rimuovi il file CSS quando il componente viene smontato
      document.head.removeChild(link);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.auth) {
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      } else {
        setError("Username o password non corretti");
      }
    } catch (error) {
      setError("Si è verificato un errore. Riprova più tardi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="background-overlay">
        <h1 className="team-name">US Ponzano Calcio</h1>
      </div>
      <div className="login-card">
        <h2>Accedi</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Inserisci il tuo username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Inserisci la tua password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" disabled={isLoading} className="login-button">
            {isLoading ? "Caricamento..." : "Accedi"}
          </button>
        </form>
        <button
          onClick={() => navigate("/")} // Naviga alla home
          className="back-to-home"
        >
          Torna alla Home
        </button>
      </div>
    </div>
  );
};

export default Login;
