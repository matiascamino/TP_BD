import { poolPromise, sql } from "../db.js";

// Listar todos
export const getVehiculos = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query(`
      SELECT v.Patente, v.Color, v.Precio, v.Anio, v.Kilometros,
             m.Nombre AS Modelo, ma.Nombre AS Marca,
             s.Nombre AS Sucursal, t.Tipo AS TipoVehiculo
      FROM Vehiculo v
      JOIN Modelo m ON v.IdModelo = m.IdModelo
      JOIN Marca ma ON m.IdMarca = ma.IdMarca
      JOIN Sucursal s ON v.IdSucursal = s.IdSucursal
      JOIN TipoVehiculo t ON v.IdTipoVehiculo = t.IdTipoVehiculo
    `);
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Buscar por patente
export const getVehiculoByPatente = async (req, res) => {
  try {
    const { patente } = req.params;
    const pool = await poolPromise;
    const result = await pool.request()
      .input("patente", sql.VarChar, patente)
      .query("SELECT * FROM Vehiculo WHERE Patente = @patente");
    if (result.recordset.length === 0) return res.status(404).json({ msg: "Vehículo no encontrado" });
    res.json(result.recordset[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear
export const createVehiculo = async (req, res) => {
  try {
    const { Patente, Color, Precio, Anio, Kilometros, IdModelo, IdTipoVehiculo, IdSucursal } = req.body;
    const pool = await poolPromise;
    await pool.request()
      .input("Patente", sql.VarChar, Patente)
      .input("Color", sql.VarChar, Color)
      .input("Precio", sql.Decimal(18,2), Precio)
      .input("Anio", sql.Int, Anio)
      .input("Kilometros", sql.Int, Kilometros)
      .input("IdModelo", sql.Int, IdModelo)
      .input("IdTipoVehiculo", sql.Int, IdTipoVehiculo)
      .input("IdSucursal", sql.Int, IdSucursal)
      .query(`
        INSERT INTO Vehiculo (Patente, Color, Precio, Anio, Kilometros, IdModelo, IdTipoVehiculo, IdSucursal)
        VALUES (@Patente, @Color, @Precio, @Anio, @Kilometros, @IdModelo, @IdTipoVehiculo, @IdSucursal)
      `);
    res.status(201).json({ msg: "Vehículo creado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar
export const updateVehiculo = async (req, res) => {
  try {
    const { patente } = req.params;
    const { Color, Precio, Anio, Kilometros, IdModelo, IdTipoVehiculo, IdSucursal } = req.body;
    const pool = await poolPromise;
    const result = await pool.request()
      .input("patente", sql.VarChar, patente)
      .input("Color", sql.VarChar, Color)
      .input("Precio", sql.Decimal(18,2), Precio)
      .input("Anio", sql.Int, Anio)
      .input("Kilometros", sql.Int, Kilometros)
      .input("IdModelo", sql.Int, IdModelo)
      .input("IdTipoVehiculo", sql.Int, IdTipoVehiculo)
      .input("IdSucursal", sql.Int, IdSucursal)
      .query(`
        UPDATE Vehiculo
        SET Color=@Color, Precio=@Precio, Anio=@Anio, Kilometros=@Kilometros,
            IdModelo=@IdModelo, IdTipoVehiculo=@IdTipoVehiculo, IdSucursal=@IdSucursal
        WHERE Patente=@patente
      `);
    if (result.rowsAffected[0] === 0) return res.status(404).json({ msg: "Vehículo no encontrado" });
    res.json({ msg: "Vehículo actualizado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar
export const deleteVehiculo = async (req, res) => {
  try {
    const { patente } = req.params;
    const pool = await poolPromise;
    const result = await pool.request()
      .input("patente", sql.VarChar, patente)
      .query("DELETE FROM Vehiculo WHERE Patente=@patente");
    if (result.rowsAffected[0] === 0) return res.status(404).json({ msg: "Vehículo no encontrado" });
    res.json({ msg: "Vehículo eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
