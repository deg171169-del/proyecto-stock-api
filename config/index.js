require('dotenv').config();

module.exports = {
    PORT: process.env.PORT || 3000,
    API_KEY: process.env.API_KEY || 'default-secret',
    DB_PATH: process.env.DB_PATH || './database/database.json'
};

