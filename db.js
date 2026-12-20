// db.js
const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool to Railway MySQL
const db = mysql.createPool({
  host: process.env.DB_HOST,       // Railway host, e.g., shuttle.proxy.rlwy.net
  user: process.env.DB_USER,       // Railway MySQL username, e.g., root
  password: process.env.DB_PASSWORD, // Railway MySQL password
  database: process.env.DB_NAME,   // Database name, e.g., railway
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test the database connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("Database connection failed:", err.message);
    return;
  }
  console.log("✅ Connected to MySQL database");
  connection.release();
});

module.exports = db;