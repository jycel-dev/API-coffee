import { useEffect, useState } from "react";
import "./App.css";
import tiposCafe from "./assets/Tipos-de-cafes.jpg";

// Interfaces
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
  tipoCafe: Tipo; // ✅ Se elimina `descripcion` ya que no existe en `TipoCafe`
}

function AdminPanel() {
  const [coffees, setCoffees] = useState<Cafe[]>([]);
  const [newCoffee, setNewCoffee] = useState<Omit<Cafe, "id">>({
    name: "",
    description: "",
    price: 0,
  });

  const [editCoffee, setEditCoffee] = useState<Cafe | null>(null);
  const [tipos, setTipos] = useState<Tipo[]>([]);
  const [preparaciones, setPreparaciones] = useState<Preparacion[]>([]);

  const [newTipo, setNewTipo] = useState<Omit<Tipo, "id">>({
    origen: "",
  });

  const [newPreparacion, setNewPreparacion] = useState<{
    nombre: string;
    instrucciones: string;
    temperatura: string;
    tiempo: string;
    tipoId: string;
  }>({
    nombre: "",
    instrucciones: "",
    temperatura: "",
    tiempo: "",
    tipoId: "",
  });

  // GET: Cargar datos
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

  // POST: Agregar nuevo café
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/coffees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCoffee),
    })
      .then((res) => res.json())
      .then((data) => {
        setCoffees((prev) => [...prev, data]);
        setNewCoffee({ name: "", description: "", price: 0 });
      })
      .catch((error) => console.error("Error al agregar café:", error));
  };

  // PUT: Actualizar un café
  const handleUpdate = (e: React.FormEvent, id: number) => {
    e.preventDefault();
    if (!editCoffee) return;

    fetch(`http://localhost:8080/api/coffees/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editCoffee),
    })
      .then((res) => res.json())
      .then((data) => {
        setCoffees((prev) =>
          prev.map((cafe) => (cafe.id === id ? data : cafe))
        );
        setEditCoffee(null);
      })
      .catch((error) => console.error("Error al actualizar café:", error));
  };

  // DELETE: Eliminar un café
  const deleteCoffee = async (id?: number) => {
    if (!id) {
      alert("Error: ID indefinido, no se puede eliminar.");
      return;
    }
    try {
      const res = await fetch(`http://localhost:8080/api/coffees/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Error al eliminar café con ID ${id}`);
      setCoffees((prev) => prev.filter((cafe) => cafe.id !== id));
    } catch (error) {
      console.error(error);
      alert("Error al eliminar el café.");
    }
  };

  // Agregar tipo de café con manejo de errores
  const handleAddTipo = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTipo.origen.trim()) {
      alert("⚠️ Error: El origen del café no puede estar vacío.");
      return;
    }

    fetch("http://localhost:8080/api/tipos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTipo),
    })
      .then((res) => {
        if (!res.ok) throw new Error("⚠️ Error al agregar el tipo de café.");
        return res.json();
      })
      .then((data) => {
        setTipos((prev) => [...prev, data]);
        setNewTipo({ origen: "" });
      })
      .catch((error) => {
        console.error("Error al agregar tipo de café:", error);
        alert("❌ No se pudo agregar el tipo de café.");
      });
  };

  const deleteTipo = async (id?: number) => {
    if (!id) {
      alert("Error: ID indefinido, no se puede eliminar.");
      return;
    }
    try {
      const res = await fetch(`http://localhost:8080/api/tipos/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Error al eliminar tipo con ID ${id}`);
      setTipos((prev) => prev.filter((t) => t.id !== id));
    } catch (error) {
      console.error(error);
      alert("Error al eliminar el tipo de café.");
    }
  };

  // Agregar preparación con validaciones mejoradas
  const handleAddPreparacion = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPreparacion.nombre.trim()) {
      alert("⚠️ Error: El nombre de la preparación no puede estar vacío.");
      return;
    }

    if (!newPreparacion.tipoId || isNaN(parseInt(newPreparacion.tipoId))) {
      alert("⚠️ Error: Debes seleccionar un tipo de café válido.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/preparaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          nombre: newPreparacion.nombre.trim(),
          instrucciones: newPreparacion.instrucciones.trim(),
          temperatura: newPreparacion.temperatura.trim(),
          tiempo: newPreparacion.tiempo.trim(),
          tipoCafe: { id: parseInt(newPreparacion.tipoId) },
        }),
      });

      if (!response.ok) {
        throw new Error("⚠️ Error al agregar la preparación.");
      }

      const data = await response.json();
      setPreparaciones((prev) => [...prev, data]); // ✅ Solo actualiza el estado si el POST fue exitoso
      setNewPreparacion({
        nombre: "",
        instrucciones: "",
        temperatura: "",
        tiempo: "",
        tipoId: "",
      });

      alert("✅ Preparación de café agregada correctamente.");
    } catch (error) {
      console.error("Error al agregar preparación:", error);
      alert("❌ No se pudo agregar la preparación.");
    }
  };

  const deletePreparacion = async (id?: number) => {
    if (!id || isNaN(id)) {
      alert("⚠️ Error: ID inválido, no se puede eliminar.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/preparaciones/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(`❌ Error al eliminar preparación con ID ${id}`);
      }

      setPreparaciones((prev) => prev.filter((p) => p.id !== id));
      alert("✅ Preparación eliminada correctamente.");
    } catch (error) {
      console.error(error);
      alert("❌ No se pudo eliminar la preparación.");
    }
  };

  //Boton Cerrar Sesión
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
              <button onClick={() => setEditCoffee(c)}>Editar</button>
              <button onClick={() => deleteCoffee(c.id)}>Eliminar</button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre"
            value={newCoffee.name}
            onChange={(e) =>
              setNewCoffee({ ...newCoffee, name: e.target.value })
            }
            required
          />
          <input
            type="text"
            placeholder="Descripción"
            value={newCoffee.description}
            onChange={(e) =>
              setNewCoffee({ ...newCoffee, description: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Precio"
            value={newCoffee.price}
            onChange={(e) =>
              setNewCoffee({ ...newCoffee, price: parseFloat(e.target.value) })
            }
            required
          />
          <button type="submit">Agregar Café</button>
        </form>

        {editCoffee && (
          <form onSubmit={(e) => handleUpdate(e, editCoffee.id)}>
            <input
              type="text"
              value={editCoffee.name}
              onChange={(e) =>
                setEditCoffee({ ...editCoffee, name: e.target.value })
              }
              required
            />
            <input
              type="text"
              value={editCoffee.description}
              onChange={(e) =>
                setEditCoffee({ ...editCoffee, description: e.target.value })
              }
              required
            />
            <input
              type="number"
              value={editCoffee.price}
              onChange={(e) =>
                setEditCoffee({
                  ...editCoffee,
                  price: parseFloat(e.target.value),
                })
              }
              required
            />
            <button type="submit">Actualizar</button>
            <button type="button" onClick={() => setEditCoffee(null)}>
              Cancelar
            </button>
          </form>
        )}

        <h2>🌍 Origen del Café</h2>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {tipos.map((t) => (
            <li key={t.id}>
              <strong>{t.origen}</strong>
              <button
                onClick={() => {
                  if (
                    window.confirm(`¿Seguro que deseas eliminar "${t.origen}"?`)
                  ) {
                    deleteTipo(t.id);
                  }
                }}
              >
                🗑️ Eliminar
              </button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleAddTipo}>
          <input
            type="text"
            placeholder="Origen"
            value={newTipo.origen}
            onChange={(e) => setNewTipo({ ...newTipo, origen: e.target.value })}
            required
          />
          <button type="submit">➕ Agregar Origen</button>
        </form>

        <h2>☕ Preparaciones de Café</h2>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {preparaciones.map((p) => (
            <li
              key={p.id}
              style={{
                marginBottom: "12px",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "5px",
              }}
            >
              <strong>{p.nombre}</strong>: {p.instrucciones}
              <br />
              🌡️ Temperatura: <strong>{p.temperatura}</strong>°C | ⏳ Tiempo:{" "}
              <strong>{p.tiempo}</strong> min
              <br />
              🌍 Origen:{" "}
              <strong>
                {p.tipoCafe?.origen?.trim() || "Origen desconocido"}
              </strong>
              <button
                style={{
                  marginLeft: "10px",
                  backgroundColor: "#ff4d4d",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  cursor: "pointer",
                }}
                onClick={() => {
                  if (p.id !== undefined) {
                    if (
                      window.confirm(
                        `¿Seguro que deseas eliminar la preparación "${p.nombre}"?`
                      )
                    ) {
                      deletePreparacion(p.id);
                    }
                  } else {
                    alert("⚠️ Error: ID de preparación no válido.");
                  }
                }}
              >
                🗑️ Eliminar
              </button>
            </li>
          ))}
        </ul>

        <h3>Agregar Preparación</h3>
        <form
          onSubmit={handleAddPreparacion}
          style={{ maxWidth: "400px", marginTop: "20px" }}
        >
          <fieldset
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <legend>📌 Nueva Preparación</legend>

            <label>Nombre:</label>
            <input
              type="text"
              placeholder="Nombre"
              value={newPreparacion.nombre}
              onChange={(e) =>
                setNewPreparacion({ ...newPreparacion, nombre: e.target.value })
              }
              required
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />

            <label>Instrucciones:</label>
            <textarea
              placeholder="Paso a paso"
              value={newPreparacion.instrucciones}
              onChange={(e) =>
                setNewPreparacion({
                  ...newPreparacion,
                  instrucciones: e.target.value,
                })
              }
              required
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />

            <label>Temperatura °C:</label>
            <input
              type="number"
              placeholder="Temperatura"
              value={newPreparacion.temperatura}
              onChange={(e) =>
                setNewPreparacion({
                  ...newPreparacion,
                  temperatura: e.target.value,
                })
              }
              required
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />

            <label>Tiempo (min):</label>
            <input
              type="number"
              placeholder="Tiempo"
              value={newPreparacion.tiempo}
              onChange={(e) =>
                setNewPreparacion({ ...newPreparacion, tiempo: e.target.value })
              }
              required
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />

            <label>Origen del café:</label>
            <select
              value={newPreparacion.tipoId}
              onChange={(e) =>
                setNewPreparacion({ ...newPreparacion, tipoId: e.target.value })
              }
              required
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            >
              <option value="">Seleccionar origen</option>
              {tipos.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.origen}
                </option>
              ))}
            </select>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              ➕ Agregar Preparación
            </button>
          </fieldset>
        </form>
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

export default AdminPanel;
