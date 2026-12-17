const pino = require('pino');
const env = require('./env');
const logger = pino({
    level: env.logLevel,
    redact: {
        paths: [
            'req.headers.authorization',
            'req.headers.cookie',
            'res.headers["set-cookie"]',
            'req.body.password',
            'data.token',
            'password_hash',
        ],
        remove: true,
    },
    transport: 
    env.nodeEnv !== 'production'
        ? {
            target: 'pino-pretty',  
            options: {
                colorize: true
            }
        }:undefined,
});

module.exports = logger;
