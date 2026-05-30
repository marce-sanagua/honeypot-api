const Database = require('better-sqlite3');
const path = require('path'); 


const dbPath = path.join(__dirname, 'forensics.db');

const db = new Database(dbPath, { verbose: console.log });

const schema = `
CREATE TABLE IF NOT EXISTS attackers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ip_address TEXT UNIQUE,
    user_agent TEXT,
    risk_level TEXT DEFAULT 'Low'
);

CREATE TABLE IF NOT EXISTS incidents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    attacker_id INTEGER,
    method TEXT,
    path TEXT,
    payload TEXT,
    status_code INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (attacker_id) REFERENCES attackers(id)
);
`;

try {
    db.exec(schema);
    console.log("--- Estructura de base de datos verificada/creada ---");
} catch (err) {
    console.error("Error creando las tablas:", err);
}

module.exports = db;