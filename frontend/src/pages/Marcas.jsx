import { useEffect, useState } from "react";
import { getMarcas, createMarca, updateMarca, deleteMarca } from "../../services/api.js";

export default function Marcas() {
  const [marcas, setMarcas] = useState([]);
  const [nombre, setNombre] = useState("");
  const [editing, setEditing] = useState(null);

  const refresh = () => getMarcas().then((res) => setMarcas(res.data));

  useEffect(() => { refresh(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await updateMarca(editing, { Nombre: nombre });
    } else {
      await createMarca({ Nombre: nombre });
    }
    setNombre("");
    setEditing(null);
    refresh();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Marcas</h1>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre de marca" className="border p-2 flex-1" />
        <button type="submit" className="bg-blue-600 text-white px-4 rounded">
          {editing ? "Actualizar" : "Agregar"}
        </button>
      </form>
      <ul className="space-y-2">
        {marcas.map((m) => (
          <li key={m.IdMarca} className="flex justify-between border p-2">
            {m.Nombre}
            <div className="space-x-2">
              <button onClick={() => { setNombre(m.Nombre); setEditing(m.IdMarca); }} className="bg-yellow-500 text-white px-2 py-1 rounded">Editar</button>
              <button onClick={() => { deleteMarca(m.IdMarca).then(refresh); }} className="bg-red-600 text-white px-2 py-1 rounded">Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
