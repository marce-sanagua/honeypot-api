const db = require('./models/database');

db.prepare('DELETE FROM incidents').run();
db.prepare("DELETE FROM sqlite_sequence WHERE name='incidents'").run();

console.log('Tabla incidents limpiada');