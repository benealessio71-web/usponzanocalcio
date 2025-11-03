import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import classnames from "classnames";
import "./LoginPage.css";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    console.log("Invio credenziali:", { username, password }); // ✅ Debugging: Mostra credenziali inviate

    try {
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      console.log("Risposta dal server:", response); // ✅ Debugging: Mostra la risposta HTTP

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Errore sconosciuto");
      }

      const data = await response.json();
      console.log("Token ricevuto:", data.token); // ✅ Debugging: Mostra il token ricevuto

      localStorage.setItem("token", data.token);
      console.log(
        "Token salvato nel localStorage:",
        localStorage.getItem("token")
      );

      navigate("/dashboard"); // ✅ Reindirizzamento alla dashboard

      // 🔄 Forziamo un refresh per caricare correttamente gli stili
      setTimeout(() => window.location.reload(), 500);
    } catch (err) {
      console.error("Errore login:", err); // ✅ Debugging: Mostra l'errore nel login
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="logo-container">
        <img
          src="/UPC_Logo.png"
          alt="US Ponzano Calcio Logo"
          className="logo"
        />
      </div>
      <div className="login-card">
        <h2>Accedi area riservata</h2>
        {error && (
          <p className="error-message" aria-live="polite">
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={isLoading}
            className={classnames("login-button", { loading: isLoading })}
          >
            {isLoading ? "Caricamento..." : "Login"}
          </button>
        </form>
        <button
          type="button"
          className="back-home-button"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default React.memo(LoginPage);
