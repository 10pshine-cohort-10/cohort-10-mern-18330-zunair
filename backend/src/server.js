const app = require('./app');
const logger = require('./config/logger');
const pool = require('./config/db');
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await pool.query('SELECT 1');
        logger.info('Database connection established successfully.');

        app.listen(PORT,()=>{
        logger.info(`backend server started on ${PORT}`)
});
    }
    catch (error) {
        logger.error('Error connecting to database:', error);
        process.exit(1);
    }
    

}
startServer();