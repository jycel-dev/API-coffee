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

interface Metodo {
  id: number;
  nombre: string;
  descripcion: string;
}

interface Preparacion {
  id: number;
  nombre: string;
  instrucciones: string;
  metodoPreparacion: Metodo; // Cambio de `metodo` a `metodoPreparacion`
  tipoCafe: Tipo; // Cambio de `tipo` a `tipoCafe`
}

interface Tipo {
  id: number;
  nombre: string;
  descripcion: string;
}

function App() {
  const [coffees, setCoffees] = useState<Cafe[]>([]);
  const [newCoffee, setNewCoffee] = useState<Omit<Cafe, "id">>({
    name: "",
    description: "",
    price: 0,
  });

  const [editCoffee, setEditCoffee] = useState<Cafe | null>(null);

  const [metodos, setMetodos] = useState<Metodo[]>([]);
  const [tipos, setTipos] = useState<Tipo[]>([]);
  const [preparaciones, setPreparaciones] = useState<Preparacion[]>([]);

  const [newMetodo, setNewMetodo] = useState<Omit<Metodo, "id">>({
    nombre: "",
    descripcion: "",
  });

  const [newTipo, setNewTipo] = useState<Omit<Tipo, "id">>({
    nombre: "",
    descripcion: "",
  });

  // GET: Cargar datos
  useEffect(() => {
    fetch("http://localhost:8080/api/coffees")
      .then((res) => res.json())
      .then((data) => setCoffees(data));

    fetch("http://localhost:8080/api/metodos")
      .then((res) => res.json())
      .then((data) => setMetodos(data));

    fetch("http://localhost:8080/api/tipos")
      .then((res) => res.json())
      .then((data) => setTipos(data));

    fetch("http://localhost:8080/api/preparaciones") // Asegurar que la ruta es correcta
      .then((res) => res.json())
      .then((data) => setPreparaciones(data));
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
  const deleteCoffee = (id?: number) => {
    if (!id) {
      console.error("Error: ID indefinido, no se puede eliminar.");
      return;
    }
    fetch(`http://localhost:8080/api/coffees/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error(`Error al eliminar café con ID ${id}`);
        setCoffees((prev) => prev.filter((cafe) => cafe.id !== id));
      })
      .catch((error) => console.error(error));
  };

  // Agregar método
  const handleAddMetodo = (e: React.FormEvent) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/metodos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMetodo),
    })
      .then((res) => res.json())
      .then((data) => {
        setMetodos((prev) => [...prev, data]);
        setNewMetodo({ nombre: "", descripcion: "" });
      });
  };

  const deleteMetodo = (id: number) => {
    fetch(`http://localhost:8080/api/metodos/${id}`, { method: "DELETE" }).then(
      () => setMetodos((prev) => prev.filter((m) => m.id !== id))
    );
  };

  // Agregar tipo
  const handleAddTipo = (e: React.FormEvent) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/tipos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTipo),
    })
      .then((res) => res.json())
      .then((data) => {
        setTipos((prev) => [...prev, data]);
        setNewTipo({ nombre: "", descripcion: "" });
      });
  };

  const deleteTipo = (id: number) => {
    fetch(`http://localhost:8080/api/tipos/${id}`, { method: "DELETE" }).then(
      () => setTipos((prev) => prev.filter((t) => t.id !== id))
    );
  };

  return (
    <div className="container">
      <div className="main">
        <h1>Lista de Cafés</h1>
        <ul>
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

        <h2>Métodos de Preparación</h2>
        <ul>
          {metodos.map((m) => (
            <li key={m.id}>
              {m.nombre} - {m.descripcion}
              <button onClick={() => deleteMetodo(m.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
        <form onSubmit={handleAddMetodo}>
          <input
            type="text"
            placeholder="Nombre"
            value={newMetodo.nombre}
            onChange={(e) =>
              setNewMetodo({ ...newMetodo, nombre: e.target.value })
            }
            required
          />
          <input
            type="text"
            placeholder="Descripción"
            value={newMetodo.descripcion}
            onChange={(e) =>
              setNewMetodo({ ...newMetodo, descripcion: e.target.value })
            }
            required
          />
          <button type="submit">Agregar Método</button>
        </form>

        <h2>Tipos de Café</h2>
        <ul>
          {tipos.map((t) => (
            <li key={t.id}>
              {t.nombre} - {t.descripcion}
              <button onClick={() => deleteTipo(t.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
        <form onSubmit={handleAddTipo}>
          <input
            type="text"
            placeholder="Nombre"
            value={newTipo.nombre}
            onChange={(e) => setNewTipo({ ...newTipo, nombre: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Descripción"
            value={newTipo.descripcion}
            onChange={(e) =>
              setNewTipo({ ...newTipo, descripcion: e.target.value })
            }
            required
          />
          <button type="submit">Agregar Tipo</button>
        </form>

        <h2>Preparaciones de Café</h2>
        <ul>
          {preparaciones.map((p) => (
            <li key={p.id}>
              <strong>{p.nombre}</strong>: {p.instrucciones} <br />
              Método: {p.metodoPreparacion?.nombre}, Tipo: {p.tipoCafe?.nombre}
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

export default App;
