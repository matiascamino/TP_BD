import { useEffect, useState } from "react";
import {
  getVehiculos,
  createVehiculo,
  updateVehiculo,
  deleteVehiculo,
  getMarcas,
  getModelos,
  getSucursales,
  getTipos,
} from "../../services/api.js";
import { toast } from "react-toastify";

export default function Vehiculos() {
  const [vehiculos, setVehiculos] = useState([]);
  const [form, setForm] = useState({
    Patente: "",
    Color: "",
    Precio: "",
    Anio: "",
    Kilometros: "",
    IdModelo: "",
    IdTipoVehiculo: "",
    IdSucursal: "",
    Foto: null,
  });
  const [editing, setEditing] = useState(null);
  const [marcas, setMarcas] = useState([]);
  const [modelos, setModelos] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [tipos, setTipos] = useState([]);
  const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

  useEffect(() => {
    refreshVehiculos();
    getMarcas().then((res) => setMarcas(res.data));
    getModelos().then((res) => setModelos(res.data));
    getSucursales().then((res) => setSucursales(res.data));
    getTipos().then((res) => setTipos(res.data));
  }, []);

  const refreshVehiculos = () => {
    getVehiculos().then((res) => setVehiculos(res.data));
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    for (const key in form) {
      data.append(key, form[key]);
    }

    try {
      if (editing) {
        await updateVehiculo(editing, data);
        toast.success("Vehículo actualizado correctamente 🚗");
      } else {
        await createVehiculo(data);
        toast.success("Vehículo creado correctamente 🚀");
      }

      setForm({
        Patente: "",
        Color: "",
        Precio: "",
        Anio: "",
        Kilometros: "",
        IdModelo: "",
        IdTipoVehiculo: "",
        IdSucursal: "",
        Foto: null,
      });
      setEditing(null);
      refreshVehiculos();
    } catch (err) {
      console.error(err);
      toast.error("Error al guardar el vehículo ❌");
    }
  };

  const handleEdit = (vehiculo) => {
    setForm(vehiculo);
    setEditing(vehiculo.Patente);
  };

  const handleDelete = async (patente) => {
    if (window.confirm("¿Seguro que querés eliminar este vehículo?")) {
      await deleteVehiculo(patente);
      refreshVehiculos();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Gestión de Vehículos</h1>

      {/* Formulario */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4 bg-white p-4 rounded shadow mb-6"
      >
        <input
          type="text"
          name="Patente"
          placeholder="Patente"
          value={form.Patente}
          onChange={handleChange}
          className="border p-2"
          required
          disabled={!!editing}
        />
        <input
          type="text"
          name="Color"
          placeholder="Color"
          value={form.Color}
          onChange={handleChange}
          className="border p-2"
          required
        />
        <input
          type="number"
          name="Precio"
          placeholder="Precio"
          value={form.Precio}
          onChange={handleChange}
          className="border p-2"
          required
        />
        <input
          type="number"
          name="Anio"
          placeholder="Año"
          value={form.Anio}
          onChange={handleChange}
          className="border p-2"
          required
        />
        <input
          type="number"
          name="Kilometros"
          placeholder="Kilómetros"
          value={form.Kilometros}
          onChange={handleChange}
          className="border p-2"
          required
        />

        <select
          name="IdModelo"
          value={form.IdModelo}
          onChange={handleChange}
          className="border p-2"
          required
        >
          <option value="">Seleccionar Modelo</option>
          {modelos.map((m) => (
            <option key={m.IdModelo} value={m.IdModelo}>
              {m.Nombre}
            </option>
          ))}
        </select>

        <select
          name="IdTipoVehiculo"
          value={form.IdTipoVehiculo}
          onChange={handleChange}
          className="border p-2"
          required
        >
          <option value="">Seleccionar Tipo</option>
          {tipos.map((t) => (
            <option key={t.IdTipoVehiculo} value={t.IdTipoVehiculo}>
              {t.Tipo}
            </option>
          ))}
        </select>

        <select
          name="IdSucursal"
          value={form.IdSucursal}
          onChange={handleChange}
          className="border p-2"
          required
        >
          <option value="">Seleccionar Sucursal</option>
          {sucursales.map((s) => (
            <option key={s.IdSucursal} value={s.IdSucursal}>
              {s.Nombre}
            </option>
          ))}
        </select>

        <input
          type="file"
          name="Foto"
          accept="image/*"
          onChange={handleChange}
          className="border p-2"
        />

        {form.Foto && typeof form.Foto === "object" && (
          <img
            src={URL.createObjectURL(form.Foto)}
            alt="Vista previa"
            className="w-32 h-20 object-cover border col-span-2"
          />
        )}

        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white py-2 rounded"
        >
          {editing ? "Actualizar Vehículo" : "Agregar Vehículo"}
        </button>
      </form>

      {/* Tabla */}
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Foto</th>
            <th className="p-2 border">Patente</th>
            <th className="p-2 border">Marca</th>
            <th className="p-2 border">Modelo</th>
            <th className="p-2 border">Año</th>
            <th className="p-2 border">Color</th>
            <th className="p-2 border">Precio</th>
            <th className="p-2 border">Km</th>
            <th className="p-2 border">Sucursal</th>
            <th className="p-2 border">Tipo</th>
            <th className="p-2 border">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {vehiculos.map((v) => (
            <tr key={v.Patente}>
              <td className="p-2 border">
                {v.Foto ? (
                  <img
                    src={`${BASE_URL}/uploads/${v.Foto}`}
                    alt="vehiculo"
                    className="w-20 h-12 object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/placeholder.jpg";
                    }}
                  />
                ) : (
                  "Sin foto"
                )}
              </td>
              <td className="p-2 border">{v.Patente}</td>
              <td className="p-2 border">{v.Marca}</td>
              <td className="p-2 border">{v.Modelo}</td>
              <td className="p-2 border">{v.Anio}</td>
              <td className="p-2 border">{v.Color}</td>
              <td className="p-2 border">${v.Precio}</td>
              <td className="p-2 border">{v.Kilometros}</td>
              <td className="p-2 border">{v.Sucursal}</td>
              <td className="p-2 border">{v.TipoVehiculo}</td>
              <td className="p-2 border space-x-2">
                <button
                  onClick={() => handleEdit(v)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Editar
                </button>
                                <button
                  onClick={() => handleDelete(v.Patente)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
