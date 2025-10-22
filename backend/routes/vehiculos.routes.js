import { Router } from "express";
import multer from "multer";

import {
  getVehiculos,
  getVehiculoByPatente,
  createVehiculo,
  updateVehiculo,
  deleteVehiculo
} from "../controllers/vehiculos.controller.js";

// Configuración de multer para guardar imágenes en /uploads
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

const router = Router();

// Rutas
router.get("/", getVehiculos);
router.get("/:patente", getVehiculoByPatente);
router.post("/", upload.single("Foto"), createVehiculo);
router.put("/:patente", upload.single("Foto"), updateVehiculo);
router.delete("/:patente", deleteVehiculo);

export default router;
