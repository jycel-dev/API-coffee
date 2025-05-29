import { useEffect, useState } from 'react';
import './App.css';
import tiposCafe from './assets/Tipos-de-cafes.jpg';

interface Cafe {
  name: string;
  description: string;
  price: number;
}

function App() {
  const [coffees, setCoffees] = useState<Cafe[]>([]);
  const [newCoffee, setNewCoffee] = useState<Cafe>({
    name: '',
    description: '',
    price: 0,
  });

  useEffect(() => {
    fetch('http://localhost:8080/api/coffees')
      .then(res => res.json())
      .then(data => setCoffees(data));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('http://localhost:8080/api/coffees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCoffee),
    })
      .then(res => res.json())
      .then(data => {
        setCoffees(prev => [...prev, data]);
        setNewCoffee({ name: '', description: '', price: 0 });
      });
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
            onChange={e => setNewCoffee({ ...newCoffee, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Descripción"
            value={newCoffee.description}
            onChange={e => setNewCoffee({ ...newCoffee, description: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Precio"
            value={newCoffee.price}
            onChange={e => setNewCoffee({ ...newCoffee, price: parseFloat(e.target.value) })}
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