import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false); // Modo login o registro
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const endpoint = isRegister ? "http://localhost:8080/api/users" : "http://localhost:8080/api/login";
    const method = isRegister ? "POST" : "POST";
    const body = isRegister
      ? { id: Date.now(), username, password, role: "USER" } // Registramos como USER por defecto
      : { username, password };

    const response = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      if (!isRegister) {
        const data = await response.json();
        localStorage.setItem("token", data.token);
        localStorage.setItem("rol", data.rol);

        if (data.rol === "ADMIN") {
          navigate("/admin");
        } else {
          navigate("/cafes");
        }
      } else {
        alert("Usuario registrado. Ahora puedes iniciar sesión.");
        setIsRegister(false); // Volvemos al modo login
      }
    } else {
      alert(isRegister ? "Error al registrar usuario" : "Credenciales incorrectas");
    }
  };

  return (
    <div className="login-container">
      <h2>{isRegister ? "Registrarse" : "Iniciar Sesión"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isRegister ? "Registrarse" : "Entrar"}</button>
      </form>
      <button onClick={() => setIsRegister(!isRegister)} style={{ marginTop: "10px" }}>
        {isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}
      </button>
    </div>
  );
}

export default Login;