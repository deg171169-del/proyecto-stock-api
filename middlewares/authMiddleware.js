const config = require('../config');

const verifyApiKey = (req, res, next) => {
    const apiKeyHeader = req.headers['x-api-key'];

    if (!apiKeyHeader || apiKeyHeader !== config.API_KEY) {
        return res.status(401).json({
            statusCode: 401,
            error: "No autorizado: API Key inválida o faltante"
        });
    }
    next();
};

module.exports = verifyApiKey;
