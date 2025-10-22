import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import vehiculosRouter from "./routes/vehiculos.routes.js";
import catalogsRouter from "./routes/catalogs.js";
dotenv.config();

const app = express();
app.use("/uploads", express.static("uploads"));
app.use(cors());
app.use(express.json());

app.use("/api/vehiculos", vehiculosRouter);
app.use("/api", catalogsRouter);



app.get("/api/health", (req, res) => res.send("ok"));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API escuchando en puerto ${PORT}`));
