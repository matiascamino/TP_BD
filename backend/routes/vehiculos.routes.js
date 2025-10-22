import { Router } from "express";

import {
  getVehiculos,
  getVehiculoByPatente,
  createVehiculo,
  updateVehiculo,
  deleteVehiculo
} from "../controllers/vehiculos.controller.js";

const router = Router();

router.get("/", getVehiculos);
router.get("/:patente", getVehiculoByPatente);
router.post("/", createVehiculo);
router.put("/:patente", updateVehiculo);
router.delete("/:patente", deleteVehiculo);

export default router;

