const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const apiRoutes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const { requestLogger } = require('./middleware/requestLogger');
const { parseOrigins } = require('./utils/parseOrigins');

const app = express();

// Хостинг стоїть за одним проксі: без цього req.ip — адреса проксі, а не клієнта
app.set('trust proxy', 1);
app.use(requestLogger);
app.use(helmet());
const allowedOrigins = parseOrigins(process.env.CORS_ORIGIN);

app.use(cors(allowedOrigins.length ? { origin: allowedOrigins } : undefined));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'Ukrainian Mythology API' }));
app.use('/api', apiRoutes);
app.use((req, res) => res.status(404).json({ message: 'Маршрут не знайдено' }));
app.use(errorHandler);

module.exports = app;
