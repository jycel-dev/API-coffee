import { useEffect, useState } from "react";
import "./App.css";
import tiposCafe from "./assets/Tipos-de-cafes.jpg";

interface Cafe {
  id: number;
  name: string;
  description: string;
  price: number;
}

interface Tipo {
  id: number;
  origen: string;
}

interface Preparacion {
  id: number;
  nombre: string;
  instrucciones: string;
  temperatura: string;
  tiempo: string;
  tipoCafe: Tipo;
}

function CafeList() {
  const [coffees, setCoffees] = useState<Cafe[]>([]);
  const [tipos, setTipos] = useState<Tipo[]>([]);
  const [preparaciones, setPreparaciones] = useState<Preparacion[]>([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/coffees")
      .then((res) => res.json())
      .then((data) => setCoffees(data));

    fetch("http://localhost:8080/api/tipos")
      .then((res) => res.json())
      .then((data) => setTipos(data));

    fetch("http://localhost:8080/api/preparaciones")
      .then((res) => res.json())
      .then((data) => setPreparaciones(data));
  }, []);

  //Boton Cerrar Sesion 
  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("rol");
  window.location.href = "/";
  };

  return (
    <div className="container">
      <div className="main">
        <button onClick={handleLogout} style={{ marginBottom: "1rem" }}>
          Cerrar sesión
        </button>
        
        <h1>Lista de Cafés</h1>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {coffees.map((c) => (
            <li key={c.id}>
              <strong>{c.name}</strong> - {c.description} (${c.price})
            </li>
          ))}
        </ul>

        <h2>Origen del Café</h2>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {tipos.map((t) => (
            <li key={t.id}>
              <strong>{t.origen}</strong>
            </li>
          ))}
        </ul>

        <h2>Preparaciones</h2>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {preparaciones.map((p) => (
            <li key={p.id}>
              <strong>{p.nombre}</strong>: {p.instrucciones} <br />
              Temperatura: <strong>{p.temperatura}</strong>°C, Tiempo:{" "}
              <strong>{p.tiempo}</strong> min<br />
              Origen: <strong>{p.tipoCafe?.origen}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar">
        <img src={tiposCafe} alt="Tipos de café" />
        <a
          href="https://ingenieriademenu.com/variedades-y-tipos-de-cafe/"
          target="_blank"
          rel="noopener noreferrer"
          className="link-info"
        >
          Más información sobre tipos de café ☕
        </a>
      </div>
    </div>
  );
}

export default CafeList;