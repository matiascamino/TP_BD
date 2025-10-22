import { useEffect, useState } from "react";
import { getVehiculos } from "../../services/api.js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Home() {
  const [vehiculos, setVehiculos] = useState([]);
  const [marcaFiltro, setMarcaFiltro] = useState("");
  const [modeloFiltro, setModeloFiltro] = useState("");
  const [sucursalFiltro, setSucursalFiltro] = useState("");
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

  useEffect(() => {
    getVehiculos()
      .then((res) => setVehiculos(res.data))
      .catch(() => toast.error("Error al cargar vehículos ❌"));
  }, []);

  const vehiculosFiltrados = vehiculos.filter((v) => {
    return (
      (marcaFiltro === "" || v.Marca === marcaFiltro) &&
      (modeloFiltro === "" || v.Modelo === modeloFiltro) &&
      (sucursalFiltro === "" || v.Sucursal === sucursalFiltro)
    );
  });

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Autos disponibles</h1>

      {/* Filtros */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <select
          value={marcaFiltro}
          onChange={(e) => setMarcaFiltro(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Todas las marcas</option>
          {[...new Set(vehiculos.map((v) => v.Marca))].map((marca) => (
            <option key={marca} value={marca}>
              {marca}
            </option>
          ))}
        </select>

        <select
          value={modeloFiltro}
          onChange={(e) => setModeloFiltro(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Todos los modelos</option>
          {[...new Set(vehiculos.map((v) => v.Modelo))].map((modelo) => (
            <option key={modelo} value={modelo}>
              {modelo}
            </option>
          ))}
        </select>

        <select
          value={sucursalFiltro}
          onChange={(e) => setSucursalFiltro(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Todas las sucursales</option>
          {[...new Set(vehiculos.map((v) => v.Sucursal))].map((sucursal) => (
            <option key={sucursal} value={sucursal}>
              {sucursal}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={() => {
          setMarcaFiltro("");
          setModeloFiltro("");
          setSucursalFiltro("");
        }}
        className="mb-6 bg-gray-300 text-gray-700 px-3 py-1 rounded text-sm"
      >
        Limpiar filtros
      </button>

      {/* Listado de vehículos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {vehiculosFiltrados.map((v) => (
          <div
            key={v.Patente}
            className="bg-white rounded shadow hover:shadow-lg transition p-4 flex flex-col"
          >
            <div className="h-40 mb-4 overflow-hidden rounded">
              {v.Foto ? (
                <img
                  src={`${BASE_URL}/uploads/${v.Foto}`}
                  alt="vehiculo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/placeholder.jpg";
                  }}
                />
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
                  Sin foto
                </div>
              )}
            </div>

            <h2 className="text-lg font-semibold mb-1">
              {v.Marca} {v.Modelo}
            </h2>
            <p className="text-sm text-gray-600 mb-1">Año: {v.Anio}</p>
            <p className="text-sm text-gray-600 mb-1">Color: {v.Color}</p>
            <p className="text-sm text-gray-600 mb-1">Km: {v.Kilometros}</p>
            <p className="text-blue-600 font-bold text-lg mb-2">
              ${v.Precio}
            </p>

            <div className="mt-auto flex gap-2">
              <button
                onClick={() => navigate(`/vehiculos`)}
                className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
              >
                Ver más
              </button>
              <button
                onClick={() => navigate(`/vehiculos?edit=${v.Patente}`)}
                className="bg-yellow-500 text-white px-3 py-1 rounded text-sm"
              >
                Editar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
