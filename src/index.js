require('dotenv').config({
    path: '../.env'
});

const app = require('./app');
const pool = require('./config/db');
require('./config/redis');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {

        /*
        ------------------------------------------------------------------------
        PostgreSQL Connection Check
        ------------------------------------------------------------------------
        */

        await pool.query('SELECT NOW()');

        console.log('Database Ready');

        /*
        ------------------------------------------------------------------------
        Redis v3 connects automatically
        ------------------------------------------------------------------------
        */

        console.log('Redis Ready');

        /*
        ------------------------------------------------------------------------
        Server Start
        ------------------------------------------------------------------------
        */

        app.listen(PORT, () => {
            console.log(`Server Running On Port ${PORT}`);
        });

    } catch (error) {
        console.error('Server Startup Failed');
        console.error(error);

        process.exit(1);
    }
};

startServer();
