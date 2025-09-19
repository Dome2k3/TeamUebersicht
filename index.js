require('dotenv').config({ path: '/var/www/html/teams/Umgebung.env' });

const express = require("express");
const mysql = require("mysql2/promise"); // ✅ promise-kompatibel
const cors = require("cors");

const db = mysql.createPool({
    host: process.env.MYSQL_HOST,
    port: process.env.MYSQL_PORT,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

const app = express();
app.use(cors());
app.use(express.json());

// ---------------------------
// Endpoints
// ---------------------------

// Alle Teams abrufen
app.get("/teams", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM teams ORDER BY name ASC");
        res.json(rows);
    } catch (err) {
        console.error("Fehler beim Abrufen der Teams:", err);
        res.status(500).json({ error: "Datenbankfehler" });
    }
});

// Status eines Teams ändern
app.put("/teams/:id/status", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        await db.query("UPDATE teams SET status=? WHERE id=?", [status, id]);
        res.json({ success: true });
    } catch (err) {
        console.error("Fehler beim Ändern des Status:", err);
        res.status(500).json({ error: "Datenbankfehler" });
    }
});

// Teilnehmerzahl eines Teams ändern
app.put("/teams/:id/teilnehmer", async (req, res) => {
    try {
        const { id } = req.params;
        const { teilnehmerzahl } = req.body;
        await db.query("UPDATE teams SET teilnehmerzahl=? WHERE id=?", [teilnehmerzahl, id]);
        res.json({ success: true });
    } catch (err) {
        console.error("Fehler beim Aktualisieren der Teilnehmerzahl:", err);
        res.status(500).json({ error: "Datenbankfehler" });
    }
});

// ---------------------------
// Server starten
// ---------------------------
const PORT = 3002;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server läuft auf Port ${PORT}`);
});
