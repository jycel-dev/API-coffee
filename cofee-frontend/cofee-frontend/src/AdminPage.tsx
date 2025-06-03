import { Link } from "react-router-dom";

function AdminPage() {
  return (
    <div>
      <h2>Panel de Administración</h2>
      <p>Bienvenido, administrador.</p>
      <Link to="/admin/panel">Ir a la lista de cafés</Link>
    </div>
  );
}

export default AdminPage;
