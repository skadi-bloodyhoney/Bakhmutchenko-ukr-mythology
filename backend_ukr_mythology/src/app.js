const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const apiRoutes = require('./routes');
const healthRoute = require('./routes/health');
const errorHandler = require('./middleware/errorHandler');
const { requestLogger } = require('./middleware/requestLogger');
const { apiLimiter, writeLimiter } = require('./middleware/rateLimiter');
const { parseOrigins } = require('./utils/parseOrigins');

const app = express();

// Хостинг стоїть за одним проксі: без цього req.ip — адреса проксі, а не клієнта
app.set('trust proxy', 1);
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
