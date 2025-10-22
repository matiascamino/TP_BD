import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api", // Ajustá si tu backend corre en otro puerto
});

// Vehículos
export const getVehiculos = () => api.get("/vehiculos");

export const getVehiculoByPatente = (patente) =>
  api.get(`/vehiculos/${patente}`);

export const createVehiculo = (data) =>
  api.post("/vehiculos", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateVehiculo = (patente, data) =>
  api.put(`/vehiculos/${patente}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteVehiculo = (patente) =>
  api.delete(`/vehiculos/${patente}`);
// Marcas
export const getMarcas = () => api.get("/marcas");
export const createMarca = (data) => api.post("/marcas", data);
export const updateMarca = (id, data) => api.put(`/marcas/${id}`, data);
export const deleteMarca = (id) => api.delete(`/marcas/${id}`);

// Modelos
export const getModelos = () => api.get("/modelos");
export const createModelo = (data) => api.post("/modelos", data);
export const updateModelo = (id, data) => api.put(`/modelos/${id}`, data);
export const deleteModelo = (id) => api.delete(`/modelos/${id}`);

// Sucursales
export const getSucursales = () => api.get("/sucursales");
export const createSucursal = (data) => api.post("/sucursales", data);
export const updateSucursal = (id, data) => api.put(`/sucursales/${id}`, data);
export const deleteSucursal = (id) => api.delete(`/sucursales/${id}`);

// Tipos de vehículo
export const getTipos = () => api.get("/tipos");
export const createTipo = (data) => api.post("/tipos", data);
export const updateTipo = (id, data) => api.put(`/tipos/${id}`, data);
export const deleteTipo = (id) => api.delete(`/tipos/${id}`);
