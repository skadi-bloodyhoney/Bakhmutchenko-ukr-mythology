const express = require('express');
const { sequelize } = require('../models');
const logger = require('../config/logger');

const router = express.Router();

// 200 лише тоді, коли сервер запущено і є з'єднання з базою, інакше 503.
router.get('/', async (req, res) => {
  const service = 'Ukrainian Mythology API';
  try {
    await sequelize.authenticate();
    res.json({ status: 'ok', service, database: 'connected' });
  } catch (error) {
    logger.error('Health check: немає з\'єднання з базою', { error: error.name, stack: error.stack });
    res.status(503).json({ status: 'error', service, database: 'disconnected' });
  }
});

module.exports = router;
