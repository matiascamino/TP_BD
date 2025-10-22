import { Router } from "express";
import {
  getMarcas, createMarca, updateMarca, deleteMarca,
  getModelos, createModelo, updateModelo, deleteModelo,
  getSucursales, createSucursal, updateSucursal, deleteSucursal,
  getTipos, createTipo, updateTipo, deleteTipo
} from "../controllers/catalogs.controller.js";

const router = Router();

// Marcas
router.get("/marcas", getMarcas);
router.post("/marcas", createMarca);
router.put("/marcas/:id", updateMarca);
router.delete("/marcas/:id", deleteMarca);

// Modelos
router.get("/modelos", getModelos);
router.post("/modelos", createModelo);
router.put("/modelos/:id", updateModelo);
router.delete("/modelos/:id", deleteModelo);

// Sucursales
router.get("/sucursales", getSucursales);
router.post("/sucursales", createSucursal);
router.put("/sucursales/:id", updateSucursal);
router.delete("/sucursales/:id", deleteSucursal);

// Tipos de vehículo
router.get("/tipos", getTipos);
router.post("/tipos", createTipo);
router.put("/tipos/:id", updateTipo);
router.delete("/tipos/:id", deleteTipo);

export default router;
