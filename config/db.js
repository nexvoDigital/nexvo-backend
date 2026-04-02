const path = require("path");
const fs = require("fs");
const sqlite3 = require("sqlite3").verbose();

const databaseDir = path.join(__dirname, "..", "database");
const dbPath = path.join(databaseDir, "inquiries.db");

if (!fs.existsSync(databaseDir)) {
  fs.mkdirSync(databaseDir, { recursive: true });
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Failed to connect to SQLite database:", err.message);
  } else {
    console.log("Connected to SQLite database.");
  }
});

module.exports = db;
