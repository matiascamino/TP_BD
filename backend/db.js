import sql from "mssql";
import dotenv from "dotenv";

dotenv.config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT) || 1433,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

if (!process.env.DB_USER || !process.env.DB_PASS || !process.env.DB_SERVER || !process.env.DB_NAME) {
  console.warn("⚠️  Falta configurar variables de entorno en .env (DB_USER, DB_PASS, DB_SERVER, DB_NAME).");
}

export const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(pool => {
    console.log("✅ Conectado a SQL Server");
    return pool;
  })
  .catch(err => console.error("❌ Error al conectar con SQL Server:", err));


export { sql };

