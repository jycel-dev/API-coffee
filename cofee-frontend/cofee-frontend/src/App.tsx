import { useEffect, useState } from "react";
import "./App.css";
import tiposCafe from "./assets/Tipos-de-cafes.jpg";

interface Cafe {
  id: number; // Agrega esto
  name: string;
  description: string;
  price: number;
}

function App() {
  const [coffees, setCoffees] = useState<Cafe[]>([]);
  const [newCoffee, setNewCoffee] = useState<Omit<Cafe, "id">>({
    //Con Omit<Cafe, "id">, TypeScript entiende que id no es necesario en newCoffee.
    name: "",
    description: "",
    price: 0,
  });
  //GET
  useEffect(() => {
    fetch("http://localhost:8080/api/coffees")
      .then((res) => res.json())
      .then((data) => {
        console.log("Datos recibidos:", data); // 👀 Debugging
        setCoffees(data);
      })
      .catch((error) => console.error("Error al obtener cafés:", error));
  }, []);
  //POST
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/coffees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCoffee),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Café agregado:", data); // 👀 Ver qué devuelve la API
        setCoffees((prev) => [...prev, data]);
        setNewCoffee({ name: "", description: "", price: 0 });
      })
      .catch((error) => console.error("Error al agregar café:", error));
  };
  //PUT
  const updateCoffee = (id: number, updatedCoffee: Cafe) => {
    fetch(`http://localhost:8080/api/coffees/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedCoffee),
    })
      .then((res) => res.json())
      .then((data) => {
        setCoffees((prev) =>
          prev.map((cafe) => (cafe.id === id ? data : cafe))
        );
      });
  };
  //DELETE
  const deleteCoffee = (id: number) => {
    fetch(`http://localhost:8080/api/coffees/${id}`, { method: "DELETE" }).then(
      () => {
        setCoffees((prev) => prev.filter((cafe) => cafe.id !== id));
      }
    );
  };

  return (
    <div className="container">
      <div className="main">
        <h1>Lista de Cafés</h1>
        <ul>
          {coffees.map((cafe, index) => (
            <li key={index}>
              <strong>{cafe.name}</strong> - {cafe.description} (${cafe.price})
            </li>
          ))}
        </ul>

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
