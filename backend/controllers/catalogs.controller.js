import { poolPromise, sql } from "../db.js";

/* ============================
   MARCAS
============================ */
export const getMarcas = async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query("SELECT * FROM Marca");
  res.json(result.recordset);
};

export const createMarca = async (req, res) => {
  const { Nombre } = req.body;
  const pool = await poolPromise;
  await pool.request().input("Nombre", sql.VarChar, Nombre)
    .query("INSERT INTO Marca (Nombre) VALUES (@Nombre)");
  res.status(201).json({ msg: "Marca creada" });
};

export const updateMarca = async (req, res) => {
  const { id } = req.params;
  const { Nombre } = req.body;
  const pool = await poolPromise;
  await pool.request()
    .input("id", sql.Int, id)
    .input("Nombre", sql.VarChar, Nombre)
    .query("UPDATE Marca SET Nombre=@Nombre WHERE IdMarca=@id");
  res.json({ msg: "Marca actualizada" });
};

export const deleteMarca = async (req, res) => {
  const { id } = req.params;
  const pool = await poolPromise;
  await pool.request().input("id", sql.Int, id)
    .query("DELETE FROM Marca WHERE IdMarca=@id");
  res.json({ msg: "Marca eliminada" });
};

/* ============================
   MODELOS
============================ */
export const getModelos = async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query(`
    SELECT mo.IdModelo, mo.Nombre, ma.Nombre AS Marca
    FROM Modelo mo
    JOIN Marca ma ON mo.IdMarca = ma.IdMarca
  `);
  res.json(result.recordset);
};

export const createModelo = async (req, res) => {
  const { Nombre, IdMarca } = req.body;
  const pool = await poolPromise;
  await pool.request()
    .input("Nombre", sql.VarChar, Nombre)
    .input("IdMarca", sql.Int, IdMarca)
    .query("INSERT INTO Modelo (Nombre, IdMarca) VALUES (@Nombre, @IdMarca)");
  res.status(201).json({ msg: "Modelo creado" });
};

export const updateModelo = async (req, res) => {
  const { id } = req.params;
  const { Nombre, IdMarca } = req.body;
  const pool = await poolPromise;
  await pool.request()
    .input("id", sql.Int, id)
    .input("Nombre", sql.VarChar, Nombre)
    .input("IdMarca", sql.Int, IdMarca)
    .query("UPDATE Modelo SET Nombre=@Nombre, IdMarca=@IdMarca WHERE IdModelo=@id");
  res.json({ msg: "Modelo actualizado" });
};

export const deleteModelo = async (req, res) => {
  const { id } = req.params;
  const pool = await poolPromise;
  await pool.request().input("id", sql.Int, id)
    .query("DELETE FROM Modelo WHERE IdModelo=@id");
  res.json({ msg: "Modelo eliminado" });
};

/* ============================
   SUCURSALES
============================ */
export const getSucursales = async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query("SELECT * FROM Sucursal");
  res.json(result.recordset);
};

export const createSucursal = async (req, res) => {
  const { Nombre, Localidad, Direccion, Telefono } = req.body;
  const pool = await poolPromise;
  await pool.request()
    .input("Nombre", sql.VarChar, Nombre)
    .input("Localidad", sql.VarChar, Localidad)
    .input("Direccion", sql.VarChar, Direccion)
    .input("Telefono", sql.VarChar, Telefono)
    .query(`
      INSERT INTO Sucursal (Nombre, Localidad, Direccion, Telefono)
      VALUES (@Nombre, @Localidad, @Direccion, @Telefono)
    `);
  res.status(201).json({ msg: "Sucursal creada" });
};

export const updateSucursal = async (req, res) => {
  const { id } = req.params;
  const { Nombre, Localidad, Direccion, Telefono } = req.body;
  const pool = await poolPromise;
  await pool.request()
    .input("id", sql.Int, id)
    .input("Nombre", sql.VarChar, Nombre)
    .input("Localidad", sql.VarChar, Localidad)
    .input("Direccion", sql.VarChar, Direccion)
    .input("Telefono", sql.VarChar, Telefono)
    .query(`
      UPDATE Sucursal
      SET Nombre=@Nombre, Localidad=@Localidad, Direccion=@Direccion, Telefono=@Telefono
      WHERE IdSucursal=@id
    `);
  res.json({ msg: "Sucursal actualizada" });
};

export const deleteSucursal = async (req, res) => {
  const { id } = req.params;
  const pool = await poolPromise;
  await pool.request().input("id", sql.Int, id)
    .query("DELETE FROM Sucursal WHERE IdSucursal=@id");
  res.json({ msg: "Sucursal eliminada" });
};

/* ============================
   TIPOS DE VEHÍCULO
============================ */
export const getTipos = async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query("SELECT * FROM TipoVehiculo");
  res.json(result.recordset);
};

export const createTipo = async (req, res) => {
  const { Tipo } = req.body;
  const pool = await poolPromise;
  await pool.request().input("Tipo", sql.VarChar, Tipo)
    .query("INSERT INTO TipoVehiculo (Tipo) VALUES (@Tipo)");
  res.status(201).json({ msg: "Tipo de vehículo creado" });
};

export const updateTipo = async (req, res) => {
  const { id } = req.params;
  const { Tipo } = req.body;
  const pool = await poolPromise;
  await pool.request()
    .input("id", sql.Int, id)
    .input("Tipo", sql.VarChar, Tipo)
    .query("UPDATE TipoVehiculo SET Tipo=@Tipo WHERE IdTipoVehiculo=@id");
  res.json({ msg: "Tipo de vehículo actualizado" });
};

export const deleteTipo = async (req, res) => {
  const { id } = req.params;
  const pool = await poolPromise;
  await pool.request().input("id", sql.Int, id)
    .query("DELETE FROM TipoVehiculo WHERE IdTipoVehiculo=@id");
  res.json({ msg: "Tipo de vehículo eliminado" });
};
