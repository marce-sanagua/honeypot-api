const redisClient = require('../config/redis');

const LIMIT = 5;       
const WINDOW = 10;     
const MAX_STRIKES = 3; 
const BAN_TIME = 3600; 

module.exports = async (req, res, next) => {
    const ip = req.ip;
  
    const rateKey   = `rate:${ip}`;   
    const banKey    = `ban:${ip}`;    
    const strikeKey = `strike:${ip}`; 
       
    const banned = await redisClient.get(banKey);
    if (banned) {
        return res.status(403).json({
            error: true,
            message: 'IP bloqueada por abuso repetido (ban de 1 hora)'
        });
    }

    const requests = await redisClient.incr(rateKey);
      
    if (requests === 1) {
        await redisClient.expire(rateKey, WINDOW);
    }
    
    if (requests > LIMIT) {
              
        if (requests === LIMIT + 1) {

            const strikes = await redisClient.incr(strikeKey);
            
            if (strikes === 1) {
                await redisClient.expire(strikeKey, 300);
            }
            
            if (strikes >= MAX_STRIKES) {
                await redisClient.set(banKey, '1', { EX: BAN_TIME });
                
                await redisClient.del(strikeKey);

                return res.status(403).json({
                    error: true,
                    message: `BLACKLIST ACTIVADA: IP bloqueada por ${BAN_TIME / 60} minutos`
                });
            }
            
            return res.status(429).json({
                error: true,
                message: `Too Many Requests — advertencia ${strikes}/${MAX_STRIKES} (ban en la ${MAX_STRIKES}ra)`
            });
        }
        
        return res.status(429).json({
            error: true,
            message: 'Too Many Requests'
        });
    }

        
    return next();
};