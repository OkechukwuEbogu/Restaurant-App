// db.js - connects the backend to the MySQL database.

import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config({ path: new URL("../.env", import.meta.url) });

// Create a connection pool.
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  // Allow RSA public-key retrieval for local development.
  allowPublicKeyRetrieval: true,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;
