import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// MySQL database connection
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "Rammurat@12345",
  database: "live_sessions_db",
};

// Create database connection pool
const pool = mysql.createPool(dbConfig);

// Create table if not exists
async function initializeDatabase() {
  try {
    const connection = await pool.getConnection();
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS live_sessions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        type VARCHAR(50) NOT NULL,
        unique_id VARCHAR(255) NOT NULL UNIQUE,
        userurl TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("Database initialized successfully");
    connection.release();
  } catch (error) {
    console.error("Database initialization failed:", error);
  }
}

initializeDatabase();

// Create new session
app.post("/api/sessions", async (req, res) => {
  try {
    const uniqueId = uuidv4();
    const userUrl = `http://localhost:5173/session/${uniqueId}`;

    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      "INSERT INTO live_sessions (type, unique_id, userurl) VALUES (?, ?, ?)",
      ["admin", uniqueId, userUrl]
    );
    connection.release();

    res.json({
      success: true,
      session: {
        id: result.insertId,
        unique_id: uniqueId,
        userurl: userUrl,
      },
    });
  } catch (error) {
    console.error("Error creating session:", error);
    res.status(500).json({ success: false, error: "Failed to create session" });
  }
});

// Get session by unique_id
app.get("/api/sessions/:uniqueId", async (req, res) => {
  try {
    const { uniqueId } = req.params;

    const connection = await pool.getConnection();
    const [rows] = await connection.execute(
      "SELECT * FROM live_sessions WHERE unique_id = ?",
      [uniqueId]
    );
    connection.release();

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Session not found" });
    }

    res.json({ success: true, session: rows[0] });
  } catch (error) {
    console.error("Error fetching session:", error);
    res.status(500).json({ success: false, error: "Failed to fetch session" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
