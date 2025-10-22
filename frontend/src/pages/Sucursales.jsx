import { useEffect, useState } from "react";
import {
  getSucursales,
  createSucursal,
  updateSucursal,
  deleteSucursal,
} from "../../services/api.js";

export default function Sucursales() {
  const [sucursales, setSucursales] = useState([]);
  const [form, setForm] = useState({
    Nombre: "",
    Localidad: "",
    Direccion: "",
    Telefono: "",
  });
  const [editing, setEditing] = useState(null);

  const refresh = () => {
    getSucursales().then((res) => setSucursales(res.data));
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await updateSucursal(editing, form);
    } else {
      await createSucursal(form);
    }
    setForm({ Nombre: "", Localidad: "", Direccion: "", Telefono: "" });
    setEditing(null);
    refresh();
  };

  const handleEdit = (s) => {
    setForm(s);
    setEditing(s.IdSucursal);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar sucursal?")) {
      await deleteSucursal(id);
      refresh();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Sucursales</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-2 mb-6">
        <input name="Nombre" value={form.Nombre} onChange={handleChange} placeholder="Nombre" className="border p-2" />
        <input name="Localidad" value={form.Localidad} onChange={handleChange} placeholder="Localidad" className="border p-2" />
        <input name="Direccion" value={form.Direccion} onChange={handleChange} placeholder="Dirección" className="border p-2" />
        <input name="Telefono" value={form.Telefono} onChange={handleChange} placeholder="Teléfono" className="border p-2" />
        <button type="submit" className="col-span-2 bg-blue-600 text-white py-2 rounded">
          {editing ? "Actualizar" : "Agregar"}
        </button>
      </form>

      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Nombre</th>
            <th className="p-2 border">Localidad</th>
            <th className="p-2 border">Dirección</th>
            <th className="p-2 border">Teléfono</th>
            <th className="p-2 border">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {sucursales.map((s) => (
            <tr key={s.IdSucursal}>
              <td className="p-2 border">{s.Nombre}</td>
              <td className="p-2 border">{s.Localidad}</td>
              <td className="p-2 border">{s.Direccion}</td>
              <td className="p-2 border">{s.Telefono}</td>
              <td className="p-2 border space-x-2">
                <button onClick={() => handleEdit(s)} className="bg-yellow-500 text-white px-2 py-1 rounded">Editar</button>
                <button onClick={() => handleDelete(s.IdSucursal)} className="bg-red-600 text-white px-2 py-1 rounded">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
