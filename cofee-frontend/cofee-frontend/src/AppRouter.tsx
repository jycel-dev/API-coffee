import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import App from "./App"; // Página de cafés
import AdminPage from "./AdminPage"; 

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/cafes" element={<App />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;