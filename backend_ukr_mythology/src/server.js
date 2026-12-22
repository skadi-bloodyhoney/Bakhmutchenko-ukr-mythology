require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { sequelize } = require('./models');
const apiRoutes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const { requestLogger } = require('./middleware/requestLogger');
const logger = require('./config/logger');

const app = express();
const PORT = Number(process.env.PORT || 3000);

// Хостинг стоїть за одним проксі: без цього req.ip — адреса проксі, а не клієнта
app.set('trust proxy', 1);
app.use(requestLogger);
app.use(helmet());
const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors(allowedOrigins.length ? { origin: allowedOrigins } : undefined));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'Ukrainian Mythology API' }));
app.use('/api', apiRoutes);
app.use((req, res) => res.status(404).json({ message: 'Маршрут не знайдено' }));
app.use(errorHandler);

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(PORT, () => logger.info('Server started', { port: PORT }));
  } catch (error) {
    logger.error('Не вдалося підключитися до MySQL', { error: error.name, stack: error.stack });
    process.exitCode = 1;
    await sequelize.close();
  }
}

start();
