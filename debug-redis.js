const redisClient = require('./config/redis');

async function debug() {
    const keys = await redisClient.keys('*');
    console.log('Claves en Redis:', keys);

    for (const key of keys) {
        const val = await redisClient.get(key);
        const ttl = await redisClient.ttl(key);
        console.log(`  ${key} → valor: ${val}, TTL: ${ttl}s`);
    }

    await redisClient.quit();
}

debug();