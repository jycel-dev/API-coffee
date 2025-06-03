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
    const fetchData = async () => {
      try {
        const resCoffees = await fetch("http://localhost:8080/api/coffees");
        if (!resCoffees.ok) throw new Error("Error al obtener cafés");
        const dataCoffees = await resCoffees.json();
        setCoffees(dataCoffees);

        const resTipos = await fetch("http://localhost:8080/api/tipos");
        if (!resTipos.ok) throw new Error("Error al obtener tipos de café");
        const dataTipos = await resTipos.json();
        setTipos(dataTipos);

        const resPreparaciones = await fetch(
          "http://localhost:8080/api/preparaciones"
        );
        if (!resPreparaciones.ok)
          throw new Error("Error al obtener preparaciones");
        const dataPreparaciones = await resPreparaciones.json();
        setPreparaciones(dataPreparaciones);
      } catch (error) {
        console.error("Error al cargar datos:", error);
        alert("Error de conexión con el servidor.");
      }
    };

    fetchData();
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
              <strong>{p.tiempo}</strong> min
              <br />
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
