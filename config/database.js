require("dotenv").config();
const mysql = require("mysql2");
const dbPool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

dbPool.getConnection((err) => {
  if (err) {
    console.error("Database connection failed!", err);
  } else {
    console.log("Database connection");
  }
});

module.exports = dbPool.promise();
