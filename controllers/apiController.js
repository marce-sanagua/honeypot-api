const db = require('../models/database');

exports.createData = (req, res, next) => {
    const { content } = req.body;
    const ip = req.ip;

    const esAtaque =
        content &&
        (
            content.includes('<script>') ||
            content.toUpperCase().includes('DROP TABLE')
        );

    
    let attacker = db.prepare(
        `SELECT * FROM attackers WHERE ip_address = ?`
    ).get(ip);

    
    if (!attacker) {
        const result = db.prepare(
            `INSERT INTO attackers (ip_address) VALUES (?)`
        ).run(ip);

        attacker = { id: result.lastInsertRowid };
    }

    const attackerId = attacker.id;

    
    if (esAtaque) {
        db.prepare(`
            INSERT INTO incidents 
            (attacker_id, method, path, payload, status_code)
            VALUES (?, ?, ?, ?, ?)
        `).run(
            attackerId,
            req.method,
            req.path,
            JSON.stringify(req.body),
            403
        );

        return res.status(403).json({
            error: 'Intrusión detectada'
        });
    }

    
    db.prepare(`
        INSERT INTO incidents 
        (attacker_id, method, path, payload, status_code)
        VALUES (?, ?, ?, ?, ?)
    `).run(
        attackerId,
        req.method,
        req.path,
        JSON.stringify(req.body),
        201
    );

    return res.status(201).json({
        message: 'Datos guardados'
    });
};