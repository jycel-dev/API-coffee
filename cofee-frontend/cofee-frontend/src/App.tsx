import { useEffect, useState } from "react";
import "./App.css";
import tiposCafe from "./assets/Tipos-de-cafes.jpg";

interface Cafe {
  id: number;
  name: string;
  description: string;
  price: number;
}

function App() {
  const [coffees, setCoffees] = useState<Cafe[]>([]);
  const [newCoffee, setNewCoffee] = useState<Omit<Cafe, "id">>({
    name: "",
    description: "",
    price: 0,
  });
  const [editCoffee, setEditCoffee] = useState<Cafe | null>(null);

  // GET: Obtener lista de cafés
  useEffect(() => {
    fetch("http://localhost:8080/api/coffees")
      .then((res) => res.json())
      .then((data) => {
        console.log("Datos recibidos:", data);
        setCoffees(data);
      })
      .catch((error) => console.error("Error al obtener cafés:", error));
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

  return (
    <div className="container">
      <div className="main">
        <h1>Lista de Cafés</h1>
        {coffees.length === 0 ? (
          <p>No hay cafés disponibles.</p>
        ) : (
          <ul>
            {coffees.map((cafe) => (
              <li key={cafe.id}>
                <strong>{cafe.name}</strong> - {cafe.description} (${cafe.price}
                )<button onClick={() => setEditCoffee(cafe)}>Editar</button>
                <button onClick={() => deleteCoffee(cafe.id)}>Eliminar</button>
              </li>
            ))}
          </ul>
        )}

        <h2>Agregar nuevo café</h2>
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
          <button type="submit">Agregar</button>
        </form>

        {editCoffee && (
          <div className="edit-form">
            <h2>Editar Café</h2>
            <form onSubmit={(e) => handleUpdate(e, editCoffee.id)}>
              <input
                type="text"
                placeholder="Nombre"
                value={editCoffee.name}
                onChange={(e) =>
                  setEditCoffee({ ...editCoffee, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Descripción"
                value={editCoffee.description}
                onChange={(e) =>
                  setEditCoffee({
                    ...editCoffee,
                    description: e.target.value,
                  })
                }
                required
              />
              <input
                type="number"
                placeholder="Precio"
                value={editCoffee.price}
                onChange={(e) =>
                  setEditCoffee({
                    ...editCoffee,
                    price: parseFloat(e.target.value),
                  })
                }
                required
              />
              <button type="submit">Actualizar Café</button>
              <button type="button" onClick={() => setEditCoffee(null)}>
                Cancelar
              </button>
            </form>
          </div>
        )}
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
