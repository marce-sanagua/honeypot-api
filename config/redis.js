const { createClient } = require('redis');

const client = createClient(); //crea la conexion 

client.on('error', err => console.log('Redis Error:', err));

client.connect() //se conecta
    .then(() => console.log('Redis conectado'))
    .catch(console.error);

module.exports = client;// la exporta 