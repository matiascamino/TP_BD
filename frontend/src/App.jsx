import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./pages/home";
import Vehiculos from "./pages/Vehiculos";
import Marcas from "./pages/Marcas";
import Modelos from "./pages/Modelos";
import Sucursales from "./pages/Sucursales";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex">
        <nav className="w-60 bg-blue-700 text-white p-4 space-y-4">
          <h1 className="text-xl font-bold mb-6">Pacu Automotores</h1>
          <ul className="space-y-2">
            <li><Link to="/" className="block hover:bg-blue-600 p-2 rounded">Inicio</Link></li>
            <li><Link to="/vehiculos" className="block hover:bg-blue-600 p-2 rounded">Vehículos</Link></li>
            <li><Link to="/marcas" className="block hover:bg-blue-600 p-2 rounded">Marcas</Link></li>
            <li><Link to="/modelos" className="block hover:bg-blue-600 p-2 rounded">Modelos</Link></li>
            <li><Link to="/sucursales" className="block hover:bg-blue-600 p-2 rounded">Sucursales</Link></li>
          </ul>
        </nav>

        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vehiculos" element={<Vehiculos />} />
            <Route path="/marcas" element={<Marcas />} />
            <Route path="/modelos" element={<Modelos />} />
            <Route path="/sucursales" element={<Sucursales />} />
          </Routes>
        </main>

        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </Router>
  );
}

export default App;
