const db = require('../models/database');

exports.getLogs = (req, res) => {
    const { method } = req.query;

    let query = `
        SELECT i.*, a.ip_address 
        FROM incidents i 
        LEFT JOIN attackers a ON i.attacker_id = a.id
    `;

    let logs;

    if (method) {
        query += ` WHERE i.method = ? ORDER BY i.created_at DESC`;
        logs = db.prepare(query).all(method.toUpperCase());
    } else {
        query += ` ORDER BY i.created_at DESC LIMIT 20`;
        logs = db.prepare(query).all();
    }

    res.render('dashboard', { logs });
};
exports.getCount = (req, res) => {
    const total = db.prepare('SELECT COUNT(*) as total FROM incidents').get();
    res.json({ total: total.total });
};


exports.getDebug = (req, res) => {
    const data = db.prepare('SELECT * FROM incidents').all();
    res.json(data);
};