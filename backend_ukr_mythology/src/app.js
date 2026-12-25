const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const apiRoutes = require('./routes');
const healthRoute = require('./routes/health');
const errorHandler = require('./middleware/errorHandler');
const { requestLogger } = require('./middleware/requestLogger');
const { apiLimiter, writeLimiter, limitFrom } = require('./middleware/rateLimiter');
const { parseOrigins } = require('./utils/parseOrigins');

const app = express();

// Railway проводить запит через два проксі. З меншим числом req.ip — адреса проксі,
// і всі відвідувачі ділять один ліміт запитів; з більшим клієнт може підробити адресу.
app.set('trust proxy', limitFrom(process.env.TRUST_PROXY_HOPS, 2));
app.use(requestLogger);
app.use(helmet());
const allowedOrigins = parseOrigins(process.env.CORS_ORIGIN);

app.use(cors(allowedOrigins.length ? { origin: allowedOrigins } : undefined));

// Хостинг часто питає /api/health, тому обмеження діє лише після нього і до розбору тіла запиту
app.use('/api/health', healthRoute);
app.use('/api', apiLimiter, writeLimiter);
app.use(express.json({ limit: '1mb' }));
app.use('/api', apiRoutes);
app.use((req, res) => res.status(404).json({ message: 'Маршрут не знайдено' }));
app.use(errorHandler);

module.exports = app;
