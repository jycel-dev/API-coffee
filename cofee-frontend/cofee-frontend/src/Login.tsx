import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false); // Modo login o registro
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const endpoint = isRegister
      ? "http://localhost:8080/api/users"
      : "http://localhost:8080/api/login";
    const method = "POST";
    const body = isRegister
      ? { username, password, role: "USER" } // 🔥 No incluir `id: Date.now()`, el backend debe generarlo
      : { username, password };

    try {
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        if (isRegister) {
          alert("✅ Usuario registrado. Ahora puedes iniciar sesión.");
          setIsRegister(false); // 🔄 Cambia a modo login automáticamente
        } else {
          const data = await response.json();
          localStorage.setItem("token", data.token);
          localStorage.setItem("role", data.role);
          console.log(
            "Rol guardado en localStorage:",
            localStorage.getItem("role")
          );

          // 🔥 Depuración antes de redirigir
          if (data.role === "ADMIN") {
            console.log("Redirigiendo a /admin");
            navigate("/admin");
          } else if (data.role === "USER") {
            console.log("Redirigiendo a /cafes");
            navigate("/cafes");
          } else {
            console.log("❌ Rol inesperado:", data.role);
          }
        }
      } else if (response.status === 409) {
        alert("⚠️ Error: El usuario ya existe. Intenta con otro nombre.");
      } else {
        alert("❌ Error al procesar la solicitud.");
      }
    } catch (error) {
      console.error("Error en la solicitud:", error);
      alert("Error de conexión con el servidor.");
    }
  };

  return (
    <div className="login-container">
      <h2>{isRegister ? "Registrarse" : "Iniciar Sesión"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isRegister ? "Registrarse" : "Entrar"}</button>
      </form>
      <button
        onClick={() => setIsRegister(!isRegister)}
        style={{ marginTop: "10px" }}
      >
        {isRegister
          ? "¿Ya tienes cuenta? Inicia sesión"
          : "¿No tienes cuenta? Regístrate"}
      </button>
    </div>
  );
}

export default Login;
