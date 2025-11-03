import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import "../styles/components/LoginModal.css";

const LoginModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate(); // ✅ useNavigate per routing
  const [activeTab, setActiveTab] = useState("login");
  const [step, setStep] = useState(1);

  // --- Step 1: dati personali ---
  const [nome, setNome] = useState("");
  const [cognome, setCognome] = useState("");
  const [sesso, setSesso] = useState("");
  const [giorno, setGiorno] = useState("");
  const [mese, setMese] = useState("");
  const [anno, setAnno] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");

  const mesi = [
    "Gennaio",
    "Febbraio",
    "Marzo",
    "Aprile",
    "Maggio",
    "Giugno",
    "Luglio",
    "Agosto",
    "Settembre",
    "Ottobre",
    "Novembre",
    "Dicembre",
  ];

  // --- Step 2: credenziali ---
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  // --- Validazioni ---
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePhone = (phone) => /^[0-9]{7,20}$/.test(phone);
  const validatePassword = (pwd) =>
    /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(pwd);

  // ---------------- LOGIN ----------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Inserisci username e password.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      let data;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        console.error("Risposta non JSON:", text);
        setError("Errore server: risposta non valida");
        setIsLoading(false);
        return;
      }

      if (data.auth) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        onClose(); // chiudi modal

        // Gestione ruoli
        if (data.user.role === "admin" || data.user.role === "dirigente") {
          navigate("/dashboard"); // 🔹 accedi a Dashboard
        }
      } else {
        setError("Username o password non corretti.");
      }
    } catch (err) {
      console.error(err);
      setError("Errore durante il login.");
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- REGISTRAZIONE STEP 1 → 2 ----------------
  const handleNextStep = () => {
    if (
      !nome ||
      !cognome ||
      !sesso ||
      !giorno ||
      !mese ||
      !anno ||
      !email ||
      !telefono ||
      !validateEmail(email) ||
      !validatePhone(telefono)
    ) {
      setError("Compila correttamente tutti i campi.");
      return;
    }
    setError("");
    setStep(2);
  };

  // ---------------- REGISTRAZIONE STEP 2 submit ----------------
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password || !confirmPassword) {
      setError("Completa tutti i campi.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Le password non coincidono.");
      return;
    }
    if (!validatePassword(password)) {
      setError("Password debole (min 6 caratteri, lettere + numeri).");
      return;
    }

    const data_nascita = `${anno}-${String(mese).padStart(2, "0")}-${String(
      giorno
    ).padStart(2, "0")}`;

    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          cognome,
          sesso,
          data_nascita,
          email,
          telefono,
          username,
          password,
        }),
      });

      const data = await response.json();

      if (response.status === 201) {
        alert("Registrazione completata! Ora puoi accedere.");
        setActiveTab("login");
        setStep(1);
      } else {
        setError(data.error || "Errore durante la registrazione.");
      }
    } catch {
      setError("Errore durante la registrazione.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderDateOptions = (start, end) =>
    Array.from({ length: end - start + 1 }, (_, i) => start + i).map((v) => (
      <option key={v} value={v}>
        {v}
      </option>
    ));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          ×
        </button>

        {/* Tabs */}
        <div className="modal-tabs">
          <button
            className={activeTab === "login" ? "active" : ""}
            onClick={() => setActiveTab("login")}
          >
            Accedi
          </button>
          <button
            className={activeTab === "register" ? "active" : ""}
            onClick={() => {
              setActiveTab("register");
              setStep(1);
            }}
          >
            Registrati
          </button>
        </div>

        {/* LOGIN */}
        {activeTab === "login" && (
          <>
            <h2>Accedi</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Username</label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="form-group password-group">
                <label>Password</label>
                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword((p) => !p)}
                  >
                    {showPassword ? (
                      <AiOutlineEyeInvisible size={20} />
                    ) : (
                      <AiOutlineEye size={20} />
                    )}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? "Caricamento..." : "Accedi"}
              </button>
            </form>
          </>
        )}

        {/* REGISTRAZIONE */}
        {activeTab === "register" && (
          <div className={`register-slide step-${step}`}>
            <div className="step-content">
              {/* STEP 1: dati personali */}
              <div className="slide-panel">
                {step === 1 && (
                  <>
                    <h2>Dati personali</h2>
                    {error && <div className="error-message">{error}</div>}
                    <form onSubmit={(e) => e.preventDefault()}>
                      <div className="form-group">
                        <label>Nome</label>
                        <input
                          value={nome}
                          onChange={(e) => setNome(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Cognome</label>
                        <input
                          value={cognome}
                          onChange={(e) => setCognome(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Sesso</label>
                        <select
                          value={sesso}
                          onChange={(e) => setSesso(e.target.value)}
                        >
                          <option value="">Seleziona</option>
                          <option value="Uomo">Uomo</option>
                          <option value="Donna">Donna</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Data di nascita</label>
                        <div className="date-selectors">
                          <select
                            value={giorno}
                            onChange={(e) => setGiorno(e.target.value)}
                          >
                            {renderDateOptions(1, 31)}
                          </select>
                          <select
                            value={mese}
                            onChange={(e) => setMese(e.target.value)}
                          >
                            <option value="">Mese</option>
                            {mesi.map((m, i) => (
                              <option key={i} value={i + 1}>
                                {m}
                              </option>
                            ))}
                          </select>
                          <select
                            value={anno}
                            onChange={(e) => setAnno(e.target.value)}
                          >
                            <option value="">Anno</option>
                            {renderDateOptions(
                              1920,
                              new Date().getFullYear() - 5
                            )}
                          </select>
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Email</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Telefono</label>
                        <input
                          value={telefono}
                          onChange={(e) => setTelefono(e.target.value)}
                        />
                      </div>
                      <button
                        type="button"
                        className="login-button"
                        onClick={handleNextStep}
                      >
                        Continua →
                      </button>
                    </form>
                  </>
                )}
              </div>

              {/* STEP 2: credenziali */}
              <div className="slide-panel">
                {step === 2 && (
                  <>
                    <h2>Credenziali</h2>
                    {error && <div className="error-message">{error}</div>}
                    <form onSubmit={handleRegister}>
                      <div className="form-group">
                        <label>Username</label>
                        <input
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                        />
                      </div>
                      <div className="form-group password-group">
                        <label>Password</label>
                        <div className="password-wrapper">
                          <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                          />
                          <button
                            type="button"
                            className="toggle-password"
                            onClick={() => setShowPassword((p) => !p)}
                          >
                            {showPassword ? (
                              <AiOutlineEyeInvisible size={20} />
                            ) : (
                              <AiOutlineEye size={20} />
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="form-group password-group">
                        <label>Conferma Password</label>
                        <div className="password-wrapper">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                          />
                          <button
                            type="button"
                            className="toggle-password"
                            onClick={() => setShowConfirmPassword((p) => !p)}
                          >
                            {showConfirmPassword ? (
                              <AiOutlineEyeInvisible size={20} />
                            ) : (
                              <AiOutlineEye size={20} />
                            )}
                          </button>
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="login-button"
                        disabled={isLoading}
                      >
                        {isLoading ? "Registrazione..." : "Registrati"}
                      </button>
                      <button
                        type="button"
                        className="back-button"
                        onClick={() => setStep(1)}
                      >
                        ← Indietro
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginModal;
