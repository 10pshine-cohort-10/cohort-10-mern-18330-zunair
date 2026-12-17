const app = require('./app');
const logger = require('./config/logger');
const pool = require('./config/db');
const env = require('./config/env');

const startServer = async () => {
    try {
        await pool.query('SELECT 1');
        logger.info('Database connection established successfully.');

        const server = app.listen(env.port, () => {
          logger.info(`backend server started on ${env.port}`);
        });

        server.on('error', async (error) => {
          logger.error(
            { errorType: error.name, code: error.code },
            'Unable to start backend server'
          );
          try {
            await pool.end();
          } finally {
            process.exit(1);
          }
        });
    }
    catch (error) {
        logger.error(
            { errorType: error.name, code: error.code },
            'Error connecting to database'
        );
        process.exit(1);
    }
    

}
startServer();
