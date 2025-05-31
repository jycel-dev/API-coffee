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
  temperatura: string;
  tiempo: string;
}

interface Tipo {
  id: number;
  origen: string;
}

interface Preparacion {
  id: number;
  nombre: string;
  instrucciones: string;
  metodoPreparacion: Metodo; // Cambio de `metodo` a `metodoPreparacion`
  tipoCafe: Tipo; 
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
    temperatura: "",
    tiempo: "",
  });

  const [newTipo, setNewTipo] = useState<Omit<Tipo, "id">>({
    origen: "",
  });

  const [newPreparacion, setNewPreparacion] = useState<{
    nombre: string;
    instrucciones: string;
    metodoId: string;
    tipoId: string;
  }>({
    nombre: "",
    instrucciones: "",
    metodoId: "",
    tipoId: "",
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
        setNewMetodo({ nombre: "", temperatura: "", tiempo: "" });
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
        setNewTipo({ origen: "" });
      });
  };

  const deleteTipo = (id: number) => {
    fetch(`http://localhost:8080/api/tipos/${id}`, { method: "DELETE" }).then(
      () => setTipos((prev) => prev.filter((t) => t.id !== id))
    );
  };

   // Preparación
  const handleAddPreparacion = (e: React.FormEvent) => {
  e.preventDefault();

  fetch("http://localhost:8080/api/preparaciones", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nombre: newPreparacion.nombre,
      instrucciones: newPreparacion.instrucciones,
      metodoPreparacion: { id: parseInt(newPreparacion.metodoId) },
      tipoCafe: { id: parseInt(newPreparacion.tipoId) },
    }),
  })
    .then((res) => {
      if (!res.ok) throw new Error("Error al crear preparación");
      return res.json();
    })
    .then((data) => {
      setPreparaciones((prev) => [...prev, data]);
      // Limpiar el formulario
      setNewPreparacion({
        nombre: "",
        instrucciones: "",
        metodoId: "",
        tipoId: "",
      });
    })
    .catch((error) => console.error("Error en la creación:", error));
};

const deletePreparacion = (id: number) => {
  fetch(`http://localhost:8080/api/preparaciones/${id}`, { method: "DELETE" })
    .then(() => setPreparaciones((prev) => prev.filter((p) => p.id !== id)))
    .catch((error) => console.error("Error al eliminar preparación:", error));
};

    return (
    <div className="container">
      <div className="main">
        <h1>Lista de Cafés</h1>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {coffees.map((c) => (
            <li key={c.id}>
              <strong>{c.name}</strong> - {c.description} (${c.price})
              <button onClick={() => setEditCoffee(c)}>Editar</button>
              <button onClick={() => deleteCoffee(c.id)}>Eliminar</button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Nombre" value={newCoffee.name} onChange={(e) => setNewCoffee({ ...newCoffee, name: e.target.value })} required />
          <input type="text" placeholder="Descripción" value={newCoffee.description} onChange={(e) => setNewCoffee({ ...newCoffee, description: e.target.value })} required />
          <input type="number" placeholder="Precio" value={newCoffee.price} onChange={(e) => setNewCoffee({ ...newCoffee, price: parseFloat(e.target.value) })} required />
          <button type="submit">Agregar Café</button>
        </form>

        {editCoffee && (
          <form onSubmit={(e) => handleUpdate(e, editCoffee.id)}>
            <input type="text" value={editCoffee.name} onChange={(e) => setEditCoffee({ ...editCoffee, name: e.target.value })} required />
            <input type="text" value={editCoffee.description} onChange={(e) => setEditCoffee({ ...editCoffee, description: e.target.value })} required />
            <input type="number" value={editCoffee.price} onChange={(e) => setEditCoffee({ ...editCoffee, price: parseFloat(e.target.value) })} required />
            <button type="submit">Actualizar</button>
            <button type="button" onClick={() => setEditCoffee(null)}>Cancelar</button>
          </form>
        )}

        <h2>Métodos de Preparación</h2>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {metodos.map((m) => (
            <li key={m.id}>
              <strong>{m.nombre}</strong> - {m.temperatura}°C - {m.tiempo} min
              <button onClick={() => deleteMetodo(m.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
        <form onSubmit={handleAddMetodo}>
          <input type="text" placeholder="Nombre" value={newMetodo.nombre} onChange={(e) => setNewMetodo({ ...newMetodo, nombre: e.target.value })} required />
          <input type="text" placeholder="Temperatura" value={newMetodo.temperatura} onChange={(e) => setNewMetodo({ ...newMetodo, temperatura: e.target.value })} required />
          <input type="text" placeholder="Tiempo" value={newMetodo.tiempo} onChange={(e) => setNewMetodo({ ...newMetodo, tiempo: e.target.value })} required />
          <button type="submit">Agregar Método</button>
        </form>

        <h2>Origen del Café</h2>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {tipos.map((t) => (
            <li key={t.id}>
              <strong>{t.origen}</strong>
              <button onClick={() => deleteTipo(t.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
        <form onSubmit={handleAddTipo}>
          <input type="text" placeholder="Origen" value={newTipo.origen} onChange={(e) => setNewTipo({ ...newTipo, origen: e.target.value })} required />
          <button type="submit">Agregar Origen</button>
        </form>

        <h2>Preparaciones de Café</h2>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {preparaciones.map((p) => (
            <li key={p.id}>
              <strong>{p.nombre}</strong>: {p.instrucciones} <br />
              Método: <strong>{p.metodoPreparacion?.nombre}</strong>, Origen: <strong>{p.tipoCafe?.origen}</strong>
              <button onClick={() => deletePreparacion(p.id)}>Eliminar</button>
            </li>
          ))}
        </ul>

        <h3>Agregar Preparación</h3>
        <form onSubmit={handleAddPreparacion}>
          <input type="text" placeholder="Nombre" value={newPreparacion.nombre} onChange={(e) => setNewPreparacion({ ...newPreparacion, nombre: e.target.value })} required />
          <input type="text" placeholder="Instrucciones" value={newPreparacion.instrucciones} onChange={(e) => setNewPreparacion({ ...newPreparacion, instrucciones: e.target.value })} required />
          <select value={newPreparacion.metodoId} onChange={(e) => setNewPreparacion({ ...newPreparacion, metodoId: e.target.value })} required>
            <option value="">Seleccionar método</option>
            {metodos.map((m) => (
              <option key={m.id} value={m.id}>{m.nombre}</option>
            ))}
          </select>
          <select value={newPreparacion.tipoId} onChange={(e) => setNewPreparacion({ ...newPreparacion, tipoId: e.target.value })} required>
            <option value="">Seleccionar origen</option>
            {tipos.map((t) => (
              <option key={t.id} value={t.id}>{t.origen}</option>
            ))}
          </select>
          <button type="submit">Agregar Preparación</button>
        </form>
      </div>

      <div className="sidebar">
        <img src={tiposCafe} alt="Tipos de café" />
        <a href="https://ingenieriademenu.com/variedades-y-tipos-de-cafe/" target="_blank" rel="noopener noreferrer" className="link-info">
          Más información sobre tipos de café ☕
        </a>
      </div>
    </div>
  );
}

export default App;
