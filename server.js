const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const inquiryRoutes = require("./routes/inquiries");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Nexvo Digital backend is running."
  });
});

app.use("/api/inquiries", inquiryRoutes);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      inquiry_type TEXT NOT NULL,
      package_name TEXT,
      full_name TEXT NOT NULL,
      business_name TEXT,
      phone TEXT NOT NULL,
      email TEXT,
      message TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});