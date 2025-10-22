import { useEffect, useState } from "react";
import {
  getModelos,
  createModelo,
  updateModelo,
  deleteModelo,
  getMarcas,
} from "../../services/api.js";

export default function Modelos() {
  const [modelos, setModelos] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [form, setForm] = useState({ Nombre: "", IdMarca: "" });
  const [editing, setEditing] = useState(null);

  const refresh = () => getModelos().then((res) => setModelos(res.data));

  useEffect(() => {
    refresh();
    getMarcas().then((res) => setMarcas(res.data));
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await updateModelo(editing, form);
    } else {
      await createModelo(form);
    }
    setForm({ Nombre: "", IdMarca: "" });
    setEditing(null);
    refresh();
  };

  const handleEdit = (m) => {
    setForm({ Nombre: m.Nombre, IdMarca: m.IdMarca });
    setEditing(m.IdModelo);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar modelo?")) {
      await deleteModelo(id);
      refresh();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Modelos</h1>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-2 mb-6">
        <input
          name="Nombre"
          value={form.Nombre}
          onChange={handleChange}
          placeholder="Nombre del modelo"
          className="border p-2"
        />
        <select
          name="IdMarca"
          value={form.IdMarca}
          onChange={handleChange}
          className="border p-2"
        >
          <option value="">Seleccionar Marca</option>
          {marcas.map((m) => (
            <option key={m.IdMarca} value={m.IdMarca}>
              {m.Nombre}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white py-2 rounded"
        >
          {editing ? "Actualizar" : "Agregar"}
        </button>
      </form>

      {/* Tabla */}
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Modelo</th>
            <th className="p-2 border">Marca</th>
            <th className="p-2 border">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {modelos.map((mo) => (
            <tr key={mo.IdModelo}>
              <td className="p-2 border">{mo.Nombre}</td>
              <td className="p-2 border">{mo.Marca}</td>
              <td className="p-2 border space-x-2">
                <button
                  onClick={() => handleEdit(mo)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(mo.IdModelo)}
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
